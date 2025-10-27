const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express ();
const expressLayouts = require('express-ejs-layouts'); //new

const mongoose = require('mongoose');
const methodOverride = require("method-override");
const morgan = require("morgan");

app.use(express.static('public')) //new

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});
app.use(expressLayouts);    //new
app.set ('layout', 'layouts/two-col');  //new
app.set('view engine', 'ejs'); //new

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method")); // new
app.use(morgan("dev"));
const Country = require("./models/country.js");

//localhost/ should render the index.ejs page.      Working: 10/26 3:38PM
app.get("/", async (req, res) => {
  res.render("index.ejs");
});

//display all notes
app.get("/notes", async (req, res) => {
    const allNotes = await Country.find();      //returning all documents in collection then assigning to varible once received
    res.render("notes/index.ejs", {notes: allNotes});      //notes is now available in the ejs for allNotes
});





app.get("/notes/new", (req, res) => {
  res.render("notes/new.ejs");
});

app.get("/notes/:countryId", async (req, res) => {
    const currentCountry = await Country.findById(req.params.countryId);
    res.render("notes/show.ejs", {country: currentCountry});
});


app.post("/notes", async (req,res) => { //sets booleon for the checkbox, checkbox originally reads on or off, middleware process
    if (req.body.visited === "on") {
        req.body.visited = true;
    } else {
        req.body.visited = false;
    }
    await Country.create(req.body);    //
    res.redirect("/notes");
})

app.delete("/notes/:countryId", async (req, res) => {
    await Country.findByIdAndDelete(req.params.countryId);
    res.redirect("/notes");
});

app.get("/notes/:countryId/edit", async (req, res) => {
  const currentCountry= await Country.findById(req.params.countryId);
res.render("notes/edit.ejs", {
    country:currentCountry,
});
});
// server.js

app.put("/notes/:countryId", async (req, res) => {
  
  if (req.body.visited === "on") {
    req.body.visited = true;
  } else {
    req.body.visited = false;
  }
await Country.findByIdAndUpdate(req.params.countryId, req.body);
res.redirect(`/notes/${req.params.countryId}`);
});







app.listen(3000, () => {
    console.log('Port 3000');
});