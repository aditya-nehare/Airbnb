import ejs from "ejs";
import ejsMate from "ejs-mate";
import express from "express";
import path from "path";

import listings from "./utils/data.js";

const app = express();
const port = 8080;

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Home");
});

app.get("/listings", (req, res) => {
  res.render("listings/index", { listings });
});

app.listen(port, () => {
  console.log(`app listening at http://localhost:${port}`);
});
