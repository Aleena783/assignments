const express=require('express');
const app=express()
const port=5000;
require('dotenv').config();


app.set('view engine','ejs')
const path=require('path');
const methodOverride=require("method-override")
app.use(methodOverride('_method'))
app.set('views',path.join(__dirname,'views'));
app.use(express.urlencoded({extended:true}))
app.use(express.json()) 

app.use(express.static(path.join(__dirname,'public')))

app.use(express.static('public'));
 
const navbar=[{link:'/basic',name:"Home"},
{link:'/basic/form',name:"Add employee"}

]

const employeeModels=require('./models/employeeModels');
const connectDB=require('./connection')



const basicroutes=require('./routes/employee')(navbar);
app.use('/basic',basicroutes);
connectDB()



app.listen(port,()=>{
    console.log(`server is running at ${port}`);
    
})