// const { name } = require('ejs');
const mongoose=require('mongoose')
const employeeSchema=new mongoose.Schema({
    employeeName:{type:String,required:true},
    employeeDesignation:String,
    employeeLocation:String,
    salary:Number

});
module.exports=mongoose.model('employees',employeeSchema)

