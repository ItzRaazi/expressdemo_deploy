const express = require("express");
const data = require("../MOCK_DATA.json");
const portno = 8000;

const app = express();
app.use(express.json());

app.get("/api/users", (req, res) => {
  return res.json(data);
});
app.get("/users", (req, res) => {
  const response = `<ul> ${data
    .map((user) => `<li> ${user.email} </li>`)
    .join(" ")} </ul>`;
  res.send(response);
});

app.get("/api/users/:id", (req, res) => {
  const userid = Number(req.params.id);
  const user = data.find((user) => user.id === userid);
  return res.json(user);
});
app.post("/api/adduser", (req, res) => {
  console.log(req.body);
  return res.json({
    msg: req.body.user + " added sucessfully",
  });
});

// app.get("*", (req, res) => {
//   return res.status(404).json({
//     Message: "page not found",
//   });
// });

app.get("/api/about", (req, res) => {
  let params = req.query;
  let tecstack = [
    "C++",
    "Java",
    "Python",
    "JavaScript",
    "NodeJS",
    "ExpressJS",
    "ReactJS",
  ];
  console.log(params);
  console.log("User name is: " + params.name);
  console.log("User bio is: " + params.bio);
  return res.json({
    username: params.name,
    bio: params.bio,
    expert: tecstack,
  });
});

app.get("/api/login", (req, res) => {
  let params = req.query;
  console.log(params);
  let user = params.user;
  let password = params.password;
  if (user === "admin" && password === "123") {
    return res.json({
      msg: "Login successful",
    });
  } else {
    return res.json({
      msg: "Login failed",
    });
  }
});

app.listen(portno, () => {
  console.log(`Server is running in posr no =${portno}`);
});
