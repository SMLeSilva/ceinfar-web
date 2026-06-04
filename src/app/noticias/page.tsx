import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import styles from "./noticias.module.css";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function Noticias() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("posts")
    .select("*")
    .order("date", { ascending: false });

  const posts = (data || []).map((post) => ({
    ...post,
    imageUrl: post.image_url,
    additionalImages: post.additional_images,
  }));

  const featuredPost = posts[0];
  const regularPosts = posts.slice(1);

  return (
    <main>
      <Hero 
        title="Portal de Notícias" 
        subtitle="Acompanhe as últimas descobertas e atualizações da Ceinfar."
        imageUrl="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        size="medium"
        align="center"
        overlayOpacity="blue"
      />
      
      <section className={styles.section}>
        <div className={styles.container}>
          
          {featuredPost && (
            <Reveal>
              <Link href={`/noticias/${featuredPost.slug}`} className={styles.featuredCard}>
                <div className={styles.featuredImageWrapper}>
                  <img src={featuredPost.imageUrl} alt={featuredPost.title} className={styles.featuredImage} />
                </div>
                <div className={styles.featuredContent}>
                  <span className={styles.featuredBadge}>Destaque</span>
                  <div className={styles.date}>
                    {new Date(featuredPost.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                  </div>
                  <h2 className={styles.featuredTitle}>{featuredPost.title}</h2>
                  <p className={styles.featuredExcerpt}>{featuredPost.excerpt}</p>
                  <div className={styles.featuredReadMore}>
                    Ler Destaque Completo
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          <div className={styles.grid}>
            {regularPosts.map((post: any) => (
              <Reveal key={post.id}>
                <Link href={`/noticias/${post.slug}`} className={styles.card}>
                  {post.imageUrl && (
                    <div className={styles.imageWrapper}>
                      <img src={post.imageUrl} alt={post.title} className={styles.image} />
                    </div>
                  )}
                  <div className={styles.cardBody}>
                    <div className={styles.date}>
                      {new Date(post.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </div>
                    <h3 className={styles.title}>{post.title}</h3>
                    <p className={styles.excerpt}>{post.excerpt}</p>
                  </div>
                  <div className={styles.cardFooter}>
                    <div className={styles.readMore}>
                      Ler Artigo
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          
          {posts.length === 0 && (
            <p style={{textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-muted)'}}>
              Nenhuma notícia publicada ainda.
            </p>
          )}
        </div>
      </section>

    </main>
  );
}
