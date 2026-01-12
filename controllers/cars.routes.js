const router = require('express').Router()
const Car = require("../models/car")

router.get('/',async(req,res)=>{
    const allCars = await Car.find()
    res.render('all-cars.ejs',{allCars: allCars})
})

router.get('/new',(req,res)=>{
    res.render('new-car.ejs')
})

router.get('/:id',async(req,res)=>{
     console.log(req.params)
     const foundCar = await Car.findById(req.params.id)
     res.render('car-details.ejs',{foundCar: foundCar})
})








router.post('/cars',async(req,res)=>{
    if(req.body.isAvailable){
        req.body.isAvailable = true
    }
    else{
        req.body.isAvailable = false
    }
    const createdCar = await Car.create(req.body)

    res.redirect('/cars')
})


router.get('/update/:id', async(req,res)=>{
    const foundCar = await Car.findById(req.params.id)
    res.render('update-car.ejs',{foundCar: foundCar})
})

router.post('/update/:id', async (req,res)=>{
    if(req.body.isAvailable){
        req.body.isAvailable = true
    }
    else{
        req.body.isAvailable = false
    }

    const updatedCar = await Car.findByIdAndUpdate(req.params.id, req.body)
    res.redirect('/cars')
})


router.post('/delete/:id', async(req,res)=>{
    const deletedCar = await Car.findByIdAndDelete(req.params.id)

    res.redirect('/cars')
    
})




module.exports = router