const express = require("express");
const app = express();

const myFirstMiddleware = (req, res, next) => {
  console.log("This is a middleware");

  next();
};

app.use(myFirstMiddleware);

app.get("/", (req, res) => {
  res.send("Home page");
});

app.get("/about", (req, res) => {
  res.send("About page");
});

// const port = 3001;
app.listen(3001, () => console.log("Server is Listening to port 3001"));
