import { ArrowUpRight, Download } from "lucide-react";
import { contact, contactLinks } from "./contact";
import { contactCopy, type Locale } from "./i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const text = contactCopy[locale];
  return (
    <footer className="site-footer" id="connect" tabIndex={-1}>
      <div className="shell" id="contact">
        <h2>{text.title}</h2>
        <p>{text.invite}</p>
        <div className="footer-actions">
          <a className="footer-address" href={`mailto:${contact.email}`}>
            {contact.email} <ArrowUpRight aria-hidden size={22} />
          </a>
          <a className="footer-download" href={contact.cv(locale)} download type="application/pdf">
            {text.download} <Download aria-hidden size={18} />
          </a>
        </div>
        <div className="footer-base">
          <div className="footer-signature">
            <a className="wordmark" href="#top" aria-label={text.home}>
              <span>&lt;</span>JMF<span>/&gt;</span>
            </a>
            <small>© {new Date().getFullYear()} Jose Manuel Fernández</small>
          </div>
          <div className="footer-links">
            {contactLinks(text.email).map(({ label, href, icon: Icon }) => (
              <a key={href} href={href} aria-label={label} title={label}
                target={href.startsWith("https:") ? "_blank" : undefined} rel="noreferrer">
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
