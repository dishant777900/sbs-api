require('dotenv').config();
const express = require('express')
const cors = require("cors");
const app = express()
const userRoute = require('./Routes/user')
const contactRoute = require('./Routes/contact')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
const fileUpload = require('express-fileupload')


const connectWithDatabase = async()=>{
    try
    {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log('connected with database')
    }
    catch(err)
    {
       console.log('something is galat')
       console.log(err) 
    }
}

connectWithDatabase()


app.use(bodyParser.json())
app.use(bodyParser.urlencoded())

app.use(fileUpload({
    useTempFiles:true,
    tempFileDir:'/tmp/'
}))

app.use(cors())
app.use('/user',userRoute)
app.use('/contact',contactRoute)

module.exports = app
