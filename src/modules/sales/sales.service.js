const { connection } = require("../../DB/connection")


const productSale=(req,res,next)=>{
    const {p_id,sl_Quantity_Sold,sl_date}=req.body
    const query=`INSERT INTO sales (p_id,sl_Quantity_Sold,sl_date)
     VALUES (?,?,?)`

     connection.execute(query,[p_id,sl_Quantity_Sold,sl_date],(err,result)=>{
        if(err){
            return res.status(500).json({msg:"error in query"})
        }else{
            if(result.length==0){
                res.status(400).json({msg:"product not found"})
            }
            if(result.affectedRows>0){
                res.status(201).json({msg:"product sales successfully"})
            }else{
                res.status(400).json({msg:"Product sale not recorded"})
            }
        }
     })
}

module.exports={
    productSale
}