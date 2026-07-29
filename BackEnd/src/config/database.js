const mongoose = require("mongoose");

const connectToDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to Db");
  } catch (error) {
    console.error("Error connecting to Db:", error);
  }
};

module.exports = connectToDb;
