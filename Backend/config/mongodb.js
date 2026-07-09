import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is not set in environment variables (.env)");
    }

    // Use stable connection options for Atlas
    await mongoose.connect(`${process.env.MONGODB_URI}/prescripto`, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      tls: true,
      tlsAllowInvalidCertificates: false,
    });

    console.log("Database Connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    // Keep server from crashing abruptly; routes can still be tested.
    // You can also choose to rethrow if you want the process to stop.
  }
};

export default connectDB
