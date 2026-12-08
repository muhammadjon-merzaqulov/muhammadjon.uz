import fs from "node:fs";
import path from "node:path";

export interface PublicAssetsStatus {
  avatarUrl: string | null;
  hasCvPdf: boolean;
}

const AVATAR_CANDIDATES = [
  "avatar.webp",
  "avatar.avif",
  "avatar.png",
  "avatar.jpg",
  "avatar.jpeg",
  "avatar.svg",
];

export function getPublicAssets(): PublicAssetsStatus {
  const rootDir = process.cwd();
  const publicDir = path.join(rootDir, "public");
  const imagesDir = path.join(publicDir, "images");

  // Auto-sync MuhammadjonMerzaqulovCV.pdf into public/cv.pdf if dropped into workspace root
  const rootCvPath = path.join(rootDir, "MuhammadjonMerzaqulovCV.pdf");
  const publicCvPath = path.join(publicDir, "cv.pdf");

  try {
    if (fs.existsSync(rootCvPath) && !fs.existsSync(publicCvPath)) {
      fs.mkdirSync(publicDir, { recursive: true });
      fs.copyFileSync(rootCvPath, publicCvPath);
    }
  } catch {
    // Ignore read-only serverless filesystem during runtime
  }

  let avatarUrl: string | null = null;
  try {
    for (const filename of AVATAR_CANDIDATES) {
      const candidatePath = path.join(imagesDir, filename);
      if (fs.existsSync(candidatePath)) {
        avatarUrl = `/images/${filename}`;
        break;
      }
    }
  } catch {
    avatarUrl = null;
  }

  let hasCvPdf = false;
  try {
    hasCvPdf = fs.existsSync(publicCvPath);
  } catch {
    hasCvPdf = false;
  }

  return {
    avatarUrl,
    hasCvPdf,
  };
}
