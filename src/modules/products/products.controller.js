const { Router } = require("express");
const { addCategory, deleteCategory, changeName, addProducts, updateProduct, deleteProduct, quantitySold, highestStock, nameStartF, neverSolid, allSales } = require("./products.service.js");
const productRouter=Router()

productRouter.put("/add-category" , addCategory);
productRouter.delete("/delete-category",deleteCategory)
productRouter.put("/change-name",changeName)
productRouter.post("/addProducts",addProducts)
productRouter.put("/update-product",updateProduct)
productRouter.delete("/deleteProduct",deleteProduct)
productRouter.get("/quantitySold",quantitySold)
productRouter.get("/highestStock",highestStock)
productRouter.get("/nameStartF",nameStartF)
productRouter.get("/neverSolid",neverSolid)
productRouter.get("/allSales",allSales)
module.exports={
    productRouter
}
