import express from "express";
const app = express();
const port=3000;

app.get("/",(req,res) =>{
  res.send("<h1>Akash jain</h1>");
});
app.get("/contact",(req,res) =>{
    res.send("771058");
  })
  app.get("/about",(req,res) =>{
    res.send("Namaste");
  })
app.listen(port,()=>{
    console.log(`server is on port ${port}.`);
})


// ✅ Kaam        | ✅ Function ya method   | ✅ Description (Desi Style)
// GET request    | https.get()             | Bhai data maang raha hai
// POST request   | https.request()         | Bhai data bhej raha hai
// res.on("data") | Data aa raha hai        | Tukdo mein aata hai
// res.on("end")  | Sab data aagaya         | Ab use kar le
// req.write()    | Data bhejna (POST only) | Yeh likh ke bhej
// req.end()      | Request khatam          | Yeh bol: "Bhai done"