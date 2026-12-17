const express=require('express');
const customerRouter=express.Router();
const {customers}=require('../data/arrays');
customerRouter.get('/:id', function(req, res){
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

customerRouter.post('/',(req,res)=>{
    const {name,phone,email}=req.body;
    if (!name || !phone || !email){
        return res.status(404).json({
            message: "Insufficient Data"
        });    
    }
    const customerId=Math.floor(10000+Math.random()*900000)
    customers.push({customerId,name,phone,email});
    return res.status(201).json({
        message:"New Customer is Created "
    });
});

customerRouter.get('/',(req,res)=>{
    res.status(200).json(customers);
});
module.exports=customerRouter;