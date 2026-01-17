const {Router}=require("express")
const { productSale } = require("./sales.service.js")
const salesRouter=Router()


salesRouter.post("/productSale",productSale)
module.exports={
    salesRouter
}