// Dados que o formulário de contato envia para a Netlify Function
export interface ContactData {
  email: string;
  message: string;
  website?: string; // campo "isca" (honeypot) contra robôs; pessoas deixam vazio
}

// Chama a function /api/send-email (redirecionada para /.netlify/functions/send-email no netlify.toml)
export async function sendContactEmail(data: ContactData): Promise<void> {
  const response = await fetch("/api/send-email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error ?? "Erro ao enviar mensagem.");
  }
}
