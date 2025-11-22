const express=require('express');
const {userRouter} =require("./router/user");
const { courseRouter}=require("./routes/course");
const {adminRouter}=require("adminRouter");
const app=express()
app.use(cors(({
    origin:"*",
    methods:["GET","POST","PUT","DELETE"],
    allowedHeaders:["Content-Type","Author"]
})))



app.use("api/v1/user",userRouter);
app.use("api/v1/course",courseRouter);
app.use("api/v1/admin",adminRouter);










const PORT=process.env.PORT || 5000;
app.listen( PORT,()=>{

    console.log(`port is listening at${PORT}`);
})