const fs=require('fs');
const path=require('path');

async function readdata(filename){
    const filepath=path.join(__dirname,'..','data',filename);
    const res=await fs.promises.readFile(filepath,'utf-8');
    const data=JSON.parse(res);
    return data;
}

async function writedata(filename,data){
    const filepath=path.join(__dirname,'..','data',filename);
    await fs.promises.writeFile(filepath,JSON.stringify(data,null,2));

}

module.exports={readdata,writedata};