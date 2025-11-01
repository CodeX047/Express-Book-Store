require("dotenv/config");
const express = require("express");
const bookRouter = require("./Routes/Books.routes");
const authorRouter = require("./Routes/author.routes");
const { loggerMiddleware } = require("./middlewares/logger");

const app = express();
const port = 8000;

// Middleware (plugin)
app.use(express.json());

app.use(loggerMiddleware);

// Book Array

// Routes
app.use("/books", bookRouter);
app.use("/authors", authorRouter);

app.listen(port, () => {
  console.log(`Server is running on PORT: ${port}`);
});
