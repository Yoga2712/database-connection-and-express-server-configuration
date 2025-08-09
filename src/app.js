import express from "express";

const app = express();

app.use(express.urlencoded())
app.use(express.json())
app.use(express.static("public/"))
app.get("/",(req, res)=>{
    res.send("welcome to the home page!")
})
app.get("/login",(req,res)=>{
    res.send("Login sucessfully!")
})
app.get("/purchase",(req,res)=>{
    res.send("buy your fav products!")
})
app.get("/cart",(req,res)=>{
    res.send("visit your cart!")
})

export default app;