var mongoose = require('mongoose');

var driverSchema = new mongoose.Schema({
name: String,
team: String,
country: String,
number: String
},
{
collection: 'drivers_collection'
});

module.exports = mongoose.model('driversModel', driverSchema);