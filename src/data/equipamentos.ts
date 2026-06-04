export interface Equipamento {
  id: number;
  name: string;
  model: string;
  technicalDescription: string;
  purpose: string;
  imageUrl?: string;
}

export const equipamentos: Equipamento[] = [
  {
    id: 1,
    name: "Microscópio Eletrônico de Transmissão",
    model: "Titan Krios G4",
    technicalDescription: "Resolução atômica, equipado com detectores de contagem direta de elétrons e filtro de energia.",
    purpose: "Análise Estrutural",
    imageUrl: "/uploads/titan-krios.png"
  },
  {
    id: 2,
    name: "Espectrômetro de Massa de Alta Resolução",
    model: "Orbitrap Eclipse Tribrid",
    technicalDescription: "Combina quadrupolo, armadilha iônica linear e analisadores de massa Orbitrap.",
    purpose: "Proteômica Complexa",
    imageUrl: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Sequenciador de Nova Geração",
    model: "NovaSeq 6000",
    technicalDescription: "Capacidade de processamento massivo, throughput expansível para estudos em larga escala.",
    purpose: "Genômica de Larga Escala",
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Ressonância Magnética Nuclear",
    model: "Bruker Avance Neo 600 MHz",
    technicalDescription: "Análise avançada de estrutura molecular de biopolímeros e fármacos em solução.",
    purpose: "Determinação Estrutural",
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Citômetro de Fluxo Multi-paramétrico",
    model: "BD FACSSymphony",
    technicalDescription: "Capacidade de analisar até 50 parâmetros simultâneos em células individuais com alta velocidade.",
    purpose: "Análise Celular Complexa",
    imageUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Cromatógrafo Líquido de Ultra Performance",
    model: "Waters ACQUITY UPLC",
    technicalDescription: "Separação cromatográfica sub-2-mícron para análises quantitativas de alta precisão e rapidez.",
    purpose: "Análise Analítica de Precisão",
    imageUrl: "/uploads/waters-uplc.png"
  }
];
