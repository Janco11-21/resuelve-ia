import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json({ limit: "15mb" }));

// Servir correctamente la página principal
const publicPath = path.join(__dirname, "public");

app.use(express.static(publicPath));

app.get("/", (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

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

// Conectar con Gemini
app.post("/chat", async (req, res) => {
  try {
    const { message, imageBase64, imageMimeType, pdfBase64, pdfMimeType } = req.body;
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
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + apiKey,
      {
        if (pdfBase64) {
  parts.push({
    inline_data: {
      mime_type: pdfMimeType || "application/pdf",
      data: pdfBase64
    }
  });
}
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
