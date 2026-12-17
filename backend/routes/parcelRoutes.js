const express=require('express');
const {parcels,customers}=require('../data/arrays.js')
const parcelRouter=express.Router();

parcelRouter.post('/',(req,res)=>{
    const {customerId,senderAddress,receiverAddress,weight,shipmentStatus}=req.body;
    if (!customerId || !senderAddress || !receiverAddress|| !weight|| !shipmentStatus){
        res.status(400).json({
            message: "Insufficient Data"
        });    
    }
    const customerExists=customers.some((c) => c.customerId===Number(customerId));
    if (!customerExists) {
        return res.status(404).json({
            message: "Referenced customer does not exist"
        });
    }
    const parcelId=Math.floor(1000000+Math.random()*90000000);
    parcels.push({parcelId,customerId: Number(customerId),senderAddress,receiverAddress,weight,shipmentStatus});
    return res.status(201).json({
        message:"New Parcel Created "
    });
});
parcelRouter.get('/:id', function(req, res){
    let id =parseInt(req.params.id);
    const parcel=parcels.find(function(p){
        return p.parcelId===id;
    });
    if(parcel){
        return res.status(200).json(parcel);
    } 
    else{
        return res.status(404).json({
            message: "Parcel Not Found"
        });
    }
});

parcelRouter.get('/',(req,res)=>{
    return res.status(200).json(parcels);
});

module.exports=parcelRouter;