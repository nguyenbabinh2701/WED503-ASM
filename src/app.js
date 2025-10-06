import express from "express";
import mongoose from "mongoose";
import productRouter from "./routers/product.js";
import postRouter from "./routers/post.js";

mongoose.connect("mongodb://localhost:27017/nodejs")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Could not connect to MongoDB:", err));

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("chao moi nguoi");
});

// Routers
app.use("/api/products", productRouter);
app.use("/api/posts", postRouter);

app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
