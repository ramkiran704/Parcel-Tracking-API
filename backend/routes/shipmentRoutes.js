const express = require('express');
const shipmentRouter = express.Router();

const { readdata, writedata } = require('../utils/fileHandler');
const generate = require('../utils/trackingNumber');
const { isDelayed } = require('../utils/statusRules');
const shipmentEmitter = require('../events/shipmentEvents');
shipmentRouter.post('/', async(req, res) => {
    const shipments = await readdata('shipments.json');
    let SId = 501;
    if (shipments.length > 0) {
        SId = Math.max(...shipments.map(s => s.shipmentId)) + 1;
    }
    const { parcelId, expectedDeliveryDate } = req.body;
    if (!parcelId || !expectedDeliveryDate) {
        return res.status(400).json({ message: "Please provide parcelId and expectedDeliveryDate" });
    }
    const parcels = await readdata('parcels.json');
    const parcel = parcels.find(p => p.parcelId === Number(parcelId));
    if (!parcel) {
        return res.status(404).json({ message: "Parcel not found" });
    }
    if (shipments.find(s => s.parcelId === Number(parcelId))) {
        return res.status(400).json({ message: "Parcel already has a shipment" });
    }

    const shipment = {
        shipmentId: SId,
        parcelId: parcel.parcelId,
        agentId: null,
        trackingNumber: generate(shipments),
        dispatchDate: null,
        expectedDeliveryDate: expectedDeliveryDate,
        status: 'Booked'
    };

    shipments.push(shipment);
    await writedata('shipments.json', shipments);
    shipmentEmitter.emit('shipmentCreated', shipment);
    res.status(201).json({
        message: "Shipment Created Successfully!",
        data: shipment
    });
});
// Filters: ?status=Delayed, ?status=Delivered, ?agentId=1, ?date=2026-12-25
shipmentRouter.get('/', async (req, res) => {
    let result = await readdata('shipments.json');
    const { status, agentId, date } = req.query;

    if (status === 'Delayed') {
        result = result.filter(s => isDelayed(s));
    } else if (status) {
        result = result.filter(s => s.status === status);
    }
    if (agentId) result = result.filter(s => s.agentId === Number(agentId));
    if (date) result = result.filter(s => s.dispatchDate === date || s.expectedDeliveryDate === date);

    res.status(200).json(result);
});

shipmentRouter.get('/track/:trackingNumber', async (req, res) => {
    const saved = await readdata('shipments.json');
    const shipment = saved.find(s => s.trackingNumber === req.params.trackingNumber);
    if (!shipment) {
        return res.status(404).json({ message: "Shipment not found" });
    }
    const events = await readdata('trackingevents.json');
    const history = events.filter(e => e.shipmentId === shipment.shipmentId);
    res.status(200).json({ shipment, history });
});

shipmentRouter.get('/:id', async (req, res) => {
    const saved = await readdata('shipments.json');
    const shipment = saved.find(s => s.shipmentId === Number(req.params.id));
    if (!shipment) {
        return res.status(404).json({ message: "Shipment not found" });
    }
    res.status(200).json(shipment);
});

module.exports = shipmentRouter;
