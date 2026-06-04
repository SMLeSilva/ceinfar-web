"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail(formData: FormData) {
  const nome = formData.get("name") as string;
  const email = formData.get("email") as string;
  const assunto = formData.get("subject") as string;
  const mensagem = formData.get("message") as string;

  if (!nome || !email || !assunto || !mensagem) {
    return { success: false, error: "Preencha todos os campos." };
  }

  try {
    await resend.emails.send({
      from: "Site Ceinfar <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL || "dreambigblz5@gmail.com",
      replyTo: email,
      subject: `[Contato Site] ${assunto} - De: ${nome}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8f9fa; border-radius: 12px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #0A2540, #1a3a5c); padding: 32px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 22px;">📩 Novo Contato: ${assunto}</h1>
            <p style="color: #00D2D3; margin: 8px 0 0; font-size: 14px;">Recebida pelo portal Ceinfar</p>
          </div>
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef; color: #6c757d; font-size: 13px; width: 120px; vertical-align: top;">Nome</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef; color: #1A1F36; font-weight: 600;">${nome}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef; color: #6c757d; font-size: 13px; vertical-align: top;">E-mail</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #e9ecef;"><a href="mailto:${email}" style="color: #0A2540; font-weight: 600;">${email}</a></td>
              </tr>
            </table>
            <div style="margin-top: 24px;">
              <p style="color: #6c757d; font-size: 13px; margin: 0 0 8px;">Mensagem</p>
              <div style="background: #ffffff; border: 1px solid #e9ecef; border-radius: 8px; padding: 20px; color: #1A1F36; line-height: 1.7; white-space: pre-wrap;">${mensagem}</div>
            </div>
          </div>
          <div style="background: #f1f3f5; padding: 16px 32px; text-align: center;">
            <p style="color: #adb5bd; font-size: 12px; margin: 0;">E-mail enviado automaticamente pelo portal Ceinfar</p>
          </div>
        </div>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error: "Erro ao enviar. Tente novamente." };
  }
}
