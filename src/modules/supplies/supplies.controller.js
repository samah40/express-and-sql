const router=require("express")
const suppliersRouter=router()
const { changeContactnum, AddAsupplier } = require("./supplies.service.js");

suppliersRouter.put("/change-contactnum", changeContactnum)
suppliersRouter.post("/Add-Asupplier",AddAsupplier)

module.exports={
    suppliersRouter
}