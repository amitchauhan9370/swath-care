import mongoose from "mongoose";

const connectDB = async () => {
  const connectionString = process.env.MONGODB_CONNECTION_STRING;

  if (!connectionString) {
    console.error("ERROR: MONGODB_CONNECTION_STRING environment variable is not defined in the environment!");
    process.exit(1);
  }

  try {
    const connectionInstance = await mongoose.connect(connectionString);

    console.log(
      `\nMongoDb connected || DB HOST:${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.error("MONGODB connection FAILED: ", error);
    process.exit(1);
  }
};

export default connectDB;
