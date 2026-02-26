import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const dropSlugIndex = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");

        const collection = mongoose.connection.collection('websites');
        await collection.dropIndex('slug_1');
        console.log("Successfully dropped slug_1 index");

        process.exit(0);
    } catch (error) {
        console.error("Error dropping index:", error.message);
        process.exit(1);
    }
};

dropSlugIndex();
