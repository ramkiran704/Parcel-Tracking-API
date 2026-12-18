<<<<<<< HEAD
const express=require('express');
const app=express();
app.use(express.json());

const customerRoutes =require('./routes/customerRoutes');
const parcelRoutes=require('./routes/parcelRoutes');
const deliveryAgentRoutes=require('./routes/deliveryAgentRoutes');

app.use('/api/delivery-agents', deliveryAgentRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/parcels', parcelRoutes);


app.listen(5000,()=>{
    console.log("Parcel Shipment & Tracking API Running on 5000");
});
=======
const express = require('express');
const app = express();
app.use(express.json());
let shipments = [];
let SId = 501;
const generate = ( () => {
    let trackingno;
    do {
        let r = Math.floor(10000 + Math.random()*90000);
        trackingno = "PRCL-2026-" + r;

    }while( shipments.find( s => s.trackingno === trackingno));
return trackingno;
}

);
let parcel = [ {
    Id : 1, CId : 101, Sender : "Thiruvanathapuram",
    reciever : "Ernakulam", wgt : 2, status : "pending..."

},
{
    Id : 2, CId : 102, Sender : "Idukki",
    reciever : "Kazargod", wgt : 5, status : "pending..."
 
}
];
app.get('/',(req,res)=>
{
    res.send("Running ....");
});
app.post('/shipments',(req,res)=> {
    const shipment = {
        Id : SId++, CId : req.body.CId, Ag_Id : req.body.Ag_Id,
        trackingno : generate(), dispatch_date : req.body.dispatch_date,
        exp_deliv_date : req.body.exp_deliv_date,
        status : req.body.status
    };
    shipments.push(shipment);
    res.status(201).json({
        message : " Shipment Created Successfully ! ",
        data : shipment
    });
});
app.listen(3000);
>>>>>>> 5b432c8 (Shipment part done)
