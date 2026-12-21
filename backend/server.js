
const express=require('express');
const app=express();
app.use(express.json());

const customerRoutes =require('./routes/customerRoutes');
const parcelRoutes=require('./routes/parcelRoutes');
const deliveryAgentRoutes=require('./routes/deliveryAgentRoutes');
const shipmentRoutes = require('./routes/shipmentRoutes');
const trackingRoutes = require('./routes/trackingRoutes');

app.use('/api/delivery-agents', deliveryAgentRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/parcels', parcelRoutes);
app.use('/api/shipments', shipmentRoutes);
app.use('/api', trackingRoutes);

app.listen(5000,()=>{
    console.log("Parcel Shipment & Tracking API Running on 5000");
});


