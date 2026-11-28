import { useState, type FormEvent } from "react";
import Button from "./Button";
import { sendContactEmail } from "../services/sendContactEmail";
import "../styles/contact.css";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // impede o navegador de recarregar a página

    if (!email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Preencha o e-mail e a mensagem.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      await sendContactEmail({ email, message, website });
      setStatus("success");
      setFeedback("Mensagem enviada! Em breve entraremos em contato. 😉");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Erro ao enviar mensagem.");
    }
  }

  const sending = status === "sending";

  return (
    <section id="contact" className="container">
      <header>
        <p className="desktop-only">Envie sua dúvida</p>
        <h2>Entre em contato</h2>
        <p>
          Entre em contato, estamos dispostos a tirar qualquer dúvida, seja um orçamento, uma dúvida
          sobre algum de nossos pratos ou planos. Estamos à disposição para responder. 😎
        </p>
      </header>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="contact-email" className="sr-only">Seu melhor e-mail</label>
        <input
          id="contact-email"
          type="email"
          name="email"
          placeholder="Seu melhor Email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={sending}
        />

        <label htmlFor="contact-message" className="sr-only">Motivo do contato</label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Motivo do contato. Ex: Gostei muito do plano Premium, poderia me enviar um orçamento?"
          required
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={sending}
        />

        {/* Campo invisível para pessoas: só robôs de spam preenchem */}
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Não preencha este campo</label>
          <input
            id="contact-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <Button text={sending ? "Enviando..." : "Enviar"} type="submit" disabled={sending} />

        <p className={`feedback ${status}`} role="status" aria-live="polite">
          {feedback}
        </p>
      </form>
    </section>
  );
}
