const { Router}=require("express");
const courseRouter=Router();

courseRouter.post("/cousr/purchase",function(req,res){
    res.json({
        message:"purchase succesfull"
    })
})
courseRouter.get("course/preview",function(req,res){
    res.json({
        message:"siggnup ednpoint"
    })
})


module.exports={
    courseRouter:courseRouter
}