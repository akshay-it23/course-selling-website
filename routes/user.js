const{ Router} =require("express");
const userRouter=Router();





userRouter.post("/user/signin",function(req,res){
    res.json({
        messgae:"signin successfull"
    })
})

userRouter.post("/user/signup",function(req,res){
    res.json({
        message:"signup successfull"
    })
})



module.exports={
    userRouter:userRouter
}