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
app.set("trust proxy", 1);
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
  console.log("RECIBIDO MENSAJE DEL CHAT");
  try {
    const { message, history = [], imageBase64, imageMimeType, pdfBase64, pdfMimeType } = req.body;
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
if (pdfBase64) {
  parts.push({
    inline_data: {
      mime_type: pdfMimeType || "application/pdf",
      data: pdfBase64
    }
    });
}

const contents = [
  ...history.map(m => ({
    role: m.role === "bot" ? "model" : "user",
    parts: [{ text: m.text }]
  })),
  { role: "user", parts }
];
    
let data;
let apiStatus=500;
let lastError="Error de Gemini";

const models=["gemini-3.8-flash","gemini-3.5-flash-lite","gemini-3.5-flash"];

for(const model of models){
  const response=await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent?key="+apiKey,
    {
      method:"POST",
      headers:{"Content-Type":"application/json"},
body:JSON.stringify({
  contents:[{parts}],
  generationConfig:{
    thinkingConfig:{
      thinkingLevel:model==="gemini-3.8-flash"?"LOW":"MINIMAL"
    }
  }
})
    }
  );

  data=await response.json();
  apiStatus=response.status;

  if(response.ok)break;

  lastError=data.error?.message||"Error de Gemini";

  if(![429,500,502,503,504].includes(response.status))break;
}

if(!data||apiStatus>=400){
  return res.status(apiStatus).json({
    error:lastError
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
