"use client";

import { useState } from "react";
import { site } from "@/data/site";

/** Sends its fields to Formspree without leaving the page. */
export default function FormspreeForm({ buttonLabel, children, ...props }) {
  const [status, setStatus] = useState("idle"); // idle, sending, sent or failed

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className="form" method="post" action={site.formEndpoint} onSubmit={onSubmit} {...props}>
      {children}
      <button type="submit" className="form-button" disabled={status === "sending"}>
        {buttonLabel}
      </button>
      {status === "sent" && (
        <p className="form-message form-message-success" role="status">
          Your submission was successful.
        </p>
      )}
      {status === "failed" && (
        <p className="form-message form-message-error" role="alert">
          Your submission failed because of an error.
        </p>
      )}
    </form>
  );
}
