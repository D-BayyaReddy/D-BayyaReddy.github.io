"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/profile";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const { sendForm } = await import("@emailjs/browser");
      await sendForm("service_o40gvmx", "template_i7k00wh", form, { publicKey: "XQxW2NBL5iYRHYSvU" });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} aria-labelledby="form-heading">
      <h2 id="form-heading">Send a message</h2>
      <label>Your name<input name="from_name" autoComplete="name" required maxLength={120} /></label>
      <label>Your email<input name="from_email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Message<textarea name="message" required maxLength={3000} /></label>
      <button className="button button-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"} <ArrowUpRight size={16} aria-hidden="true" /></button>
      <div className="contact-result" role="status">
        {status === "sent" && "Message sent."}
        {status === "failed" && <>The message could not be sent. Try again or <a href={`mailto:${profile.email}`}>email me directly</a>.</>}
      </div>
    </form>
  );
}
