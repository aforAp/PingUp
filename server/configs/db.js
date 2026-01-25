import mongoose from "mongoose";

const connectDB = async () => {
    const MongoDBURI = process.env.MONGODB_URI.replace('<db_password>', process.env.MONGODB_PASSWORD);

    try {
        mongoose.connection.once('connected', () => console.log('Database connected'))
        await mongoose.connect(`${MongoDBURI}/pingup`, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
    } catch (error) {
        console.log('MongoDB connected successfully');

    }
};

export default connectDB;