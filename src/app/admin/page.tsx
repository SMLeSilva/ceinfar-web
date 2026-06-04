"use client";

import { addPost, updatePost, deletePost, getPosts } from "@/actions/postActions";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import styles from "./admin.module.css";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";

interface PostData {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
  author: string;
  date?: string;
  tags?: string[];
  additionalImages: string[];
}

export default function AdminPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [success, setSuccess] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loginError, setLoginError] = useState("");
  const [posts, setPosts] = useState<any[]>([]);
  const [view, setView] = useState<"list" | "form">("list");
  const [editingPost, setEditingPost] = useState<any | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const supabase = createBrowserSupabaseClient();
  
  // State for live preview
  const [previewData, setPreviewData] = useState<PostData>({
    slug: "",
    title: "",
    excerpt: "",
    content: "",
    imageUrl: "",
    category: "",
    author: "",
    additionalImages: []
  });

  const [additionalImages, setAdditionalImages] = useState<string[]>([]);

  // Check existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsLoggedIn(!!session);
      setIsLoading(false);
    };
    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      fetchPosts();
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (editingPost) {
      setPreviewData(editingPost);
      setAdditionalImages(editingPost.additionalImages || []);
    } else {
      setPreviewData({ slug: "", title: "", excerpt: "", content: "", imageUrl: "", category: "", author: "", additionalImages: [] });
      setAdditionalImages([]);
    }
  }, [editingPost]);

  const fetchPosts = async () => {
    const data = await getPosts();
    setPosts(data.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setPreviewData((prev: PostData) => ({ ...prev, [name]: value }));
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const formatted = value
      .toLowerCase()
      .replace(/\s+/g, '-') // spaces to hyphens
      .replace(/[^a-z0-9-]/g, ''); // only letters, numbers, hyphens
    
    e.target.value = formatted;
    handleInputChange(e);
  };

  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const formatted = value
      .toLowerCase()
      .replace(/\s{2,}/g, ' '); // remove multiple spaces
    
    e.target.value = formatted;
    handleInputChange(e);
  };

  const addImageInput = () => {
    if (additionalImages.length < 5) {
      setAdditionalImages([...additionalImages, ""]);
    } else {
      alert("Limite de 5 imagens adicionais atingido.");
    }
  };

  const handleImageInputChange = (index: number, value: string) => {
    const newImages = [...additionalImages];
    newImages[index] = value;
    setAdditionalImages(newImages);
    setPreviewData((prev: PostData) => ({ ...prev, additionalImages: newImages }));
  };

  const removeImageInput = (index: number) => {
    const newImages = additionalImages.filter((_, i) => i !== index);
    setAdditionalImages(newImages);
    setPreviewData((prev: PostData) => ({ ...prev, additionalImages: newImages }));
  };

  const setCurrentDate = () => {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    const localISOTime = new Date(now.getTime() - offset).toISOString().slice(0, 16);
    
    if (formRef.current) {
      const dateInput = formRef.current.querySelector('#date') as HTMLInputElement;
      if (dateInput) dateInput.value = localISOTime;
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setLoginError("Credenciais institucionais inválidas.");
      setTimeout(() => setLoginError(""), 3000);
    }
    // onAuthStateChange will handle setting isLoggedIn
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    // onAuthStateChange will handle setting isLoggedIn
  };

  const handleAction = async (formData: FormData) => {
    setIsSaving(true);
    try {
      if (editingPost) {
        await updatePost(editingPost.id, formData);
      } else {
        await addPost(formData);
      }
      setSuccess(true);
      fetchPosts();
      setTimeout(() => {
        setSuccess(false);
        setView("list");
        setEditingPost(null);
      }, 2000);
    } catch (error) {
      alert("Erro ao salvar postagem.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (post: any) => {
    setEditingPost(post);
    setView("form");
  };

  const handleDelete = async (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta notícia?")) {
      await deletePost(id);
      fetchPosts();
    }
  };

  if (isLoading) {
    return (
      <main className={styles.loginMain}>
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>Verificando sessão...</p>
        </div>
      </main>
    );
  }

  if (!isLoggedIn) {
    return (
      <main className={styles.loginMain}>
        <Reveal>
          <div className={styles.loginCard}>
            <div className={styles.loginHeader}>
              <div className={styles.loginLogo}>
                <img src="/logo.png" alt="Logo" />
                <span>CEINFAR</span>
              </div>
              <h1>Acesso Institucional</h1>
              <p>Bem-vindo ao portal de gestão da Ceinfar. Por favor, identifique-se.</p>
            </div>

            <form onSubmit={handleLogin} className={styles.loginForm}>
              <div className={styles.inputGroup}>
                <label htmlFor="email">E-mail Institucional</label>
                <input type="email" id="email" name="email" required placeholder="ex: pesquisador@ceinfar.br" />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="password">Senha de Acesso</label>
                <input type="password" id="password" name="password" required placeholder="••••••••" />
              </div>

              {loginError && <p className={styles.errorMsg}>{loginError}</p>}

              <button type="submit" className={styles.loginBtn}>Entrar no Portal</button>
            </form>
          </div>
        </Reveal>
      </main>
    );
  }

  return (
    <div className={styles.dashboardWrapper}>
      <aside className={styles.adminSidebar}>
        <div className={styles.sidebarLogo}>
          <img src="/logo.png" alt="Logo" />
          <span>ADMIN</span>
        </div>
        <nav className={styles.sidebarNav}>
          <button className={`${styles.navItem} ${view === "list" ? styles.activeNavItem : ""}`} onClick={() => setView("list")}>
            <span>📄</span> Ver Notícias
          </button>
          <button className={`${styles.navItem} ${view === "form" && !editingPost ? styles.activeNavItem : ""}`} onClick={() => { setEditingPost(null); setView("form"); }}>
            <span>➕</span> Nova Postagem
          </button>
        </nav>
        <button onClick={handleLogout} className={styles.logoutBtnSidebar}>
          <span>🚪</span> Sair do Sistema
        </button>
      </aside>

      <main className={styles.mainArea}>
        <div className={styles.topHeader}>
          <h1>{view === "list" ? "Portal de Notícias" : editingPost ? "Editar Postagem" : "Criar Postagem"}</h1>
          <div className={styles.userInfo}>
            <div className={styles.userName}>Administrador Ceinfar</div>
            <div className={styles.userAvatar}>AD</div>
          </div>
        </div>

        <Reveal>
          <div className={styles.contentCard}>
            {success && <div className={styles.successBox}>Ação concluída com sucesso! Redirecionando...</div>}

            {view === "list" ? (
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Título</th>
                      <th>Data de Publicação</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts.map((post) => (
                      <tr key={post.id} className={styles.postRow}>
                        <td style={{fontWeight: 700, color: 'var(--color-primary)'}}>{post.title}</td>
                        <td>{new Date(post.date).toLocaleDateString("pt-BR", { day: '2-digit', month: 'long', year: 'numeric' })}</td>
                        <td className={styles.actionsCell}>
                          <a href={`/noticias/${post.slug}`} target="_blank" rel="noopener noreferrer" className={styles.viewBtn}>Visualizar</a>
                          <button className={styles.editBtn} onClick={() => handleEdit(post)}>Editar</button>
                          <button className={styles.deleteBtn} onClick={() => handleDelete(post.id)}>Excluir</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className={styles.formPreviewLayout}>
                {/* Form Side */}
                <form ref={formRef} action={handleAction} className={styles.form}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="title">Título da Notícia</label>
                    <input type="text" id="title" name="title" required defaultValue={editingPost?.title} onChange={handleInputChange} placeholder="Ex: Nova Descoberta" />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="slug">Slug (URL)</label>
                    <input 
                      type="text" 
                      id="slug" 
                      name="slug" 
                      required 
                      defaultValue={editingPost?.slug} 
                      onChange={handleSlugChange}
                      placeholder="ex: nova-descoberta" 
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="category">Categoria</label>
                    <input type="text" id="category" name="category" defaultValue={editingPost?.category} placeholder="Pesquisa" />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="author">Autor</label>
                    <input type="text" id="author" name="author" defaultValue={editingPost?.author} placeholder="Nome do autor" />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="date">Data de Publicação</label>
                    <div className={styles.inputWithBtn}>
                      <input 
                        type="datetime-local" 
                        id="date" 
                        name="date" 
                        defaultValue={editingPost?.date ? new Date(editingPost.date).toISOString().slice(0, 16) : ""} 
                      />
                      <button type="button" onClick={setCurrentDate} className={styles.nowBtn}>Agora</button>
                    </div>
                  </div>
                  <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                    <label htmlFor="tags">Tags (separadas por vírgula)</label>
                    <input 
                      type="text" 
                      id="tags" 
                      name="tags" 
                      defaultValue={editingPost?.tags?.join(", ")} 
                      onChange={handleTagsChange}
                      placeholder="biotech, inovação, ciência" 
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="imageUrl">Imagem Principal (Upload)</label>
                    <input 
                      type="file" 
                      id="imageUrl" 
                      name="imageUrl" 
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          const url = URL.createObjectURL(e.target.files[0]);
                          setPreviewData((prev: PostData) => ({ ...prev, imageUrl: url }));
                        }
                      }} 
                    />
                    {editingPost?.imageUrl && !previewData.imageUrl.startsWith('blob:') && (
                      <p className={styles.currentFile}>Arquivo atual: {editingPost.imageUrl.split('/').pop()}</p>
                    )}
                  </div>
                  <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                    <label htmlFor="excerpt">Resumo Curto</label>
                    <textarea id="excerpt" name="excerpt" required rows={4} defaultValue={editingPost?.excerpt} onChange={handleInputChange} placeholder="Resumo..."></textarea>
                  </div>
                  
                  <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                    <label>Imagens Adicionais no Post (Galeria - Máx 5)</label>
                    <div className={styles.additionalImagesList}>
                      {additionalImages.map((img, index) => (
                        <div key={index} className={styles.imageInputRow}>
                          <input 
                            type="file" 
                            name="additionalImages" 
                            accept="image/*"
                            onChange={(e) => {
                              if (e.target.files?.[0]) {
                                const url = URL.createObjectURL(e.target.files[0]);
                                const newImages = [...additionalImages];
                                newImages[index] = url;
                                setAdditionalImages(newImages);
                                setPreviewData((prev: PostData) => ({ ...prev, additionalImages: newImages }));
                              }
                            }}
                          />
                          {img && !img.startsWith('blob:') && (
                             <span className={styles.currentFileSmall}>{img.split('/').pop()}</span>
                          )}
                          <button type="button" onClick={() => removeImageInput(index)} className={styles.removeImageBtn}>✕</button>
                        </div>
                      ))}
                    </div>
                    {additionalImages.length < 5 && (
                      <button type="button" onClick={addImageInput} className={styles.addImageBtn}>+ Adicionar outra imagem</button>
                    )}
                  </div>

                  <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                    <label htmlFor="content">Conteúdo</label>
                    <textarea id="content" name="content" required rows={12} defaultValue={editingPost?.content} onChange={handleInputChange} placeholder="Escreva aqui..."></textarea>
                  </div>

                  <div className={styles.formActions}>
                    <button type="button" className={styles.cancelBtn} onClick={() => setView("list")} disabled={isSaving}>Cancelar</button>
                    <button type="submit" className={styles.submitBtn} disabled={isSaving}>
                      {isSaving ? "Salvando..." : editingPost ? "Salvar Alterações" : "Publicar Notícia"}
                    </button>
                  </div>
                </form>

                {/* Preview Side */}
                <div className={styles.previewPanel}>
                  <span className={styles.previewLabel}>Pré-visualização (Desktop)</span>
                  
                  <div className={styles.desktopFrame}>
                    <div className={styles.frameHeader}>
                      <div className={styles.frameDots}>
                        <div className={styles.frameDot} style={{background: '#FF5F56'}}></div>
                        <div className={styles.frameDot} style={{background: '#FFBD2E'}}></div>
                        <div className={styles.frameDot} style={{background: '#27C93F'}}></div>
                      </div>
                      <div className={styles.frameAddressBar}>
                        ceinfar.br/noticias/{previewData.slug || 'nova-postagem'}
                      </div>
                    </div>
                    
                    <div className={styles.previewScroll}>
                      <div className={styles.previewArticle}>
                        {previewData.imageUrl && <img src={previewData.imageUrl} className={styles.previewHero} alt="Hero" />}
                        <h2 className={styles.previewTitle}>{previewData.title || "Título do Post"}</h2>
                        <p className={styles.previewBody} style={{fontStyle: 'italic', marginBottom: '1rem'}}>{previewData.excerpt}</p>
                        <div className={styles.previewBody}>
                          {previewData.content ? previewData.content.substring(0, 300) + "..." : "O conteúdo aparecerá aqui..."}
                        </div>
                        
                        {previewData.additionalImages?.length > 0 && (
                          <div className={styles.previewGallery}>
                            {previewData.additionalImages.map((img: string, i: number) => (
                              img && <img key={i} src={img} alt={`Preview ${i}`} />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </main>
    </div>
  );
}
