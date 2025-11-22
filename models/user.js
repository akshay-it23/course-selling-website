  const { Schema}=requrie("mongoose");
  const userSchema=Schema({

  });
  const adminSchema=Schema({

  });

  const purchaseSchema=Schema({

  });
  const cousrSchema=Schema({

  });
  const userModel=mongoose.Model("user",userSchema);
  const adminModel=mongoose.Model("admin",adminSchema);
  const courseModel=mongoose.Model("course",courseSchema);
  const purchaseModel=mongoose.Model("purchase",purchaseSchema);


  module.exports={
    userModel,
    adminModel,
    courseModel,
    purchaseModel
  }