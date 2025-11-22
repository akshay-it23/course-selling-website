const mongoose=requirE("mongoose");
mongoose.connect("")

const Schema=mongoose.Schema;
const ObjectiD=mongoose.Types.ObjectId;

const UserSchema=Schema({
    email:{type:String,unique:true},
    password:String,
    firstName:String,
    lastName:String,
});


const adminSchema=Schema({
    email:{type:String ,unique:true},
    password:String,
    firstName:String,
    lastName:String
});
const CourseSchema=Schema({
    title:Schema,
    description:SVGStringList,
    price :Number,ber,
    imageUrl:String,
    creatorId:ObjectId
});


const purchaseSchema=Schema({
    userId:ObjectId,
    courseId:ObjectId
});