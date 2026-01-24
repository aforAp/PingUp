import mongoose from "mongoose";

const connectDB = async () => {
    let connectionString = process.env.MONGODB_URI.replace('<db_password>', process.env.MONGODB_PASSWORD);
    try {
        mongoose.connection.on('connected', () => {
            console.log('Mongoose connected to DB');
        });
        await mongoose.connect(`${connectionString}/pingup`);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection error:', error.message);
    }
};

export default connectDB;