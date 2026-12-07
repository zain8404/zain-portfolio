import { photoJpegB64 } from "@/data/photo-b64";

export const dynamic = "force-static";

// Real JPEG of Zain's photo (served as a normal image file for Google Images and structured data).
export function GET() {
  return new Response(Buffer.from(photoJpegB64, "base64"), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
