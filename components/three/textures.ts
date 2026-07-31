import * as THREE from "three";

export function createCourtLinesTexture() {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size * 2; // court is longer than wide (20m x 10m)
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(244,241,234,0.92)";
  ctx.lineWidth = 6;

  const pad = 24;
  // outer boundary
  ctx.strokeRect(pad, pad, canvas.width - pad * 2, canvas.height - pad * 2);
  // center service line (horizontal, mid court)
  ctx.beginPath();
  ctx.moveTo(pad, canvas.height / 2);
  ctx.lineTo(canvas.width - pad, canvas.height / 2);
  ctx.stroke();
  // service lines (~1/4 and 3/4 depth, from net)
  const serviceOffset = canvas.height * 0.18;
  ctx.beginPath();
  ctx.moveTo(pad, canvas.height / 2 - serviceOffset);
  ctx.lineTo(canvas.width - pad, canvas.height / 2 - serviceOffset);
  ctx.moveTo(pad, canvas.height / 2 + serviceOffset);
  ctx.lineTo(canvas.width - pad, canvas.height / 2 + serviceOffset);
  ctx.stroke();
  // center vertical split within service boxes
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, canvas.height / 2 - serviceOffset);
  ctx.lineTo(canvas.width / 2, canvas.height / 2 + serviceOffset);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createNetTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size / 2;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "rgba(244,241,234,0.55)";
  ctx.lineWidth = 1.4;

  const step = 14;
  for (let x = 0; x <= canvas.width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
  // top band
  ctx.fillStyle = "rgba(244,241,234,0.85)";
  ctx.fillRect(0, 0, canvas.width, 10);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
