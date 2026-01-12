const express = require('express')
require('dotenv').config()
const app = express()
const morgan = require('morgan')
const carRoutes = require("./controllers/cars.routes")
const Car = require('./models/car')


app.use(express.static('public'))
app.use(express.urlencoded({ extended: false }));

const mongoose = require('mongoose')

app.use(morgan('dev'))

async function conntentToDB(){
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log('Connection Successful')
    }
    catch(err){
        console.log('Error in Connection')
    }
}
conntentToDB()




app.get('/',(req,res)=>{
    res.render('homepage.ejs')
})

app.use('/cars',carRoutes)


app.listen(3000,()=>{
    console.log('App is working')
})
