import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";

const app = express();
app.use(cors());
app.use(express.json());

const urlDatabase = {}; // { shortId: longUrl }

// API to shorten URL
app.post("/shorten", (req, res) => {
  const { longUrl } = req.body;
  const shortId = nanoid(6); // generate random 6-char id
  urlDatabase[shortId] = longUrl;
  res.json({ shortUrl: `http://localhost:5000/${shortId}` });
});

// Redirect short URL → original URL
app.get("/:shortId", (req, res) => {
  const { shortId } = req.params;
  const longUrl = urlDatabase[shortId];
  if (longUrl) {
    res.redirect(longUrl);
  } else {
    res.status(404).send("URL not found");
  }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));


