const{ Router} =require("express");
const adminRouter=Router();




adminRouter.post("/user/signin",function(req,res){
    res.json({
        messgae:"signin successfull"
    })
})


  

adminRouter.post("/user/signup",function(req,res){
    res.json({
        message:"signup successfull"
    })
})

adminRouter.post("/course",funxtion(req,res){
  res.json
})
adminRouter.put("/course",function(ereq,res){
    res.json({
        message:"course"
    })
})
adminRouter.get("/course",function(ereq,res){
    res.json({
        message:"course"
    })
})
module.exports={
adminRouter:adminRouter
}