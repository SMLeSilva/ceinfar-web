import { MetadataRoute } from 'next'
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://ceinfar.br';
  
  // Base routes (removed /sobre)
  const routes = ['', '/noticias', '/contato', '/professores', '/equipamentos'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic news routes from Supabase
  const supabase = await createServerSupabaseClient();
  const { data: posts } = await supabase
    .from("posts")
    .select("slug, date");

  const newsRoutes = (posts || []).map((post: any) => ({
    url: `${baseUrl}/noticias/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...routes, ...newsRoutes];
}
