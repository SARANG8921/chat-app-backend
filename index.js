const express= require('express')
const cors= require('cors')
require('dotenv').config()

const connectDB=require('./config/connectDB')

const router=require('./routes/index')

const cookiesParser=require('cookie-parser')

const{app,server}=require('./socket/index')

//const app= express()
app.use(cors({
    origin:  ["http://localhost:8080", "http://localhost:5173"],
    credentials:true
}))

app.use(express.json());

app.use(cookiesParser());

const PORT= process.env.PORT ||8080

app.get('/',(req,res)=>{
    res.json({
        message:"Server Running at"+PORT
    })
})

//api EndPoint
app.use('/api',router)


connectDB().then(()=>{
   server.listen(PORT,()=>{
    console.log("Server Running at" + PORT)

    
})
    
})



