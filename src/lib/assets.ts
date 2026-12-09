import fs from "node:fs";
import path from "node:path";
import { FEATURED_PROJECTS } from "@/data/portfolio";

export interface PublicAssetsStatus {
  avatarUrl: string | null;
  hasCvPdf: boolean;
  projectImages: Record<string, string>;
}

const AVATAR_CANDIDATES = [
  "muhammadjon-merzaqulov.jpeg",
  "avatar.webp",
  "avatar.avif",
  "avatar.jpeg",
  "avatar.jpg",
  "avatar.png",
  "avatar.svg",
];

const PROJECT_IMG_EXTS = [".webp", ".avif", ".png", ".jpg", ".jpeg"];

export function getPublicAssets(): PublicAssetsStatus {
  const rootDir = process.cwd();
  const publicDir = path.join(rootDir, "public");
  const imagesDir = path.join(publicDir, "images");
  const projectImagesDir = path.join(imagesDir, "projects");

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

  const projectImages: Record<string, string> = {};
  try {
    if (fs.existsSync(projectImagesDir)) {
      for (const proj of FEATURED_PROJECTS) {
        for (const key of [proj.id, proj.slug]) {
          let matched = false;
          for (const ext of PROJECT_IMG_EXTS) {
            const candidate = path.join(projectImagesDir, `${key}${ext}`);
            if (fs.existsSync(candidate)) {
              projectImages[proj.id] = `/images/projects/${key}${ext}`;
              matched = true;
              break;
            }
          }
          if (matched) break;
        }
      }
    }
  } catch {
    // Ignore project image scan errors
  }

  return {
    avatarUrl,
    hasCvPdf,
    projectImages,
  };
}
