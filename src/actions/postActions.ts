"use server";

import { revalidatePath } from "next/cache";
import sharp from "sharp";
import { createServerSupabaseClient } from "@/lib/supabase/server";

async function saveFile(file: any, slug: string, type: string): Promise<string> {
  if (!file || typeof file === "string" || !file.size) return typeof file === "string" ? file : "";

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const timestamp = Date.now();
  const fileName = `${slug}-${type}-${timestamp}.webp`;

  // Optimize image with sharp (same as before, but output to buffer)
  const optimizedBuffer = await sharp(buffer)
    .resize(1200, null, { withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();

  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.storage
    .from("noticias-imagens")
    .upload(fileName, optimizedBuffer, {
      contentType: "image/webp",
      upsert: true,
    });

  if (error) {
    console.error("Error uploading file:", error);
    return "";
  }

  const { data } = supabase.storage
    .from("noticias-imagens")
    .getPublicUrl(fileName);

  return data.publicUrl;
}

function deleteStorageFile(url: string) {
  // Extract filename from Supabase Storage public URL
  const parts = url.split("/noticias-imagens/");
  return parts.length > 1 ? parts[1] : null;
}

export async function getPosts() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("date", { ascending: false });

  if (error) {
    console.error("Error fetching posts:", error);
    return [];
  }

  return (data || []).map((post) => ({
    ...post,
    imageUrl: post.image_url,
    additionalImages: post.additional_images,
  }));
}

export async function addPost(formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const mainImageFile = formData.get("imageUrl");
  const category = formData.get("category") as string;
  const author = formData.get("author") as string;
  const tags = formData.get("tags") as string;
  const customDate = formData.get("date") as string;

  const additionalImageFiles = formData.getAll("additionalImages");

  const imageUrl = await saveFile(mainImageFile, slug, "principal");
  const additionalImages = await Promise.all(
    additionalImageFiles.map((file, index) => saveFile(file, slug, `galeria-${index + 1}`))
  );

  if (!title || !slug || !excerpt || !content) {
    throw new Error("Missing fields");
  }

  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.from("posts").insert({
    slug,
    title,
    excerpt,
    content,
    image_url:
      imageUrl ||
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    category: category || "Científico",
    author: author || "Assessoria Ceinfar",
    tags: tags ? tags.split(",").map((t) => t.trim()) : ["Biotech", "Inovação", "Ciência"],
    additional_images: additionalImages.filter((img) => img.trim() !== ""),
    date: customDate ? new Date(customDate).toISOString() : new Date().toISOString(),
  });

  if (error) {
    console.error("Error adding post:", error);
    throw new Error("Failed to add post");
  }

  revalidatePath("/noticias");
  revalidatePath("/");

  return { success: true };
}

export async function updatePost(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const mainImageFile = formData.get("imageUrl");
  const category = formData.get("category") as string;
  const author = formData.get("author") as string;
  const tags = formData.get("tags") as string;
  const customDate = formData.get("date") as string;
  const additionalImageFiles = formData.getAll("additionalImages");

  const imageUrl = await saveFile(mainImageFile, slug, "principal");
  const additionalImages = await Promise.all(
    additionalImageFiles.map((file, index) => saveFile(file, slug, `galeria-${index + 1}`))
  );

  const supabase = await createServerSupabaseClient();

  // Get current post data for fallback values
  const { data: currentPost } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  if (!currentPost) throw new Error("Post not found");

  const { error } = await supabase
    .from("posts")
    .update({
      title,
      slug,
      excerpt,
      content,
      category: category || currentPost.category,
      author: author || currentPost.author,
      tags: tags
        ? tags.split(",").map((t) => t.trim())
        : currentPost.tags || ["Biotech", "Inovação", "Ciência"],
      image_url: imageUrl || currentPost.image_url,
      additional_images: additionalImages.filter((img) => img.trim() !== ""),
      date: customDate ? new Date(customDate).toISOString() : currentPost.date,
    })
    .eq("id", id);

  if (error) {
    console.error("Error updating post:", error);
    throw new Error("Failed to update post");
  }

  revalidatePath("/noticias");
  revalidatePath("/");

  return { success: true };
}

export async function deletePost(id: string) {
  const supabase = await createServerSupabaseClient();

  // Get post to find image URLs for cleanup
  const { data: postToDelete } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  if (postToDelete) {
    const filesToDelete: string[] = [];

    // Main image
    const mainFile = deleteStorageFile(postToDelete.image_url || "");
    if (mainFile) filesToDelete.push(mainFile);

    // Additional images
    (postToDelete.additional_images || []).forEach((img: string) => {
      const file = deleteStorageFile(img);
      if (file) filesToDelete.push(file);
    });

    if (filesToDelete.length > 0) {
      const { error: storageError } = await supabase.storage
        .from("noticias-imagens")
        .remove(filesToDelete);
      if (storageError) console.error("Error deleting storage files:", storageError);
    }
  }

  const { error } = await supabase.from("posts").delete().eq("id", id);

  if (error) {
    console.error("Error deleting post:", error);
    throw new Error("Failed to delete post");
  }

  revalidatePath("/noticias");
  revalidatePath("/");

  return { success: true };
}
