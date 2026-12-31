const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    name: "ZXGPT",
    status: "online",
    engine: "OpenRouter"
  });
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Pesan kosong."
      });
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return res.status(500).json({
        error: "API Key belum dipasang."
      });
    }

    const result = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "X-Title": "ZXGPT V1"
        },
        body: JSON.stringify({
          model: "openrouter/free",
          messages: [
            {
              role: "system",
              content: "Kamu adalah ZXGPT, asisten AI yang cerdas, ramah, informatif, dan membantu. Jawab menggunakan bahasa yang dipakai pengguna."
            },
            {
              role: "user",
              content: message
            }
          ]
        })
      }
    );

    const data = await result.json();

    if (!result.ok) {
      console.error("OpenRouter error:", data);
      return res.status(502).json({
        error: "Mesin AI gagal memberikan jawaban."
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    res.json({
      reply: reply || "AI belum memberikan jawaban."
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Server ZXGPT bermasalah."
    });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("ZXGPT AI Backend aktif!");
});
