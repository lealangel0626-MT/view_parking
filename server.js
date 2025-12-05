const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.static("public"));

// Roboflow Model
const MODEL_URL =
  "https://serverless.roboflow.com/cars-zrzlw/2?api_key=gF7gaNFKNzsHjAqA6QPj";

app.post("/infer", async (req, res) => {
  const { image } = req.body;

  if (!image) {
    console.log(" No llegó imagen en req.body");
    return res.status(400).json({ error: "No image received" });
  }

  try {
    const response = await axios({
      method: "POST",
      url: MODEL_URL,
      data: image,
      headers: { "Content-Type": "application/x-www-form-urlencoded" }
    });

    return res.json(response.data);
  } catch (err) {
    console.error(" Error en /infer:", err.response?.data || err.message);
    return res.json({ predictions: [] });
  }
});

app.listen(3000, () =>
  console.log(" Servidor funcionando en http://localhost:3000")
);
