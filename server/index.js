const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 8000;

const randomDelay = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

app.use(cors());

const DATA = [
  { title: "Apple" },
  { title: "Banana" },
  { title: "Orange" },
  { title: "Mango" },
  { title: "Grapes" },
  { title: "Pineapple" },
];

app.get("/api/search", (req, res) => {
  const query = (req.query.q || "").toLowerCase();

  const results = DATA.filter((item) =>
    item.title.toLowerCase().includes(query),
  );

  setTimeout(
    () => {
      return res.json(results);
    },
    randomDelay(500, 1500),
  );
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
