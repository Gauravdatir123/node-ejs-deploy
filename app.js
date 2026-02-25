const express = require("express");
const path = require("path");

const app = express();

// 1️⃣ Set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// 2️⃣ Middleware (for future forms & data)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 3️⃣ Home route
app.get("/", (req, res) => {
  res.render("home", {
    title: "Node + EJS App",
    name: "Gaurav"
  });
});

// 4️⃣ Server start (IMPORTANT for deployment)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});