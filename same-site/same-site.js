import express from "express";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 4000;

app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Endpoint to set cookies with different SameSite values
app.get("/set-cookies", (req, res) => {
  res.cookie("strictCookie", "strictValue", {
    sameSite: "Strict",
    httpOnly: true,
  });

  res.cookie("laxCookie", "laxValue", {
    sameSite: "Lax",
    httpOnly: true,
  });

  res.cookie("noneCookie", "noneValue", {
    sameSite: "None",
    secure: true, // required for SameSite=None
    httpOnly: true,
  });

  res.send("✅ Cookies have been set!");
});

// Endpoint to view cookies sent by client
app.get("/show-cookies", (req, res) => {
  res.send(`🍪 Received Cookies: ${JSON.stringify(req.cookies)}`);
});

app.listen(PORT, () => {
  console.log(`Main Site running on http://localhost:${PORT}`);
});
