"use client";

import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import styles from "./contato.module.css";
import { sendContactEmail } from "@/actions/contactActions";
import { useState, useRef } from "react";

export default function Contato() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(formRef.current!);
    const result = await sendContactEmail(formData);

    if (result.success) {
      setStatus("success");
      formRef.current?.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } else {
      setStatus("error");
      setErrorMsg(result.error || "Erro desconhecido.");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <main>
      <Hero 
        title="Entre em Contato" 
        subtitle="Estamos abertos a novas parcerias, dúvidas da imprensa e pesquisadores interessados."
        imageUrl="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        size="small"
        align="left"
        overlayOpacity="medium"
      />
      <section className={styles.section}>
        <div className={styles.container}>
          <Reveal>
            <div className={styles.grid}>
              <div className={styles.infoBox}>
                <h2>Informações de Contato</h2>
                <p>Nossa equipe administrativa e de coordenação está sempre disponível para atendê-lo.</p>
                
                <div className={styles.contactItem}>
                  <strong>Endereço:</strong>
                  <p>Faculdade de Ciências Farmacêuticas - USP<br/>Av. Prof. Lineu Prestes, 580 – Bloco 13A<br/>Butantã, São Paulo - SP</p>
                </div>
                
                <div className={styles.contactItem}>
                  <strong>Telefone:</strong>
                  <p>+55 (11) 3091-3622</p>
                </div>
                
                <div className={styles.contactItem}>
                  <strong>Email Institucional:</strong>
                  <p>ceinfar@usp.br</p>
                </div>
              </div>

              <div className={styles.formBox}>
                <h2>Envie uma Mensagem</h2>
                <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="name">Nome Completo</label>
                    <input type="text" id="name" name="name" required placeholder="Ex: João da Silva" />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="email">Email Corporativo</label>
                    <input type="email" id="email" name="email" required placeholder="seu.email@instituicao.com" />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="subject">Assunto</label>
                    <input type="text" id="subject" name="subject" required placeholder="Ex: Dúvida sobre pesquisa" />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="message">Mensagem</label>
                    <textarea id="message" name="message" rows={5} required placeholder="Como podemos ajudar?"></textarea>
                  </div>

                  {status === "success" && (
                    <div className={styles.successMsg}>
                      ✅ Mensagem enviada com sucesso! Responderemos em breve.
                    </div>
                  )}

                  {status === "error" && (
                    <div className={styles.errorMsg}>
                      ❌ {errorMsg}
                    </div>
                  )}

                  <button type="submit" className={styles.submitBtn} disabled={status === "sending"}>
                    {status === "sending" ? "Enviando..." : "Enviar Mensagem"}
                  </button>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.mapSection}>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.118875472015!2d-46.72697482489094!3d-23.564173678797893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce564155a18aed%3A0x8f58e421cd634ff0!2sFaculdade%20de%20Ci%C3%AAncias%20Farmac%C3%AAuticas%20da%20Universidade%20de%20S%C3%A3o%20Paulo%20(FCF-USP)!5e0!3m2!1spt-BR!2sbr!4v1777422653749!5m2!1spt-BR!2sbr" 
          width="100%" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </main>
  );
}
