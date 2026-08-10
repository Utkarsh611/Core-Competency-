const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const path = require("path");
const answerRoutes = require('./routes/answers');
const readingRoutes = require('./routes/readings');
const teamRoutes = require('./routes/teams');
const planRoutes = require('./routes/plans');
const pssqRoutes = require('./routes/pssqs');
const oralRoutes = require('./routes/orals');
const basicRoutes = require('./routes/basics');



const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// View Engine
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// Default Route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "index1.html"));
});
// Serve Static Files
app.use(express.static(path.join(__dirname, "../public")));
//app.use(express.static(path.join(__dirname, "../publicR")));
// Serve the EJS view

//PART5 FOLDER RENDER
app.get("/publicR/index", (req, res) => {
    
    res.render("publicR/index");
});

//PART6 FOLDER 
app.get("/Team6/team6", (req, res) => {
    res.render("Team6/team6");
});

//PART7 FOLDER
app.get("/Plan7/plan7", (req, res) => {
    res.render("Plan7/plan7");
});

//PART 8 FOLDER
app.get("/Pssq8/pssq8",(req, res)=>{
    res.render("Pssq8/pssq8");
});

//PART 9 FOLDER 
app.get("/Oral9/oral9",(req,res) => {
    res.render("Oral9/oral9");
});

//PART 10 FOLDER 
app.get("/Basic1/basic1",(req,res) => {
    res.render("Basic1/basic1");
});


//Result
app.get("/Result/result",(req,res) => {
    res.render("Result/result");
});


// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/subobj', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error(err));

// Routes
app.use('/api/answers', answerRoutes);
//app.use('/api/readings', readingRoutes);
app.use('/readings', readingRoutes);
app.use('/teams', teamRoutes );
app.use('/plans', planRoutes );
app.use('/pssqs',pssqRoutes);
app.use('/orals',oralRoutes);
app.use('/basics',basicRoutes);

// Default Route
// Start Server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
