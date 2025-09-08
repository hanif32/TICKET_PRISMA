 import express from 'express'
 import dotenv from 'dotenv'
 import bodyParser from 'body-parser'
 import userRoute from './routes/user_route.js'
 import cors from 'cors'

 const app = express()
 app.use(express.json())
 app.use(bodyParser.urlencoded({extended:true}))
 app.use(cors())
 app.use("/user", userRoute)
 dotenv.config()

 app.listen(process.env.app_port, ()=>{
    console.log("server run on " + process.env.app_port)
 })


