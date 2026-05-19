import mongoose from "mongoose"
import "dotenv/config"

export const connectDB = async ()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGOOSE_URI)
        console.log("Connected to mongodb")
    } catch (error) {
        console.log("error while connecting to MongoDB" + error)
    }
}

