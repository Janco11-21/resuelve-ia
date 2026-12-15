import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Mostrar la página principal
app.use(express.static("public"));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
}));

// Comprobar que el servidor funciona
app.get("/health", (req, res) => {
  res.json({
    ok: true,
    service: "RESUELVE IA"
  });
});

// Conectar con la inteligencia artificial
app.post("/chat", async (req, res) => {
  try {
    const { message, imageBase64, imageMimeType } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Falta configurar GEMINI_API_KEY"
      });
    }

    const parts = [];

    if (message) {
      parts.push({ text: message });
    }

    if (imageBase64) {
      parts.push({
        inline_data: {
          mime_type: imageMimeType || "image/jpeg",
          data: imageBase64
        }
      });
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + apiKey,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [{ parts }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Error de Gemini"
      });
    }

    const answer =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No he podido generar una respuesta.";

    res.json({ answer });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Error interno del servidor"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("RESUELVE IA funcionando en el puerto " + PORT);
});