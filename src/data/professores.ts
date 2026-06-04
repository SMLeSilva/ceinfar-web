export interface Professor {
  id: number;
  name: string;
  role: string;
  area: string;
  qualifications: string;
  contactEmail: string;
  imageUrl?: string;
  category: "Pré-Clínico" | "Clínico" | "Translacional" | "Pesquisa Básica";
}

export const professores: Professor[] = [
  {
    id: 1,
    name: "Dra. Helena Carvalho",
    role: "Pesquisadora Titular",
    area: "Biotecnologia Avançada",
    qualifications: "Pós-Doutorado em Engenharia Genética",
    contactEmail: "helena.carvalho@ceinfar.br",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Pré-Clínico"
  },
  {
    id: 2,
    name: "Prof. Marcos Antônio",
    role: "Líder de Laboratório",
    area: "Físico-Química",
    qualifications: "Doutorado em Nanomateriais",
    contactEmail: "marcos.antonio@ceinfar.br",
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Pesquisa Básica"
  },
  {
    id: 3,
    name: "Dra. Sofia Lima",
    role: "Especialista de Sistemas",
    area: "Química Computacional",
    qualifications: "Doutorado em Ciência de Dados Aplicada",
    contactEmail: "sofia.lima@ceinfar.br",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Pesquisa Básica"
  },
  {
    id: 4,
    name: "Dr. Roberto Alves",
    role: "Especialista em Ensaios",
    area: "Toxicologia Analítica",
    qualifications: "Pós-Doutorado em Farmacologia",
    contactEmail: "roberto.alves@ceinfar.br",
    imageUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Pré-Clínico"
  },
  {
    id: 5,
    name: "Dr. André Martins",
    role: "Coordenador de Projetos",
    area: "Engenharia de Tecidos",
    qualifications: "Doutorado em Bioengenharia",
    contactEmail: "andre.martins@ceinfar.br",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Translacional"
  },
  {
    id: 6,
    name: "Dra. Beatriz Santos",
    role: "Pesquisadora Titular",
    area: "Genômica",
    qualifications: "Pós-Doutorado em Genética Molecular",
    contactEmail: "beatriz.santos@ceinfar.br",
    imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Pesquisa Básica"
  },
  {
    id: 7,
    name: "Dr. Carlos Eduardo",
    role: "Líder de Grupo",
    area: "Bioinformática",
    qualifications: "Doutorado em Biologia Computacional",
    contactEmail: "carlos.eduardo@ceinfar.br",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Pesquisa Básica"
  },
  {
    id: 8,
    name: "Dra. Patrícia Oliveira",
    role: "Especialista Sénior",
    area: "Virologia",
    qualifications: "Doutorado em Microbiologia Clínica",
    contactEmail: "patricia.oliveira@ceinfar.br",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Clínico"
  },
  {
    id: 9,
    name: "Dr. Fernando Costa",
    role: "Pesquisador Adjunto",
    area: "Nanofarmacologia",
    qualifications: "Doutorado em Tecnologia Farmacêutica",
    contactEmail: "fernando.costa@ceinfar.br",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Translacional"
  },
  {
    id: 10,
    name: "Dr. Henrique Silveira",
    role: "Pesquisador Sênior",
    area: "Epidemiologia",
    qualifications: "Doutorado em Saúde Pública",
    contactEmail: "henrique.silveira@ceinfar.br",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Clínico"
  }
];
