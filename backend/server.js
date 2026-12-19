
const express = require('express');
const app = express();

app.use(express.json());

const customerRoutes = require('./routes/customerRoutes');
const parcelRoutes = require('./routes/parcelRoutes');
const shipmentRoutes = require('./routes/shipment');

app.use('/api/customers', customerRoutes);
app.use('/api/parcels', parcelRoutes);
app.use('/api/shipments', shipmentRoutes);

app.listen(5000, () => {
    console.log("Parcel Shipment & Tracking API Running on 5000");
});
