import express from "express";
const app = express();
const port = 3000;

// Step 1: Set view engine
app.set("view engine", "ejs");

// Step 2: Define single route with logic inside
app.get("/", (req, res) => {
    let today = new Date();
    let day = today.getDay();
   // console.log(day)

    let daytype = (day === 0 || day === 6) ? "a weekend" : "a weekday";
    let advice = (day === 0 || day === 6) ? "do a lot of rest" : "do a lot of work";

    res.render("index", { daytype: daytype, advice: advice });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
