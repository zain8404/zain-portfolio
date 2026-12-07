"use client";
import { useState } from "react";
import { site } from "@/data/site";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data._honey) return; // spam bot
    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `New project enquiry from ${data.name}`, _template: "table" }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return <div className={styles.done}>Thanks! Your message is on its way. I&apos;ll reply within 24 hours.</div>;
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label>Budget
        <select name="budget" defaultValue="">
          <option value="" disabled>Choose a range</option>
          <option>Under $500</option>
          <option>$500 – $1,500</option>
          <option>$1,500 – $5,000</option>
          <option>$5,000+</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label>Project details<textarea name="message" rows={5} required placeholder="What do you want to build?" /></label>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className={styles.honey} aria-hidden="true" />
      <button className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p className={styles.err}>Something went wrong. Please email me directly at {site.email}.</p>
      )}
      <p className={styles.note}>Your details are only used to reply to you. <a href="/privacy">Privacy note</a></p>
    </form>
  );
}
