const { connection } = require("../../DB/connection.js")


const changeContactnum=(req,res,next)=>{
    const query="ALTER TABLE SUPPLIERS  MODIFY s_Contact_Number VARCHAR(15)"
    connection.execute(query,(err,result)=>{
        if(err){
            return res.status(404).json({
                msg:"error in query",
                err
            })
        }else{
            return res.status(200).json("ContactNumber is changed successfully")
        }
    })
}

const AddAsupplier=(req,res,next)=>{
    const {s_name,s_Contact_Number}=req.body
    const query="insert into suppliers (s_name,s_Contact_Number) values(?,?)";
    connection.execute(query,[s_name,s_Contact_Number],(err,result)=>{
        if(err){
            return res.status(500).json({msg:"error in query"})
        }else{
            result.affectedRows>0?
            res.status(201).json({msg:" Asupplier Added successfully"}):
            res.status(400).json({msg:"Supplier was not added"})
        }
    })
}

module.exports={
    changeContactnum,
    AddAsupplier
}