const express=require("express")

const { productRouter } = require("./modules/products/products.controller.js")
const { suppliersRouter } = require("./modules/supplies/supplies.controller.js")
const { salesRouter } = require("./modules/sales/sales.controller.js")
const { checkConnectionDB } = require("./DB/connection.js")
const app=express()
const port=3000


const bootstrap=()=>{

app.use(express.json())

checkConnectionDB()
app.get("/",(req,res,next)=>{
  res.status(200).json({msg:"welcome in my app😍😍❤️"})
})
app.use("/products",productRouter)
app.use("/suppliers",suppliersRouter)
app.use("/sales",salesRouter)
app.use((req,res,next)=>{
    res.status(404).json({msg:`your url ${req.originalUrl} not found`})
})
app.listen(port,()=>{
    console.log(`your server is work in port ${port}`);
    
})
}

module.exports=bootstrap