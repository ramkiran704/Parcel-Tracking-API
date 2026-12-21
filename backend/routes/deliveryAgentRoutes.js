const express=require('express');
const router=express.Router();
const {readdata,writedata}=require('../utils/fileHandler.js');
router.post('/',async(req,res,next)=>{try{
    const{name,phone,serviceArea}=req.body;
if(!name||!phone||!serviceArea){
    return res.status(400).json({message:"Please provide all required fields"});
}
const agents=await readdata('deliveryagents.json');
const agentId=agents.length+1;
const availabilityStatus='Available';
const a={agentId,name,phone,serviceArea,availabilityStatus};
agents.push(a);
await writedata('deliveryagents.json',agents);
res.status(201).json({message:'Delivery agent added',agent:a});
}
catch(error){
    next(error);
}
});


router.get('/',async(req,res,next)=>{
    try{
        const agents= await readdata('deliveryagents.json');
        const status=req.query.status;
    if(status){
        const aa=agents.filter(agent=>agent.availabilityStatus===status);
        return res.status(200).json({message:`Agents with status ${status}`,agents:aa});
    }
    return res.status(200).json({message:'All delivery agents',agents:agents});
}
catch(error){
    next(error);
}});

module.exports=router;