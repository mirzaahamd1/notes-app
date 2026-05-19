import mongoose from "mongoose";

const noteSchema = mongoose.Schema(
    {
        title:{type:String,
            required:[true,"Please Add Title"],
            trim:true
        },
        content:{type:String,
            required:[true,"Please Add Content"]
        }
    },{timestamps:true}
)

const Note = mongoose.model("Note",noteSchema)
export default  Note
