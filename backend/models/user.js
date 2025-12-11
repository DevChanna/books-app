import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    userId:{
        type: Number,
        require:false
    },
    name:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        unique: true,
        required: false,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Invalid email format"]
    },
    username:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true, 
        minlength: 6,
    }
});

const User = mongoose.model("User",UserSchema)

export default User