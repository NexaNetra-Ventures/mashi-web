"use client";

import { useId, useState } from "react";
import { css, SR_ONLY } from "@/lib/css";

type Props = { formStyle: string; inputStyle: string; buttonStyle: string; button: string; id?: string; thanks?: string; thanksStyle?: string };

export function EmailForm({ formStyle, inputStyle, buttonStyle, button, id, thanks = "Thanks! You’re on the list.", thanksStyle = "" }: Props) {
  const auto = useId();
  const fieldId = id ?? auto;
  const [done, setDone] = useState(false);
  // TODO: connect to a real backend (route handler or email service).
  if (done) return <p style={css(`margin: 0; font-size: 15px; font-weight: 700; ${thanksStyle}`)}>{thanks}</p>;
  return (
    <form
      id={id === "email-hero" ? "waitlist" : undefined}
      style={css(formStyle)}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label htmlFor={fieldId} style={css(SR_ONLY)}>Email address</label>
      <input id={fieldId} type="email" required placeholder="Your email address" style={css(inputStyle)} />
      <button type="submit" style={css(buttonStyle)}>{button}</button>
    </form>
  );
}
