import Head from "next/head";
import styles from "./mestrado.module.css";
import Link from "next/link";

export const metadata = {
  title: "Mestrado Profissional | CEINFAR",
  description: "Mestrado Profissional em Inovação em Diagnóstico e Desenvolvimento de Fármacos e Medicamentos.",
};

export default function MestradoProfissional() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.hero}>
          <h1>Mestrado Profissional</h1>
          <p>
            Inovação em Diagnóstico e Desenvolvimento de Fármacos e Medicamentos. Uma iniciativa do ICB e da FCF (USP), em parceria com DASA e Eurofarma.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.mainContent}>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                O Programa
              </h2>
              <p className={styles.text}>
                O Instituto de Ciências Biomédicas (ICB) e a Faculdade de Ciências Farmacêuticas (FCF) são duas Unidades da Universidade de São Paulo com enorme potencial para desenvolvimento de Pesquisa Translacional. Ambas possuem uma forte tradição na pesquisa básica e aplicada, com Programas de Pós-Graduação na Modalidade Acadêmica de excelência internacional.
              </p>
              <p className={styles.text}>
                É essencial que as descobertas geradas na pesquisa básica consolidada sejam rapidamente transferidas para outras esferas, focando na descoberta, desenvolvimento e produção de medicamentos, além da aplicação direta no diagnóstico de doenças.
              </p>
              <p className={styles.text}>
                Os Programas de Pós-Graduação na Modalidade Profissional enfatizam a necessidade de identificar e solucionar problemas, aumentar a competividade e produtividade de empresas e organizações públicas ou privadas, e visam a transferência efetiva do conhecimento básico para o aplicado.
              </p>
            </div>

            <div className={styles.card}>
              <h2 className={styles.cardTitle}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                Objetivos
              </h2>
              <ul className={styles.list}>
                <li className={styles.listItem}>Aprofundar a realização de Pesquisa Translacional nas áreas de desenvolvimento de fármacos e medicamentos e na inovação diagnóstica.</li>
                <li className={styles.listItem}>Formar e qualificar profissionais para atuarem nos setores produtivos, focados na resolução de problemas.</li>
                <li className={styles.listItem}>Capacitar profissionais para aumentar o potencial de geração, difusão e utilização de conhecimentos técnico-científicos no processo produtivo de bens e serviços em concordância com políticas de pesquisa, inovação e desenvolvimento.</li>
                <li className={styles.listItem}>Aumentar e consolidar parcerias com empresas e indústrias, visando a transferência do conhecimento básico para o setor aplicado, justificando o investimento público e proporcionando retornos financeiros e melhoria na qualidade de vida da sociedade.</li>
              </ul>
            </div>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.highlightCard}>
              <h3>Processo Seletivo 2026</h3>
              <p>Inscrições Abertas entre 10/10/2025 e 25/11/2025</p>
              <p>Número de Vagas: <strong>10</strong></p>
              <a href="https://ww3.icb.usp.br/pos/edital3/" target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>Acessar Edital</a>
            </div>

            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Links Úteis</h2>
              <div className={styles.linkList}>
                <a href="https://leginf.usp.br/?resolucao=resolucao-no-7493-de-27-de-marco-de-2018-copy" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                  Regimento USP
                </a>
                <a href="https://ww3.icb.usp.br/pos/wp-content/uploads/2026/03/Inter_CPG_Aprov-e-Public.pdf" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                  Regimento CPG (2026)
                </a>
                <a href="https://ww3.icb.usp.br/pos/wp-content/uploads/2026/03/Inter-ICB-FCF_Regulamento_Aprov-e-Public.pdf" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                  Regulamento do Programa
                </a>
                <a href="https://clinguas.fflch.usp.br/proficiencia-ingles-editais-anexos-inscricoes-abertas#inglesEditais" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                  Exames de Proficiência
                </a>
              </div>
            </div>

            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Coordenação</h2>
              <div className={styles.personList}>
                <div className={styles.person}>
                  <span className={styles.personName}>Andrea Balan Fernandes</span>
                  <a href="mailto:abalan@usp.br" className={styles.personEmail}>abalan@usp.br</a>
                </div>
                <div className={styles.person}>
                  <span className={styles.personName}>Mauricio Yonamine</span>
                  <a href="mailto:yonamine@usp.br" className={styles.personEmail}>yonamine@usp.br</a>
                </div>
                <div className={styles.person}>
                  <span className={styles.personName}>Silvia Beatriz Boscardin</span>
                  <a href="mailto:sbboscardin@usp.br" className={styles.personEmail}>sbboscardin@usp.br</a>
                </div>
                <div className={styles.person}>
                  <span className={styles.personName}>Felipe Rebello Lourenço</span>
                  <a href="mailto:feliperl@usp.br" className={styles.personEmail}>feliperl@usp.br</a>
                </div>
              </div>
            </div>
            
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Secretariado</h2>
              <div className={styles.personList}>
                <div className={styles.person}>
                  <span className={styles.personName}>Kleber Henriques</span>
                  <a href="mailto:ppgmp@icb.usp.br" className={styles.personEmail}>ppgmp@icb.usp.br</a>
                  <span className={styles.text} style={{marginTop: '0.2rem'}}>+55 (11) 3091-7979</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
