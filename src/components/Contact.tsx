import { useState } from "react";
import ConnectInvite from "./ConnectInvite";
import { CONTACT } from "../data/portfolio";

/** Contact section. The WhatsApp number is never printed: invite -> scanner. */
export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };


  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <span className="mono sec-index reveal">08 — CONTACT</span>
      <h2 className="contact-title reveal" id="contact-title">
        Let's connect.<br /><em>Reach out.</em>
      </h2>
      <p className="contact-note reveal">
        Got an interesting idea, project or opportunity? Reach out. The fastest
        way in is WhatsApp or email.
      </p>

      <div className="connect-grid reveal">
        <div className="connect-qr">
          <ConnectInvite />
        </div>

        <div className="connect-info">
          <span className="mono sec-index">DIRECT LINE — WHATSAPP</span>
          <p className="wa-warning mono" role="note">
            <span aria-hidden="true">⚠</span> WHATSAPP ONLY — CALLS AND SMS ARE NOT AVAILABLE.
          </p>
          <div className="connect-actions">
            <a
              className="btn btn-solid wa-btn"
              href={CONTACT.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <button className="btn btn-line" type="button" onClick={copyEmail}>
              {copied ? "Email copied!" : "Copy my email"}
            </button>
          </div>
          <div className="connect-actions connect-secondary">
            <a className="btn btn-line" href="#services">Let's work together ↗</a>
          </div>
          <a className="contact-mail" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <ul className="contact-links">
            <li><a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
            <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
