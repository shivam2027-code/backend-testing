require('dotenv').config()
const express = require('express')

const app = express()

let port = 3000;

app.listen(process.env.PORT, ()=>{
    console.log(`listen on the port ${port}`)
})

app.get("/",(req,res)=>{
    res.send("hello guys")
})

app.get("/user",(req,res)=>{
    res.send("hello users")
})

app.get("/chat",(req,res)=>{
    res.send("backend happening")
})

