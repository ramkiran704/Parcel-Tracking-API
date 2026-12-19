
const express = require('express');
const router = express.Router();

let shipments = [];
let SId = 501;

const generate = () => {
    let trackingno;

    do {
        let r = Math.floor(10000 + Math.random() * 90000);
        trackingno = "PRCL-2026-" + r;

    } while (shipments.find(s => s.trackingno === trackingno));

    return trackingno;
};

router.get('/', (req, res) => {
    res.send("Running ....");
});

router.post('/', (req, res) => {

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

    res.status(201).json({
        message: " Shipment Created Successfully ! ",
        data: shipment
    });
});

module.exports = router;
