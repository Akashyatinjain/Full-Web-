import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const db = new pg.Client({
  host: "localhost",
  database: "world",
  user: "postgres",
  password: "akashjain042006",
  port: 5432,
});

const app = express();
const port = 3000;

db.connect();

async function checkVisited(){
   const result = await db.query("SELECT country_code FROM visited_countries");
  let countries =[];
  result.rows.forEach((country)=>{
    countries.push(country.country_code)
  });
return countries;
}

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.get("/", async (req, res) => {
  // Query and send result to browser
  const result = await db.query("SELECT country_code FROM visited_countries");
  let countries =[];
  result.rows.forEach((country)=>{
    countries.push(country.country_code)
  });
  console.log(result.rows)
  res.render("index.ejs",{countries:countries,total:countries.length});
});

app.post("/add", async (req, res) => {
  
  const result = req.body["country"];
  try{
  const selction =  await db.query("SELECT country_code FROM countries WHERE country_name = $1",[result]);
      
  //if(selction.rows.length!==0){
    const data = selction.rows[0];
    const countrycode = data.country_code;
    try{
    await db.query("INSERT INTO visited_countries (country_code) VALUES ($1)",[countrycode]);
      res.redirect("/");
    } catch(err){
    console.log(err)
    const countries = await checkVisited();
    res.render("index.ejs",{
        countries: countries,
        total: countries.length,
        error: "Country has already been added, try again.",})
    }
  }catch(err){
    console.log(err)
    const countries = await checkVisited();
    res.render("index.ejs",{
        countries: countries,
        total: countries.length,
        error: "PLEASE enter a valid name of the country",})
    }
  }
);


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
