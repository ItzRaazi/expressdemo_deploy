const express = require("express");
const portno = 8000;

var app = express();

app.get("/", (req, res) => {
  res.write("Welcome ...");
  res.end();
});

app.get("/home", (req, res) => {
  res.send("Hello from home page!!");
});

app.listen(portno, () => {
  console.log(`Server is running in posr no =${portno}`);
});
