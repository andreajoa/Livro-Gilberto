// CONFIGURAÇÕES - LIVRO SUPERAÇÃO
// Valores em Reais (BRL) - Convertidos de USD

export const SUPRACAO_CONFIG = {
  // PREÇOS (convertidos de $27.90 e $12.99 USD)
  FISICO_PRECO: 141.97,
  FISICO_PRECO_COMPARACAO: 189.00,
  DIGITAL_PRECO: 66.10,
  DIGITAL_PRECO_COMPARACAO: 89.00,
  
  // PALETA DE CORES DA CAPA DO LIVRO
  CORES: {
    primaria: '#D4A574',        // Dourado do pôr do sol
    primariaEscura: '#C9A962',  // Dourado escuro
    secundaria: '#2C1810',      // Marrom do título
    background: '#0a0a0a',      // Preto profundo
    backgroundSecundario: '#111111',
    texto: '#FFFFFF',
    textoSecundario: '#B8C8E0',
    textoMuted: '#888888',
    destaque: '#FFB800',        // Laranja dourado
    accent: '#A0522D'           // Marrom queimado
  },
  
  // ENVIO
  ORIGEM_CEP: '06543-010',
  ORIGEM_CIDADE: 'Santana de Parnaíba',
  ORIGEM_ESTADO: 'SP',
  
  // PRAZOS
  PAC_DIAS: {
    'SP': { min: 3, max: 6 },
    'RJ': { min: 8, max: 12 },
    'MG': { min: 8, max: 12 },
    'RS': { min: 5, max: 8 },
    'PR': { min: 5, max: 8 },
    'SC': { min: 5, max: 8 },
    'BA': { min: 10, max: 15 },
    'PE': { min: 10, max: 15 },
    'CE': { min: 10, max: 15 },
    'GO': { min: 8, max: 12 },
    'DF': { min: 8, max: 12 },
    'AM': { min: 12, max: 18 },
    'PA': { min: 12, max: 18 },
    'DEFAULT': { min: 8, max: 15 }
  },
  
  SEDEX_DIAS: {
    'SP': { min: 1, max: 2 },
    'RJ': { min: 2, max: 4 },
    'MG': { min: 2, max: 4 },
    'RS': { min: 2, max: 3 },
    'PR': { min: 2, max: 3 },
    'SC': { min: 2, max: 3 },
    'BA': { min: 3, max: 5 },
    'PE': { min: 3, max: 5 },
    'CE': { min: 3, max: 5 },
    'GO': { min: 2, max: 4 },
    'DF': { min: 2, max: 4 },
    'AM': { min: 4, max: 6 },
    'PA': { min: 4, max: 6 },
    'DEFAULT': { min: 3, max: 5 }
  },
  
  // PRODUTO STRIPE (preencher depois)
  STRIPE_PRODUCT_ID_FISICO: '',
  STRIPE_PRODUCT_ID_DIGITAL: '',
  
  // LINKS
  AMAZON_FISICO: 'https://www.amazon.com/dp/B0H9R8ZK7T',
  AMAZON_EBOOK: 'https://www.amazon.com.br/dp/B0H9N93T5J',
  BARNES_URL: '#',
  
  // TÍTULO
  TITULO: 'Superação - O seu futuro é você quem faz',
  SUBTITULO: 'Uma história real de dor, fé, luta e vitória',
  AUTOR: 'Gilberto de Souza'
}

export function calcularFreteSupracao(cep, uf) {
  const cleanCep = cep.replace(/\D/g, '')
  if (cleanCep.length !== 8) return null
  
  const PRECO_PAC = 15.00
  const PRECO_SEDEX = 35.00
  
  const pacDias = SUPRACAO_CONFIG.PAC_DIAS[uf] || SUPRACAO_CONFIG.PAC_DIAS.DEFAULT
  const sedexDias = SUPRACAO_CONFIG.SEDEX_DIAS[uf] || SUPRACAO_CONFIG.SEDEX_DIAS.DEFAULT
  
  return {
    PAC: {
      name: 'PAC — Entrega Econômica',
      price: PRECO_PAC,
      days: `${pacDias.min} a ${pacDias.max} dias úteis`,
      type: 'PAC'
    },
    SEDEX: {
      name: 'SEDEX — Entrega Expressa',
      price: PRECO_SEDEX,
      days: `${sedexDias.min} a ${sedexDias.max} dias úteis`,
      type: 'SEDEX'
    }
  }
}
