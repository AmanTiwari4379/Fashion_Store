import mongoose from "mongoose";

let cached = globalThis.mongoose;

if(!cached){
    cached = globalThis.mongoose = {
        conn: null,
        promise: null
    };
}

const connectDB = async ()=> {

    if(!process.env.MONGODB_URI){
        throw new Error("MONGODB_URI is missing");
    }

    // Reuse existing connection
    if(cached.conn && mongoose.connection.readyState == 1){
        return cached.conn;
    }

    // Create connection
    if(!cached.promise){
        cached.promise = mongoose.connect(
            process.env.MONGODB_URI,
            {
                dbName: "E-commerce"
            }
        ).then((mongoose)=> {
            console.log("MongoDB Connected Successfully");
            return mongoose;
        }).catch((error)=> {
            cached.promise = null;
            throw error;
        })
    }

    cached.conn = await cached.promise;
    return cached.conn;

}
export default connectDB;
