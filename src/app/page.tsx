import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import Partners from "@/components/Partners";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import Link from "next/link";
import styles from "./page.module.css";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("posts")
    .select("*")
    .order("date", { ascending: false })
    .limit(3);

  const latestPosts = (data || []).map((post) => ({
    ...post,
    imageUrl: post.image_url,
    additionalImages: post.additional_images,
  }));

  return (
    <main>
      <Hero 
        title="Transformando o Futuro da Ciência" 
        subtitle="Inovação, pesquisa avançada e excelência acadêmica para superar os grandes desafios de amanhã através da biotecnologia e nanociência."
        imageUrl="https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        videoUrl="https://cdn.pixabay.com/video/2019/04/24/23011-332483100_large.mp4"
        align="left"
        overlayOpacity="light"
      />
      
      {/* Sobre Section (Resumida) */}
      <section className={styles.introSection}>
        <div className={styles.container}>
          <Reveal>
            <div className={styles.introGrid}>
              <div className={styles.introText}>
                <h2>O Centro Nacional de Inovação em Fármacos e Pesquisa Avançada</h2>
                <p>
                  Fundada no início dos anos 2010, a Ceinfar consolidou-se como um verdadeiro ecossistema de inovação, atuando na intersecção entre a pesquisa teórica e a aplicação prática.
                </p>
                <p>
                  Nosso modelo "Laboratório para Fábrica" reduz em até 40% o tempo de go-to-market de novas tecnologias, entregando descobertas que salvam vidas e otimizam processos industriais globais.
                </p>
              </div>
              <div className={styles.introImage}>
                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Pesquisadora no laboratório" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className={styles.aboutGrid}>
              <div className={styles.aboutCard}>
                <h3>🎯 Nossa Missão</h3>
                <p>Promover ciência de ponta e formar líderes para resolver grandes desafios modernos. Somos a ponte segura entre o laboratório e a sociedade.</p>
              </div>
              <div className={styles.aboutCard}>
                <h3>👁️ Nossa Visão</h3>
                <p>Ser a referência global em pesquisa aplicada até 2030, competindo em excelência com as maiores instituições de classe mundial.</p>
              </div>
              <div className={styles.aboutCard}>
                <h3>⭐ Valores Estruturais</h3>
                <p>Excelência acadêmica, inovação aplicada, colaboração global constante, sustentabilidade e ética e transparência inegociáveis.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <Reveal>
            <div className={styles.statsGrid}>
              <div className={styles.statBox}>
                <Counter end={50} suffix="+" duration={2000} />
                <p>Laboratórios de Ponta</p>
              </div>
              <div className={styles.statBox}>
                <Counter end={200} suffix="+" duration={2500} />
                <p>Pesquisadores Doutores</p>
              </div>
              <div className={styles.statBox}>
                <Counter end={85} duration={2200} />
                <p>Patentes Registradas</p>
              </div>
              <div className={styles.statBox}>
                <Counter end={15} duration={1500} />
                <p>Anos de Excelência</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Research Areas Section */}
      <section className={styles.researchSection}>
        <div className={styles.container}>
          <Reveal>
            <div className={styles.sectionHeader}>
              <h2>Nossas Linhas de Pesquisa</h2>
              <p>Foco multidisciplinar para solucionar desafios complexos de saúde e tecnologia.</p>
            </div>
          </Reveal>
          
          <div className={styles.researchGrid}>
            <Reveal delay={100}>
              <div className={styles.researchCard}>
                <div className={styles.iconWrapper}>🔬</div>
                <h3>Nanomedicina</h3>
                <p>Desenvolvimento de carreadores nanoestruturados para entrega direcionada de quimioterápicos, reduzindo efeitos colaterais.</p>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className={styles.researchCard}>
                <div className={styles.iconWrapper}>🧬</div>
                <h3>Genômica Funcional</h3>
                <p>Mapeamento de mutações em patógenos emergentes e identificação de alvos terapêuticos inovadores.</p>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className={styles.researchCard}>
                <div className={styles.iconWrapper}>💻</div>
                <h3>Química Computacional</h3>
                <p>Simulação in-silico e uso de Inteligência Artificial para acelerar o processo de drug discovery.</p>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <div className={styles.researchCard}>
                <div className={styles.iconWrapper}>🌱</div>
                <h3>Biotecnologia Verde</h3>
                <p>Prospecção de moléculas ativas da biodiversidade nacional com potencial farmacológico sustentável.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className={styles.newsSection}>
        <div className={styles.container}>
          <Reveal>
            <div className={styles.sectionHeader}>
              <h2>Últimas Notícias</h2>
              <p>Fique por dentro das novidades, descobertas e eventos da instituição.</p>
            </div>
          </Reveal>

          <div className={styles.newsGrid}>
            {latestPosts.map((post: any, index: number) => (
              <Reveal key={post.id} delay={index * 100}>
                <Link href={`/noticias/${post.slug}`} className={styles.newsCard}>
                  {post.imageUrl && (
                    <div className={styles.newsImageWrapper}>
                      <img src={post.imageUrl} alt={post.title} className={styles.newsImage} />
                    </div>
                  )}
                  <div className={styles.newsContent}>
                    <span className={styles.newsDate}>{new Date(post.date).toLocaleDateString('pt-BR')}</span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className={styles.newsReadMore}>Ler artigo completo &rarr;</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          
          <div className={styles.newsAction}>
            <Link href="/noticias" className={styles.secondaryButton}>Ver Todas as Notícias</Link>
          </div>
        </div>
      </section>

      <Reveal delay={100}>
        <Partners />
      </Reveal>
      
      <Reveal delay={200}>
        <Testimonials />
      </Reveal>
    </main>
  );
}
