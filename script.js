const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Activar cámara
navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
  video.srcObject = stream;
});

// Cada 2 segundos enviar frame al servidor
setInterval(async () => {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  const base64 = canvas.toDataURL("image/jpeg").replace("data:image/jpeg;base64,", "");

  const res = await fetch("/infer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image: base64 })
  });

  const data = await res.json();

  // Dibujar cajas
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  if (data.predictions && data.predictions.length > 0) {
    data.predictions.forEach(p => {
      ctx.strokeStyle = "lime";
      ctx.lineWidth = 3;
      ctx.strokeRect(
        p.x - p.width / 2,
        p.y - p.height / 2,
        p.width,
        p.height
      );

      ctx.fillStyle = "lime";
      ctx.font = "20px Arial";
      ctx.fillText(p.class, p.x - 20, p.y - p.height / 2 - 10);
    });
  }
}, 2000);