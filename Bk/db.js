var mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected successfully");
  } catch (err) {
    console.error("MongoDB Connection Error Details:");
    console.error(err);
  }
};
module.exports = connectDB;
