const express=require('express');
const customerRouter=express.Router();
const {readdata,writedata}=require('../utils/fileHandler');
customerRouter.get('/:id', async(req, res)=>{
    const customers=await readdata('customers.json');
    let customerId = parseInt(req.params.id);
    const customer =customers.find(function(c){
        return c.customerId===customerId;
    });
    if(customer){
        res.status(200).json(customer);
    } 
    else{
        res.status(404).json({
            message: "Customer Not Found"
        });
    }
});

customerRouter.post('/',async(req,res)=>{
    const {name,phone,email}=req.body;
    if (!name || !phone || !email){
        return res.status(400).json({
            message: "Insufficient Data"
        });    
    }
    const customers=await readdata('customers.json');
    const customerId=Math.floor(10000+Math.random()*900000)
    customers.push({customerId,name,phone,email});
    await writedata('customers.json',customers);
    return res.status(201).json({
        message:"New Customer is Created ",
        customerId
    });
});

customerRouter.get('/',async(req,res)=>{
    const customers=await readdata('customers.json');
    res.status(200).json(customers);
});
module.exports=customerRouter;