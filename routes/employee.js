// const express=require('express')//Require express
// const router=express.Router();//require route instance
// const path=require("path")
// router.use(express.json());
// router.use(express.urlencoded({extended:true}));

// function routes(nav){
// router.get('/',(req,res)=>{
//     res.render("home",{
//         title:'ejs',
//         data,
//         nav

//     })
// })

// router.get('/form',(req,res)=>{
//     res.render("employee",{
//         title:'form',
//         nav
//     })
// })

// router.post("/add",(req,res)=>{
//     console.log("")
//     data.push(req.body);
//     res.redirect('/basic');


// })

// router.get('/edit/:id',(req,res)=>{
//     const id=req.params.id;
//     res.render('edit',
//         {title :"Edit employee", 
//         employee:data[id],id,nav})
// })
//  router.put('/update/:id',(req,res)=>{
//     const id=req.params.id;
//     data[id]=req.body;
//     res.redirect('/basic');
//  })

//  router.delete('/delete/:id',(req,res)=>{
//     const id=req.params.id;
//     data.splice(id,1)
//     res.redirect('/basic');
//  })


// return router
// }

// module.exports=routes




const express = require('express');
const router = express.Router();
const empModel = require('../models/employeeModels');

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

module.exports = function(nav) {

    router.get('/', async (req, res) => {
        const emps = await empModel.find();
        res.render("home", {
            title: 'Employee List',
            data: emps,
            nav
        });
    });

    router.get('/form', (req, res) => {
        res.render("Employee", {
            title: 'Add Employee',
            nav
        });
    });

router.post("/add", async (req, res) => {
    try {
        const newEmp = new empModel(req.body);
        await newEmp.save();                 
        res.redirect('/basic');                
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving employee");
    }
});

    router.get('/edit/:id', async (req, res) => {
        try {
            const employee = await empModel.findById(req.params.id);
            res.render('edit', {
                title: "Edit Employee",

                employee:employee,
                nav
            });
        } catch (err) {
            res.status(500).send("Error fetching employee: " + err.message);
        }
    });

    router.put('/update/:id', async (req, res) => {
        try {
            await empModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.redirect('/basic');
        } catch (err) {
            res.status(500).send("Error updating employee: " + err.message);
        }
    });

    router.delete('/delete/:id', async (req, res) => {
        try {
            await empModel.findByIdAndDelete(req.params.id);
            res.redirect('/basic');
        } catch (err) {
            res.status(500).send("Error deleting employee: " + err.message);
        }
    });

    return router;
};




