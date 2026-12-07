import { cvPdfB64 } from "@/data/cv-pdf-b64";

export const dynamic = "force-static";

// Zain's original CV PDF, exactly as uploaded.
export function GET() {
  return new Response(Buffer.from(cvPdfB64, "base64"), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": 'inline; filename="Zain-Ul-Aabideen-CV.pdf"' },
  });
}
