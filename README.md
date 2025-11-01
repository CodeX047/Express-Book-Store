# 📚 Express Book Store API

A fully functional **Node.js + Express.js** backend application integrated with **PostgreSQL** using **Drizzle ORM**, and containerized using **Docker**.  
This project demonstrates how to build scalable REST APIs with structured architecture, ORM-based schema management, and real-world database relationships.

## 🚀 Features

- 🧩 **RESTful API** for managing Books and Authors
- 🗄️ **PostgreSQL Database** with Docker setup
- ⚙️ **Drizzle ORM** for schema and migrations
- 📜 **Request Logger Middleware** (writes all API calls to `log.txt`)
- 🔍 **Book Search Functionality** by title
- 🧱 **Relational Models** (Books ↔ Authors)
- 🧪 Tested endpoints using **Postman**

## 🧰 Tech Stack

| Category          | Technology             |
| ----------------- | ---------------------- |
| Backend Framework | Node.js, Express.js    |
| Database          | PostgreSQL             |
| ORM               | Drizzle ORM            |
| Containerization  | Docker, Docker Compose |
| Environment       | dotenv                 |
| Testing           | Postman                |

## 🗂️ Project Structure

```
Express-Book-Store/
├── Routes/
│   ├── Books.routes.js
│   └── author.routes.js
├── controllers/
│   ├── book.controller.js
│   └── author.controller.js
├── models/
│   ├── index.js
│   ├── book.model.js
│   └── author.model.js
├── middlewares/
│   └── logger.js
├── db/
│   └── index.js
├── drizzle.config.js
├── docker-compose.yml
├── .env
├── index.js
└── README.md
```

## ⚙️ Setup Instructions

1. **Clone the repository**

```bash
git clone https://github.com/CodeX047/express-book-store.git
cd express-book-store
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

```bash
# Create .env file and add:
DATABASE_URL=postgres://postgres:admin@localhost:5432/book-store
PORT=8000
```

4. **Start PostgreSQL using Docker**

```bash
docker-compose up -d
```

5. **Run migrations**

```bash
npx drizzle-kit migrate
```

6. **Start the server**

```bash
npm start
```

The API will be available at: http://localhost:8000

## 🔥 API Endpoints

### 📘 Books

| Method | Endpoint   | Description         |
| ------ | ---------- | ------------------- |
| GET    | /books     | Fetch all books     |
| GET    | /books/:id | Fetch specific book |
| POST   | /books     | Create a new book   |
| DELETE | /books/:id | Delete a book       |

### ✍️ Authors

| Method | Endpoint           | Description             |
| ------ | ------------------ | ----------------------- |
| GET    | /authors           | Fetch all authors       |
| GET    | /authors/:id       | Fetch specific author   |
| POST   | /authors           | Create a new author     |
| GET    | /authors/:id/books | Get all books by author |

## 👨‍💻 Author

**Vishal Patil**  
B.Tech CSE Student | Web Developer | Learning Backend Development

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue)](https://linkedin.com/in/vishalpatil047)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-black)](https://github.com/CodeX047)

⭐ If you found this project helpful, don't forget to star the repo!
