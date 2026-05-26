const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("API fungerer!");
});

app.listen(3000, () => {
  console.log("Server kjører på port 3000");
});