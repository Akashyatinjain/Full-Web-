const express =require("express");
const bodyParser = require("body-parser");
import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));


const app = express();
const port=3000
app.use(bodyParser.urlencoded({ extended: true })); // for form data

var userisvarified = false; 

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

function passwordCheck(req,res,next){
  const password =req.body["password"];
  if(password === "ILove"){
    userisvarified =true;
  }
  next();
  
}
app.use(passwordCheck)
app.get("/",(req,res)=>{
 res.sendFile(__dirname + "/public/index.html");
})
app.post("/check",(req,res)=>{
  if(userisvarified){
  res.sendFile(__dirname + "/public/secret.html");
  }else{
    res.sendFile(__dirname + "/public/index.html")
  }
})