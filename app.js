const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
require("./config/dbConnect");

app.use("/api/movies", require("./routes/movieRoutes.js"));

app.get("/", (req, res) => res.send("Root Page"));

app.get("/about", (req, res)=> res.send("About Page / GET"));
app.post("/about", (req, res) => res.send("About Page / POST"));

app.get("/headers", (req, res) => res.send(headers));
app.get("/search", (req, res) => res.send(`Searching for ${req.query.title}`));

app.listen(3000, ()=>console.log("Server running at port 3000"));
