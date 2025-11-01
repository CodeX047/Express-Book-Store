const authorTable = require("../models/author.model");
const booksTable = require("../models/book.model");
const db = require("../db");
const { eq } = require("drizzle-orm");

exports.getAllAuthor = async (req, res) => {
  const authors = await db.select().from(authorTable);
  return res.json(authors);
};

exports.getAuthorById = async (req, res) => {
  const id = req.params.id;

  const [author] = await db
    .select()
    .from(authorTable)
    .where((table) => eq(table.id, id));

  if (!author)
    return res
      .status(404)
      .json({ error: `Author with ID: ${id} does not exists` });

  return res.json(author);
};

exports.createAuthor = async (req, res) => {
  const { firstName, lastName, email } = req.body;

  const [author] = await db
    .insert(authorTable)
    .values({ firstName, lastName, email })
    .returning({ id: authorTable.id });

  return res
    .status(201)
    .json({ message: `Author registerd success`, id: author.id });
};

exports.getAuthorBooks = async (req, res) => {
  const id = req.params.id;

  const book = await db
    .select()
    .from(booksTable)
    .where(eq(booksTable.authorId, id));

  return res.json(book);
};
