const dbname = "newspapers";
const { MongoClient } = require("mongodb");
const express = require("express");
const operations = require("./operations");
const mongoose = require('mongoose');
const article = require('./models/article');
const app = express();


// app.get("/", (req, res) => res.send("Hello from CJS!"));

// const PORT = 3000;

// async function main() {
//   try {
//     await client.connect();
//     console.log("Connected correctly to server");
//     const db = client.db(dbname);

//     // DEMO: Insert → Find → Update → Find
//     await operations.insertDocument(
//       db,
//       { title: "Exploring the Hidden Gems of Paris", author: "Jane Doe" },
//       "articles"
//     );

//     let docs = await operations.findDocuments(db, "articles");
//     console.log("Found Documents:\n", docs);

//     await operations.updateDocument(
//       db,
//       { title: "Exploring the Hidden Gems of Paris" },
//       { $set: { content: "Paris is known for its ..." } },
//       "articles"
//     );

//     docs = await operations.findDocuments(db, "articles");
//     console.log("Found Updated Documents:\n", docs);

//     // Chạy Express server sau khi DB đã kết nối
//     app.listen(PORT, () =>
//       console.log(`Server http://localhost:${PORT}`)
//     );
//   } catch (err) {
//     console.error(err);
//   }
// }

// // Đóng client khi Ctrl+C
// process.on("SIGINT", async () => {
//   await client.close();
//   console.log("\nMongo client closed. Bye!");
//   process.exit(0);
// });

// main();

mongoose.set('strictQuery', true);

const url = 'mongodb://localhost:27017/newspapers';
const connect = mongoose.connect(url);

const newArticle = new article({
  // Intentionally missing the 'title' field to trigger validation error
  title: 'Short News',
  text: 'Paris is known for its iconic landmarks like the Eiffel Tower and Louvre...', // Article text
  comments: [{ body: 'Great article!' }], // Comment is valid
  tags: ['News'] // Empty array will trigger validation error for tags
});

newArticle.save()
  .then(doc => {
    console.log('Article saved:', doc);
  })
  .catch(err => {
    console.error('An error occurred:', err);
    connect.connection.close();
  });

