import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/agrihub");
    console.log(`📊 MongoDB Connection Established: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Database Connection Fail-Stop: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;