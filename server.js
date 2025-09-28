import express from 'express';
import mongoose from "mongoose";
import { shortUrl, getOriginalUrl } from './Controllers/url.js';

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect("mongodb+srv://amitkumar9060195332_db_user:QJsOEc65MScRNWZ8@cluster0.hlbsyy1.mongodb.net/",
    {dbName: "NodeJs_Mastery_Course"}
)
.then(() => {
  console.log("Connected to MongoDB...!");
}).catch((err) => {
  console.error("Error connecting to MongoDB...", err);
});

// renderingf the ejs file
app.get("/", (req, res) => {
    res.render("index.ejs", {shortUrl: null});
});

// post request to create short url
app.post("/short", shortUrl);

// redirect to original url using short code:  dynamic routeing
app.get("/:shortCode", getOriginalUrl);

const port = 1000;
app.listen(port, () => console.log(`Server is running on port ${port}`));