import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";
import cors from "cors";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 5000;

app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Route that tries to access main-site cookies
app.get("/fetch-main-cookies", async (req, res) => {
  try {
    const response = await fetch("http://localhost:4000/show-cookies", {
      credentials: "include", // try sending cookies cross-site
    });
    const text = await response.text();
    res.send(`Cross-site request response:<br>${text}`);
  } catch (error) {
    res.send("❌ Failed to fetch main-site cookies");
  }
});

app.listen(PORT, () => {
  console.log(`Other Site running on http://localhost:${PORT}`);
});
