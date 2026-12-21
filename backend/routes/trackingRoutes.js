const express = require('express');
const router = express.Router();

const { shipments, trackingEvents } = require('../data/arrays');
const { readdata, writedata } = require('../utils/fileHandler');
const shipmentEmitter = require('../events/shipmentEvents');
router.patch('/shipments/:id/assign-agent', async (req, res) => {
    const savedShipments = await readdata('shipments.json');
    shipments.splice(0, shipments.length, ...savedShipments);
    const shipmentId = Number(req.params.id);
    const agentId = Number(req.body.agentId);
    if (!Number.isInteger(agentId) || agentId <= 0) {
    return res.status(400).json({
        message: "Please provide a valid agent ID"
    });
}

    const shipment = shipments.find(function(s) {
        return s.Id === shipmentId;
    });

    if (!shipment) {
        return res.status(404).json({
            message: "Shipment not found"
        });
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
}shipment.Ag_Id = agentId;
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

router.patch('/shipments/:id/status',async(req, res) => {
    const savedShipments = await readdata('shipments.json');
    shipments.splice(0, shipments.length, ...savedShipments);
    const shipmentId = Number(req.params.id);
    const newStatus = req.body.status;
    const shipment = shipments.find(function(s) {
    return s.Id === shipmentId;
    });
    if (!shipment) {
    return res.status(404).json({
        message: "Shipment not found"
    });
}
if (!newStatus) {
    return res.status(400).json({
        message: "Please provide shipment status"
    });
}
const allowedStatuses = ['Dispatched', 'In Transit', 'Delivered'];

if (!allowedStatuses.includes(newStatus)) {
    return res.status(400).json({
        message: "Invalid shipment status"
    });
}
if (shipment.status === 'Delivered') {
    return res.status(400).json({
        message: "Delivered shipment status cannot be changed"
    });
}
shipment.status = newStatus;
await writedata('shipments.json', shipments);
if (newStatus === 'Dispatched') {
    shipmentEmitter.emit('shipmentDispatched', shipment);
}

if (newStatus === 'Delivered') {
    shipmentEmitter.emit('shipmentDelivered', shipment);
}
const today = new Date();
today.setHours(0, 0, 0, 0);

const expectedDate = new Date(shipment.exp_deliv_date);
expectedDate.setHours(0, 0, 0, 0);

let delayed = false;

if (shipment.status !== 'Delivered' && today > expectedDate) {
    delayed = true;
}
res.status(200).json({
    message: "Shipment status updated successfully",
    shipment: shipment,
    delayed: delayed
    });
});
router.post('/tracking-events',async (req, res) => {
const savedShipments = await readdata('shipments.json');
shipments.splice(0, shipments.length, ...savedShipments);
const shipmentId = Number(req.body.shipmentId);
const savedEvents = await readdata('trackingevents.json');
trackingEvents.splice(0, trackingEvents.length, ...savedEvents);
const status = req.body.status;
const location = req.body.location;
const description = req.body.description;
const shipment = shipments.find(function(s) {
    return s.Id === shipmentId;
});

if (!shipment) {
    return res.status(404).json({
        message: "Shipment not found"
    });
}
if (!status || !location || !description) {
    return res.status(400).json({
        message: "Please provide status, location and description"
    });
}
const event = {
    eventId: trackingEvents.length + 1,
    shipmentId: shipmentId,
    status: status,
    location: location,
    description: description,
    timestamp: new Date()
};
trackingEvents.push(event);
await writedata('trackingevents.json', trackingEvents);
res.status(201).json({
    message: "Tracking event created successfully",
    event: event
});
});
router.get('/tracking-events/shipment/:shipmentId', async (req, res) => {

    const shipmentId = Number(req.params.shipmentId);
    const savedShipments = await readdata('shipments.json');
    shipments.splice(0, shipments.length, ...savedShipments);
    const savedEvents = await readdata('trackingevents.json');
    trackingEvents.splice(0, trackingEvents.length, ...savedEvents);

    const shipment = shipments.find(function(s) {
        return s.Id === shipmentId;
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