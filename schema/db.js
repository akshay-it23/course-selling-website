const mongoose=requirE("mongoose");
mongoose.connect("")

const Schema=mongoose.Schema;
const ObjectiD=mongoose.Types.ObjectId;

const UserSchema= new Schema({
    email:{type:String,unique:true},
    password:String,
    firstName:String,
    lastName:String,
});


const adminSchema=new Schema({
    email:{type:String ,unique:true},
    password:String,
    firstName:String,
    lastName:String
});
const CourseSchema=new Schema({
    title:Schema,
    description:SVGStringList,
    price :Number,ber,
    imageUrl:String,
    creatorId:ObjectId
});


const purchaseSchema=new Schema({
    userId:ObjectId,
    courseId:ObjectId
});


const userModel=mongoose.model("user",userSchema);
  const adminModel=mongoose.model("admin",adminSchema);
  const courseModel=mongoose.model("course",courseSchema);
  const purchaseModel=mongoose.model("purchase",purchaseSchema);
 console.log()