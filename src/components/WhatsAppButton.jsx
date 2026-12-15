import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  const numero = "25762573421";
  const message = "Bonjour InfoServices, j'ai besoin d'aide.";
  const lien = `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;

  return (
    <div className="whatsapp-wrap">
      <a
        href={lien}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-bulle"
      >
        Besoin d&apos;aide ? Discutez
        <br />
        avec nous
      </a>

      <a
        href={lien}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Discuter sur WhatsApp"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="whatsapp-logo"
        />
      </a>
    </div>
  );
}