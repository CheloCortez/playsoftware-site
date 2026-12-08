/**
 * Normaliza um telefone para o formato aceito pelo wa.me: só dígitos.
 * Aceita qualquer formatação de entrada (espaços, parênteses, `+`, `-`).
 */
export function normalizeWhatsappPhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

/**
 * Monta o link direto do WhatsApp (sem mensagem pré-preenchida).
 */
export function buildWhatsappLink(phone: string): string {
  return `https://wa.me/${normalizeWhatsappPhone(phone)}`;
}

/**
 * Monta o link do WhatsApp com `text` já preenchido. Texto vazio (ou só espaços)
 * cai no link direto, sem `?text=`.
 */
export function buildWhatsappUrl(phone: string, text: string): string {
  const link = buildWhatsappLink(phone);
  if (text.trim() === "") return link;
  return `${link}?text=${encodeURIComponent(text)}`;
}
