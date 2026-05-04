const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const authRoutes = require("./Routes/auth");
const cors = require("cors");
const dotenv = require("dotenv");

const app = express();

// dot env config
dotenv.config();

const PORT = process.env.PORT || 8080;


// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use('/auth', authRoutes);


mongoose
  .connect(process.env.MONGO_URL, {
    serverSelectionTimeoutMS: 50000,
  })
  .then(() => {
    console.log("MongoDb Connected!");

    app.listen(PORT, () => {
      console.log(`Server is Running on PORT: ${PORT}`);
    });
  });
