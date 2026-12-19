const express = require('express');
const shipmentRouter = express.Router();

const { shipments } = require('../data/arrays');
const { readdata, writedata } = require('../utils/fileHandler');
const shipmentEmitter = require('../events/shipmentEvents');
let SId = 501;

const generate = () => {
    let trackingno;

    do {
        let r = Math.floor(10000 + Math.random() * 90000);
        trackingno = "PRCL-2026-" + r;
    } while (shipments.find(s => s.trackingno === trackingno));

    return trackingno;
};

shipmentRouter.post('/', async(req, res) => {
    const savedShipments = await readdata('shipments.json');
    shipments.splice(0, shipments.length, ...savedShipments);
    if (shipments.length > 0) {
    SId = Math.max(...shipments.map(s => s.Id)) + 1;
}
    const shipment = {
        Id: SId++,
        CId: req.body.CId,
        Ag_Id: req.body.Ag_Id,
        trackingno: generate(),
        dispatch_date: req.body.dispatch_date,
        exp_deliv_date: req.body.exp_deliv_date,
        status: req.body.status
    };

    shipments.push(shipment);
    await writedata('shipments.json', shipments);
    console.log("Saved shipments:", shipments);
    shipmentEmitter.emit('shipmentCreated', shipment);
    res.status(201).json({
        message: "Shipment Created Successfully!",
        data: shipment
    });
});
module.exports = shipmentRouter;
