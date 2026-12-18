const mongoose = require("mongoose");
const { connectDatabase } = require("./db");

connectDatabase()
  .then(() => {
    console.log("MongoDB is connected and sample products are ready.");
    return mongoose.disconnect();
  })
  .catch((error) => {
    console.error("Database setup failed:", error.message);
    process.exitCode = 1;
  });
