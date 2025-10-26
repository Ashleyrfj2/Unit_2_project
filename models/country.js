const mongoose = require("mongoose");

const countrySchema = new mongoose.Schema({
    name: String,
    visited: Boolean ,
    newNote: String,
   
});
const Country = mongoose.model("Country", countrySchema);
module.exports = Country;