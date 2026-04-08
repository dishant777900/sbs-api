const express = require('express')
const app = express()

const userRoute = require('./Routes/user')
const contactRoute = require('./Routes/contact')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
// first demo api

// app.get('/getData',(req,res)=>{
//     res.status(200).json({
//         fullName : 'kumar',
//         email : 'kumar@gmail.com'
//     })
// })

// // student ka collection get karne ka api
// app.get('/student',(req,res)=>{
//     const studentData = [
//         { id : 1, name : 'satya', email: 'satya@gmail.com'},
//         { id:2, name: 'aman', email: 'aman@gmail.com'},
//         { id: 3, name: 'roshan',email: 'roshan@gmail.com'}
//     ]
//     res.status(200).json({
//         students:studentData
//     })
// })


// //product list api
// app.get('/product',(req,res)=>{
//     const productList = [
//         { id:1,pName:'laptop',price:50000},
//         { id:2,pName:'mouse',price:500},
//         { id:3,pName:'keyboard',price:1000}
//     ]
//     res.status(200).json({
//         products:productList
//     })
// })


// // login api
// app.post('/login',(req,res)=>{
//     res.status(200).json({
//         fullName: "dishant kaumar",
//         email:"kumar@gmail.com"
//     })
// })


mongoose.connect('mongodb+srv://dishant:dishant123@myapp.lneruk9.mongodb.net/?appName=MYAPP')
.then(()=>{
    console.log('connected with database')
})
.catch(err=>{
    console.log('something is wrong')
    console.log(err)
})


// const connectwithDatabase = async()=>{
//     try{
//         await mongoose.connect('mongodb+srv://dishant:dishant123@myapp.lneruk9.mongodb.net/?appName=MYAPP')
//         console.log('connected with database')
//     }
//     catch(err)
//     {
//         console.log('something is wrong')
//         console.log(err)
//     }
// }

// connectwithDatabase()


app.use(bodyParser.urlencoded())
app.use(bodyParser.json)

// app.use('/user',userRoute)
app.use('/contact',contactRoute)
module.exports = app