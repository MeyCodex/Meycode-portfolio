import { useState } from "react";
import { RiFileCopyLine } from "react-icons/ri";
import Section from "@components/Sections";

function Contact() {
  const [copyText, setCopyText] = useState("Copiar correo");
  const userEmail = "elisolgoncar@gmail.com";

  const handleCopyEmail = () => {
    const textArea = document.createElement("textarea");
    textArea.value = userEmail;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);

    setCopyText("¡Copiado!");
    setTimeout(() => {
      setCopyText("Copiar correo");
    }, 2000);
  };

  return (
    <Section id="contact">
      <h2 className="text-3xl text-foreground font-bold mb-4">Contacto</h2>

      <div className="flex items-center justify-center gap-4 bg-card max-w-md mx-auto p-4 rounded-lg">
        <p className="text-accent font-mono">{userEmail}</p>
        <button
          onClick={handleCopyEmail}
          className="flex items-center gap-2 text-muted hover:text-accent transition-colors"
          title={copyText}
        >
          <RiFileCopyLine />
          <span className="text-sm hidden sm:block">{copyText}</span>
        </button>
      </div>
    </Section>
  );
}

export default Contact;
