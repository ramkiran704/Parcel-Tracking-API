const express = require('express');
const router = express.Router();

const { readdata, writedata } = require('../utils/fileHandler');
const shipmentEmitter = require('../events/shipmentEvents');
const { canChange, isDelayed } = require('../utils/statusRules');

router.patch('/shipments/:id/assign-agent', async (req, res) => {
    const shipments = await readdata('shipments.json');
    const shipmentId = Number(req.params.id);
    const agentId = Number(req.body.agentId);
    if (!Number.isInteger(agentId) || agentId <= 0) {
    return res.status(400).json({
        message: "Please provide a valid agent ID"
    });
}

    const shipment = shipments.find(function(s) {
        return s.shipmentId === shipmentId;
    });

    if (!shipment) {
        return res.status(404).json({
            message: "Shipment not found"
        });
    }

if (shipment.status === 'Delivered' || shipment.agentId) {
    return res.status(400).json({ message: "Shipment is not eligible for assignment" });
}

const agents = await readdata('deliveryagents.json');

const agent = agents.find(function(a) {
    return a.agentId === agentId;
});

if (!agent) {
    return res.status(404).json({
        message: "Delivery agent not found"
    });
}
if (agent.availabilityStatus !== 'Available') {
    return res.status(400).json({
        message: "Delivery agent is not available"
    });
}shipment.agentId = agentId;
agent.availabilityStatus = 'Assigned';
await writedata('deliveryagents.json', agents);
await writedata('shipments.json', shipments);
shipmentEmitter.emit('agentAssigned', shipment);
res.status(200).json({
    message: "Delivery agent assigned successfully",
    shipment: shipment,
    agent: agent
});
});

// Used by both routes below, so status, history and agent always match
async function updateStatus(shipments, shipment, status, location, remarks) {
    shipment.status = status;
    if (status === 'Dispatched') {
        shipment.dispatchDate = new Date().toISOString().slice(0, 10);
    }
    await writedata('shipments.json', shipments);

    const events = await readdata('trackingevents.json');
    const event = {
        eventId: events.length + 1,
        shipmentId: shipment.shipmentId,
        status: status,
        location: location || 'Not specified',
        remarks: remarks || '',
        eventTime: new Date()
    };
    events.push(event);
    await writedata('trackingevents.json', events);

    if (status === 'Dispatched') {
        shipmentEmitter.emit('shipmentDispatched', shipment);
    }
    if (status === 'Delivered') {
        const agents = await readdata('deliveryagents.json');
        const agent = agents.find(a => a.agentId === shipment.agentId);
        if (agent) {
            agent.availabilityStatus = 'Available';
            await writedata('deliveryagents.json', agents);
        }
        shipmentEmitter.emit('shipmentDelivered', shipment);
    }
    return event;
}

router.patch('/shipments/:id/status', async (req, res) => {
    const saved = await readdata('shipments.json');
    const shipment = saved.find(s => s.shipmentId === Number(req.params.id));
    if (!shipment) {
        return res.status(404).json({ message: "Shipment not found" });
    }
    const { status, location, remarks } = req.body;
    if (!canChange(shipment.status, status)) {
        return res.status(400).json({ message: "Invalid status change" });
    }
    await updateStatus(saved, shipment, status, location, remarks);
    res.status(200).json({
        message: "Shipment status updated successfully",
        shipment: shipment,
        delayed: isDelayed(shipment)
    });
});

router.post('/tracking-events', async (req, res) => {
    const saved = await readdata('shipments.json');
    const { shipmentId, status, location, remarks } = req.body;
    const shipment = saved.find(s => s.shipmentId === Number(shipmentId));
    if (!shipment) {
        return res.status(404).json({ message: "Shipment not found" });
    }
    if (!status || !location || !remarks) {
        return res.status(400).json({ message: "Please provide status, location and remarks" });
    }
    if (!canChange(shipment.status, status)) {
        return res.status(400).json({ message: "Invalid status change" });
    }
    const event = await updateStatus(saved, shipment, status, location, remarks);
    res.status(201).json({ message: "Tracking event created successfully", event: event });
});

router.get('/tracking-events/shipment/:shipmentId', async (req, res) => {

    const shipmentId = Number(req.params.shipmentId);
    const shipments = await readdata('shipments.json');
    const trackingEvents = await readdata('trackingevents.json');

    const shipment = shipments.find(function(s) {
        return s.shipmentId === shipmentId;
    });

    if (!shipment) {
        return res.status(404).json({
            message: "Shipment not found"
        });
    }

    const events = trackingEvents.filter(function(e) {
        return e.shipmentId === shipmentId;
    });

    if (events.length === 0) {
        return res.status(404).json({
            message: "No tracking events found for this shipment"
        });
    }

    res.status(200).json({
        message: "Tracking events retrieved successfully",
        events: events
    });

});
module.exports = router;