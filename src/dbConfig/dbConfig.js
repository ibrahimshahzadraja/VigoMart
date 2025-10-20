import mongoose from "mongoose";

let connection = null;

export const dbConnect = async() => {
    try {
        if(connection) return;

        let dbConnection = await mongoose.connect(process.env.MONGO_DB_URI + "/VigoMart");
        connection = dbConnection.connection.readyState;

        console.log("Database connected successfully!");
    } catch (error) {
        console.log(error);
    }
}