const { connection } = require("../../DB/connection.js")

const addCategory=(req,res,next)=>{
    const query="ALTER TABLE products ADD category VARCHAR(200);"
    connection.execute(query,(error,result)=>{
        if(error){
            return res.status(404).json({msg:"error in query",error})
        }else{
            
            return res.status(200).json({msg:"category add successfully"})
        }
    })
}
const deleteCategory=(req,res,next)=>{
    const query ="ALTER TABLE products DROP COLUMN category";
    connection.execute(query,(err,result)=>{
        if(err){
            return res.status(404).json({msg:"error in query",err})
        }else{
          
             return res.status(200).json({msg:"category deleted successfully"})
        }
    })
}
 
const changeName=(req,res,next)=>{
    const query="ALTER TABLE products MODIFY p_name VARCHAR(200) NOT NULL";
    connection.execute(query,(err,result)=>{
        if(err){
            return res.status(404).json({msg:"error in query",err})
        }else{
            return res.status(200).json({msg:"product name changed successfully"})
        }
    })
}

const addProducts=(req,res,next)=>{
    const query=`INSERT INTO PRODUCTS
     (p_name,p_price,p_stock_quality,s_id)
      VALUES 
      ('Milk',1500,50,1),
      ("bread",1000,30,1),
      ("eggs",2000,40,1)`

      connection.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({msg:"error in query"})
        }else{
            result.affectedRows>0?
             res.status(201).json({msg:"failed to  added "}):
             res.status(400).json({msg:""})
        }
      })
}
const updateProduct=(req,res,next)=>{
    const {price,name} =req.body
    query="UPDATE products SET p_price=? WHERE p_name=?";
connection.execute(query,[price,name],(err,result)=>{
if(err){
    return res.status(500).json({msg:"error in query"})
}else{
    result.affectedRows>0?
    res.status(200).json({msg:"product update successfully"}):
    res.status(404).json({msg:"product not update"})
}
})
}
const deleteProduct = (req, res, next) => {
  const { name } = req.body;

  const query = "DELETE FROM products WHERE p_name = ?";

  connection.execute(query, [name], (err, result) => {
    if (err) {
      return res.status(500).json({ msg: "error in query" });
    }

    if (result.affectedRows > 0) {
      return res.status(200).json({ msg: "product deleted successfully" });
    } else {
      return res.status(404).json({ msg: "product not found" });
    }
  });
};

const quantitySold = (req, res, next) => {
    const query = `
    SELECT 
        p.p_name,
        SUM(s.sl_Quantity_Sold) AS total_sold
    FROM products p
    JOIN sales s
        ON p.p_id = s.p_id
    GROUP BY p.p_id, p.p_name;
    `;

    connection.execute(query, (err, result) => {
        if (err) {
            return res.status(500).json({ msg: "Error in query", error: err });
        }
        return res.status(200).json({
            msg: "Total quantity sold for each product",
            data: result
        });
    });
};

const highestStock=(req,res,next)=>{
    const query="SELECT * FROM products ORDER BY p_stock_quality DESC LIMIT 1 "
    connection.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({msg:"error in query"})
        }else{
            return res.status(200).json({msg:"done",result})
        }
    })
}
const nameStartF=(req,res,next)=>{
    const query =`select * FROM products WHERE p_name LIKE "f%" `
    connection.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({msg:"error in query"})
        }else{
            return res.status(200).json({msg:"done", result})
        }
    })
}
 const neverSolid=(req,res,next)=>{
    const query="SELECT p.* FROM products p left join sales s ON p.p_id=s.p_id WHERE s.p_id IS NULL"
    connection.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({msg:"error in query"})
        }else{
            return res.status(200).json({msg:"done", result})
        }
    })
 }

 const allSales=(req,res,next)=>{
    const query="SELECT s.sl_date, p.p_name FROM sales s JOIN products p ON s.sl_id=p.p_id"
    connection.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({msg:"error in query"})
        }else{
            return res.status(200).json({msg:"done",result})
        }
    })
 }
module.exports={
    addCategory,
    deleteCategory,
    changeName,
    addProducts,
    updateProduct,
    deleteProduct,quantitySold,
    highestStock,
    nameStartF,
    neverSolid,allSales
}