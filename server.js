require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");  
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("✅ Connected to MongoDB");
}).catch((err) => {
  console.error("❌ MongoDB connection error:", err);
});

const app = express();
app.use(express.json());

const logger = require("./Middleware/logger.js");
app.use(logger);


const { swaggerUi, swaggerSpec } = require("./swagger/swagerConfig");
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use("/auth", require("./routes/authroutes"));
app.use("/notes", require("./routes/notesroutes"));
app.use("/blogs", require("./routes/blogroutes"));


app.listen(3000, () => {
  console.log(`Server is running on port`);
});
