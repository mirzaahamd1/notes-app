import express from "express"
import "dotenv/config"
import {connectDB} from "./config/db.js"
import noteRoutes from './routes/noteRoutes.js'

const app = express()
app.use(express.json())


app.use('/api/notes', noteRoutes)

app.listen(process.env.PORT,()=>{
    connectDB()
    console.log(`App is running at http://localhost:${process.env.PORT} `)
})