export async function fetchAddressByCEP(cep) {
  const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
  const data = await response.json()
  
  if (data.erro) {
    throw new Error('CEP não encontrado')
  }
  
  return {
    cep: data.cep,
    logradouro: data.logradouro,
    bairro: data.bairro,
    localidade: data.localidade,
    uf: data.uf,
    complemento: data.complemento
  }
}

export function calculateShipping(uf, cep) {
  // Definir as taxas de frete por estado
  const pacRates = {
    SP: { price: 15.00, days: '3-6 dias úteis' },
    RJ: { price: 18.00, days: '8-12 dias úteis' },
    MG: { price: 18.00, days: '8-12 dias úteis' },
    ES: { price: 18.00, days: '5-8 dias úteis' },
    BA: { price: 20.00, days: '10-15 dias úteis' },
    PR: { price: 18.00, days: '5-8 dias úteis' },
    SC: { price: 18.00, days: '5-8 dias úteis' },
    RS: { price: 18.00, days: '5-8 dias úteis' },
    GO: { price: 18.00, days: '8-12 dias úteis' },
    DF: { price: 18.00, days: '8-12 dias úteis' },
    AM: { price: 25.00, days: '12-18 dias úteis' },
    PA: { price: 25.00, days: '12-18 dias úteis' },
    DEFAULT: { price: 20.00, days: '8-15 dias úteis' }
  }
  
  const sedexRates = {
    SP: { price: 35.00, days: '1-2 dias úteis' },
    RJ: { price: 40.00, days: '2-4 dias úteis' },
    MG: { price: 40.00, days: '2-4 dias úteis' },
    ES: { price: 40.00, days: '2-3 dias úteis' },
    BA: { price: 45.00, days: '3-5 dias úteis' },
    PR: { price: 40.00, days: '2-3 dias úteis' },
    SC: { price: 40.00, days: '2-3 dias úteis' },
    RS: { price: 40.00, days: '2-3 dias úteis' },
    GO: { price: 40.00, days: '2-4 dias úteis' },
    DF: { price: 40.00, days: '2-4 dias úteis' },
    AM: { price: 55.00, days: '4-6 dias úteis' },
    PA: { price: 55.00, days: '4-6 dias úteis' },
    DEFAULT: { price: 45.00, days: '3-5 dias úteis' }
  }
  
  return {
    PAC: {
      ...pacRates[uf] || pacRates.DEFAULT,
      type: 'PAC',
      name: 'PAC — Entrega Econômica'
    },
    SEDEX: {
      ...sedexRates[uf] || sedexRates.DEFAULT,
      type: 'SEDEX',
      name: 'SEDEX — Entrega Expressa'
    }
  }
}
