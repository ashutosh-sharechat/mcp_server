import express from "express";
import fs from "fs";
import path from "path";

const app = express();
const PORT = 4000;

app.get("/getDoc", (req, res) => {
  const { topic } = req.query;
  if (!topic) return res.status(400).json({ error: "topic required" });

  const docPath = path.join(process.cwd(), "docs", `${topic}.mdc`);
  if (fs.existsSync(docPath)) {
    const content = fs.readFileSync(docPath, "utf8");
    res.json({ topic, content });
  } else {
    res.status(404).json({ error: `No doc found for topic ${topic}` });
  }
});

app.get("/listDocs", (req, res) => {
  const docsDir = path.join(process.cwd(), "docs");
  const topics = fs
    .readdirSync(docsDir)
    .filter(f => f.endsWith(".mdc"))
    .map(f => f.replace(".mdc", ""));
  res.json({ topics });
});

app.listen(PORT, () => {
  console.log(`📘 Docs API running on http://localhost:${PORT}`);
});
