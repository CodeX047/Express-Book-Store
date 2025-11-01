const express = require("express");
const {
  getAllAuthor,
  getAuthorById,
  createAuthor,
  getAuthorBooks,
} = require("../controllers/author.controller");

const router = express.Router();

router.get("/", getAllAuthor);

router.get("/:id", getAuthorById);

router.post("/", createAuthor);

router.get("/:id/books", getAuthorBooks);

module.exports = router;
