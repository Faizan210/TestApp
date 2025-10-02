const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Pura API!");
});

app.listen(3000, () => console.log("Running at http://localhost:3000"));
