import Link from "next/link";
import Hero from "@/components/Hero";
import styles from "./noticia.module.css";
import { notFound } from "next/navigation";
import RelatedPostsCarousel from "@/components/RelatedPostsCarousel";
import { Metadata } from "next";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createServerSupabaseClient();
  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!post) return { title: "Notícia não encontrada" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author || "Ceinfar"],
      images: [
        {
          url: post.image_url || "/logo.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image_url || "/logo.png"],
    },
  };
}

export default async function NoticiaPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const supabase = await createServerSupabaseClient();
  const { data: rawPost } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!rawPost) {
    notFound();
  }

  const post = {
    ...rawPost,
    imageUrl: rawPost.image_url,
    additionalImages: rawPost.additional_images || [],
  };

  // Get related posts
  const { data: rawRelated } = await supabase
    .from("posts")
    .select("*")
    .neq("slug", slug)
    .order("date", { ascending: false })
    .limit(8);

  const relatedPosts = (rawRelated || []).map((p) => ({
    ...p,
    imageUrl: p.image_url,
    additionalImages: p.additional_images,
  }));

  const formattedDate = new Date(post.date).toLocaleDateString('pt-BR', { 
    day: '2-digit', month: 'long', year: 'numeric' 
  });

  // Reading time calculation
  const wordsPerMinute = 200;
  const wordCount = post.content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);

  const paragraphs = post.content.split(/\r?\n/).filter((p: string) => p.trim() !== "");
  const additionalImages = post.additionalImages || [];

  return (
    <main className={styles.main}>
      <Hero 
        title={post.title} 
        subtitle={post.category || "Ciência & Tecnologia"}
        imageUrl={post.imageUrl || "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"}
        size="large"
        overlayOpacity="heavy"
      />
      
      <div className={styles.pageContainer}>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> / <Link href="/noticias">Notícias</Link> / <span>{post.title}</span>
        </div>

        <div className={styles.layout}>
          {/* Main Article Content */}
          <article className={styles.articleContent}>
            <header className={styles.articleHeader}>
              <div className={styles.metaTop}>
                <span className={styles.categoryBadge}>{post.category || "Notícia"}</span>
                <span className={styles.readingTime}>{readingTime} min de leitura</span>
              </div>
              <h1 className={styles.articleTitle}>{post.title}</h1>
              <p className={styles.articleExcerpt}>{post.excerpt}</p>
            </header>

            <div className={styles.featuredImageWrapper}>
               <img src={post.imageUrl} alt={post.title} className={styles.featuredImage} />
            </div>

            <div className={styles.body}>
              {paragraphs.map((paragraph: string, index: number) => (
                <p key={index} className={styles.paragraph}>{paragraph}</p>
              ))}
            </div>

            <footer className={styles.articleFooter}>
            </footer>
          </article>

          {/* Sidebar Info */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarBlock}>
              <h3>Sobre o Autor</h3>
              <div className={styles.authorCard}>
                <div className={styles.authorAvatar}>
                  {post.author ? post.author.charAt(0) : "A"}
                </div>
                <div className={styles.authorInfo}>
                  <p className={styles.authorName}>{post.author || "Assessoria Ceinfar"}</p>
                  <p className={styles.authorRole}>Pesquisa & Comunicação</p>
                </div>
              </div>
            </div>

            <div className={styles.sidebarBlock}>
              <h3>Data de Publicação</h3>
              <p className={styles.sidebarDate}>{formattedDate}</p>
            </div>

            <div className={styles.sidebarBlock}>
              <h3>Tags Relacionadas</h3>
              <div className={styles.tags}>
                {(post.tags || ["Biotech", "Inovação", "Ciência"]).map((tag: string, i: number) => (
                  <span key={i}>#{tag}</span>
                ))}
              </div>
            </div>

            {additionalImages.length > 0 && (
              <div className={styles.sidebarBlock}>
                <h3>Galeria do Post</h3>
                <div className={styles.sidebarGallery}>
                  {additionalImages.map((img: string, idx: number) => (
                    <div key={idx} className={styles.sidebarGalleryItem}>
                      <img src={img} alt="Galeria" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Related Posts Section */}
        {relatedPosts.length > 0 && (
          <section className={styles.relatedSection}>
            <h2 className={styles.relatedTitle}>Leia Também</h2>
            <RelatedPostsCarousel posts={relatedPosts} />
          </section>
        )}
      </div>
    </main>
  );
}
