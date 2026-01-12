const {Schema, model} = require('mongoose')

const carsSchema = new Schema({
    name: String,
    isAvailable: Boolean
})

const Car = model('Car',carsSchema)

module.exports = Car