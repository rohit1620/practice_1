require("dotenv").config();
const express=require("express");
const cors=require("cors")

const app=express();
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.status(200).json({"msg":"home page"})
});

app.listen(3000,()=>{
    console.log("server running port on 3000")
})