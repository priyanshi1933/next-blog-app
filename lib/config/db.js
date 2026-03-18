import mongoose from "mongoose";

export const ConnectDB=async()=>{
    await mongoose.connect('mongodb+srv://opash_priyanshi:priyanshi@cluster0.km6fysi.mongodb.net/blog-app');
    console.log("DB Connected");
}