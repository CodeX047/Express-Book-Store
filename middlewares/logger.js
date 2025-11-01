const fs = require("node:fs");

exports.loggerMiddleware = (req, res, next) => {
  const date = new Date();
  const log = `\n${date.toLocaleString()}: ${req.method} ${req.path}\n`;
  fs.appendFileSync("log.txt", log, "utf-8");
  next();
};
