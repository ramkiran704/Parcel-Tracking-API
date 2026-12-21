const express=require('express');
const {readdata,writedata}=require('../utils/fileHandler');
const parcelRouter=express.Router();

parcelRouter.post('/',async(req,res)=>{
    const {customerId,senderAddress,receiverAddress,weight}=req.body;
    if (!customerId || !senderAddress || !receiverAddress|| !weight){
        return res.status(400).json({
            message: "Insufficient Data"
        });    
    }
    const customers=await readdata('customers.json');
    const customerExists=customers.some((c) => c.customerId===Number(customerId));
    if (!customerExists) {
        return res.status(404).json({
            message: "Referenced customer does not exist"
        });
    }
    const parcelId=Math.floor(1000000+Math.random()*90000000);
    const parcels=await readdata('parcels.json');
    parcels.push({parcelId,customerId: Number(customerId),senderAddress,receiverAddress,weight,shipmentStatus:'Booked'});
    await writedata('parcels.json',parcels);
    return res.status(201).json({
        message:"New Parcel Created ",
        parcelId
    });
});
parcelRouter.get('/:id', async(req, res)=>{
    const parcels=await readdata('parcels.json');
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

parcelRouter.get('/',async(req,res)=>{
    const parcels=await readdata('parcels.json');
    return res.status(200).json(parcels);
});

module.exports=parcelRouter;