import mongoose from "mongoose";

const BookSchema = new mongoose.Schema({

    bookId:{
        type:Number,
        require:false
    },

    bookName:{
        type:String,
        required:true
    }
},
{
    timestamps: true
}

);

const book = mongoose.model('Book',BookSchema)

export default book