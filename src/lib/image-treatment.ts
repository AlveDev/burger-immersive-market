// Tratamento de imagem client-side: remove fundo claro/sólido por amostragem
// de cantos + suavização de borda. Resultado: PNG com fundo transparente
// pronto para receber halo radial e drop-shadow como os mocks.

export async function treatProductImage(file: File): Promise<string> {
  const dataUrl = await fileToDataUrl(file);
  const img = await loadImage(dataUrl);

  // Cap em 1024px para performance + qualidade boa
  const maxSide = 1024;
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return dataUrl;
  ctx.drawImage(img, 0, 0, w, h);

  const id = ctx.getImageData(0, 0, w, h);
  const data = id.data;

  // Amostra dos 4 cantos para detectar a cor de fundo
  const sample = (x: number, y: number) => {
    const i = (y * w + x) * 4;
    return [data[i], data[i + 1], data[i + 2]] as [number, number, number];
  };
  const corners = [sample(2, 2), sample(w - 3, 2), sample(2, h - 3), sample(w - 3, h - 3)];
  const bg: [number, number, number] = [
    Math.round(corners.reduce((a, c) => a + c[0], 0) / 4),
    Math.round(corners.reduce((a, c) => a + c[1], 0) / 4),
    Math.round(corners.reduce((a, c) => a + c[2], 0) / 4),
  ];

  // Só remove se o fundo for claro/uniforme (evita destruir foto com cenário escuro)
  const luma = 0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2];
  const cornerVar =
    Math.max(...corners.map((c) => Math.hypot(c[0] - bg[0], c[1] - bg[1], c[2] - bg[2])));
  const shouldRemove = luma > 200 && cornerVar < 28;

  if (shouldRemove) {
    const thresholdNear = 22; // totalmente transparente
    const thresholdFar = 60;  // borda suave
    for (let i = 0; i < data.length; i += 4) {
      const d = Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2]);
      if (d < thresholdNear) {
        data[i + 3] = 0;
      } else if (d < thresholdFar) {
        data[i + 3] = Math.round(((d - thresholdNear) / (thresholdFar - thresholdNear)) * 255);
      }
    }
    ctx.putImageData(id, 0, 0);
  }

  // Pequeno boost de saturação/contraste para parecer mais "appetitoso"
  ctx.globalCompositeOperation = "soft-light";
  ctx.fillStyle = "rgba(255, 170, 80, 0.10)";
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";

  return canvas.toDataURL("image/png", 0.92);
}

// Gera cor de destaque (accent) dominante a partir da imagem tratada
export async function pickAccent(dataUrl: string): Promise<string> {
  const img = await loadImage(dataUrl);
  const c = document.createElement("canvas");
  c.width = 32; c.height = 32;
  const ctx = c.getContext("2d");
  if (!ctx) return "#ff7a3a";
  ctx.drawImage(img, 0, 0, 32, 32);
  const d = ctx.getImageData(0, 0, 32, 32).data;
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 80) continue;
    // Ignora pixels acinzentados
    const max = Math.max(d[i], d[i + 1], d[i + 2]);
    const min = Math.min(d[i], d[i + 1], d[i + 2]);
    if (max - min < 30) continue;
    r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
  }
  if (n === 0) return "#ff7a3a";
  return "#" + [r, g, b].map((v) => Math.round(v / n).toString(16).padStart(2, "0")).join("");
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(String(fr.result));
    fr.onerror = rej;
    fr.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}
