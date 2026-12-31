const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({ name: "ZXGPT", status: "online" });
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Pesan kosong." });
    }

    const result = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: message }]
          }]
        })
      }
    );

    const data = await result.json();

    if (!result.ok) {
      console.error(data);
      return res.status(502).json({
        error: "Mesin AI gagal memberikan jawaban."
      });
    }

    const reply = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("");

    res.json({
      reply: reply || "AI belum memberikan jawaban."
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server ZXGPT bermasalah." });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("ZXGPT AI Backend aktif!");
});
