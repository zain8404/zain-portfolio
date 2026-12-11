import { fixlane_dashboard } from "@/data/fixlane-shots-b64";

export const dynamic = "force-static";

export function GET() {
  return new Response(Buffer.from(fixlane_dashboard, "base64"), {
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
