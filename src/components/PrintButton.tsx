"use client";
import { useState } from "react";

export default function PrintButton() {
  const [busy, setBusy] = useState(false);
  async function download() {
    setBusy(true);
    try {
      const b64 = (await (await fetch("/cv-pdf.b64.txt")).text()).trim();
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "Zain-Ul-Aabideen-CV.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch {
      window.print();
    } finally {
      setBusy(false);
    }
  }
  return <button className="btn btn-primary" onClick={download} disabled={busy}>{busy ? "Preparing…" : "Download PDF"}</button>;
}
