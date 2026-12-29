import mongoose from 'mongoose';

// // // // database connection // // // // 
const connectDB=async()=>{
  await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB connected successfully ${mongoose.connection.host}`);
  }

export default connectDB;