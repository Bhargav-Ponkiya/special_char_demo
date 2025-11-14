require("dotenv").config();

const app = require("./app");
const connectDB = require("./DB/connectDB");

const port = process.env.PORT || 5000;

const start = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.log("Failed to connect to database:", error);
    process.exit(1);
  }
};

start();
