import type { ImageLoaderProps } from "next/image";

const CLOUDINARY_BASE_URL = "https://res.cloudinary.com";
const DEFAULT_CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "demo";

export type CloudinaryTransformationOptions = {
  width: number;
  quality?: number;
  crop?: "fill" | "fit" | "scale";
  gravity?: "auto" | "center" | "face";
};

export function isCloudinaryUrl(src: string): boolean {
  return src.startsWith(`${CLOUDINARY_BASE_URL}/`);
}

function stripCloudinaryBaseUrl(src: string): string {
  if (src.startsWith(`${CLOUDINARY_BASE_URL}/`)) {
    return src.replace(`${CLOUDINARY_BASE_URL}/`, "");
  }

  return src.replace(/^\//, "");
}

export function buildCloudinaryUrl(
  src: string,
  { width, quality, crop = "fill", gravity = "auto" }: CloudinaryTransformationOptions
): string {
  const normalizedPath = stripCloudinaryBaseUrl(src);

  const transformation = [
    `f_auto`,
    `q_${quality ?? "auto"}`,
    `w_${width}`,
    `c_${crop}`,
    `g_${gravity}`,
  ].join(",");

  const uploadMarker = "/image/upload/";
  const uploadIndex = normalizedPath.indexOf(uploadMarker);

  if (uploadIndex !== -1) {
    const cloudName = normalizedPath.slice(0, uploadIndex);
    const remainder = normalizedPath.slice(uploadIndex + uploadMarker.length);
    return `${CLOUDINARY_BASE_URL}/${cloudName}/image/upload/${transformation}/${remainder}`;
  }

  return `${CLOUDINARY_BASE_URL}/${DEFAULT_CLOUDINARY_CLOUD_NAME}/image/upload/${transformation}/${normalizedPath}`;
}

export function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  return buildCloudinaryUrl(src, {
    width,
    quality,
  });
}
