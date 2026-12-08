import { photoSmWebpB64 } from "@/data/photo-sm-b64";

export const dynamic = "force-static";

export function GET() {
  return new Response(Buffer.from(photoSmWebpB64, "base64"), {
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
