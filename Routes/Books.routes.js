const express = require("express");
const {
  getAllBook,
  getBookById,
  createBook,
  deleteBookById,
} = require("../controllers/book.controller");

const router = express.Router();

router.get("/", getAllBook);

router.get("/:id", getBookById);

router.post("/", createBook);

router.delete("/:id", deleteBookById);

module.exports = router;
