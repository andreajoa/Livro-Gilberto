"use client"
import { useState } from 'react'
import { fetchAddressByCEP, calculateShipping } from '../services/shipping'
import { useCart } from '../context/CartContext'

export default function ShippingCalculator({ onSelectShipping }) {
  const { setShipping } = useCart()
  const [cep, setCep] = useState('')
  const [address, setAddress] = useState(null)
  const [options, setOptions] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const formatCEP = (val) => val.replace(/\D/g, '').replace(/^(\d{5})(\d)/, '$1-$2').slice(0, 9)

  const handleCalculate = async () => {
    const clean = cep.replace(/\D/g, '')
    if (clean.length !== 8) return setError('Digite um CEP válido com 8 dígitos.')
    
    setLoading(true)
    setError('')
    setOptions(null)
    setAddress(null)
    
    try {
      const addr = await fetchAddressByCEP(clean)
      setAddress(addr)
      const opts = calculateShipping(addr.uf, clean)
      setOptions(opts)
    } catch (e) {
      setError('Erro ao buscar endereço. Verifique o CEP.')
    } finally {
      setLoading(false)
    }
  }

  const handleSelect = (type) => {
    if (options && onSelectShipping) {
      onSelectShipping(options[type])
    }
  }

  return (
    <div className="shipping-calc" style={{
      background: 'rgba(212,165,116,0.05)',
      border: '1px solid rgba(212,165,116,0.15)',
      borderRadius: 12,
      padding: 24
    }}>
      <p style={{ fontSize: 13, color: '#D4A574', fontWeight: 700, margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 16 }}></span>
        Calcular Frete
      </p>
      <p style={{ fontSize: 12, color: '#888', margin: '0 0 16px' }}>
        Enviado de Santana de Parnaíba — SP
      </p>
      
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <input
          type="text"
          placeholder="00000-000"
          value={cep}
          onChange={e => setCep(formatCEP(e.target.value))}
          onKeyDown={e => e.key === 'Enter' && handleCalculate()}
          maxLength={9}
          style={{
            flex: 1,
            padding: '14px 16px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(212,165,116,0.2)',
            borderRadius: 10,
            color: '#fff',
            fontSize: 14,
            outline: 'none'
          }}
        />
        <button
          onClick={handleCalculate}
          disabled={loading}
          style={{
            padding: '14px 28px',
            background: loading ? 'rgba(212,165,116,0.3)' : 'linear-gradient(135deg, #D4A574, #C9A962)',
            border: 'none',
            borderRadius: 10,
            color: loading ? '#888' : '#0a0a0a',
            fontSize: 14,
            fontWeight: 800,
            cursor: loading ? 'not-allowed' : 'pointer',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(212,165,116,0.3)'
          }}
        >
          {loading ? '...' : 'Calcular'}
        </button>
      </div>
      
      {error && (
        <p style={{ color: '#ef4444', fontSize: 12, margin: '0 0 16px' }}>⚠️ {error}</p>
      )}
      
      {address && (
        <p style={{ color: '#D4A574', fontSize: 13, margin: '0 0 16px' }}>
           {address.localidade} — {address.uf}
        </p>
      )}
      
      {options && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {Object.values(options).map(option => (
            <div 
              key={option.type}
              onClick={() => handleSelect(option.type)}
              style={{
                padding: '16px',
                background: 'rgba(212,165,116,0.08)',
                border: '1px solid rgba(212,165,116,0.2)',
                borderRadius: 10,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(212,165,116,0.4)'
                e.currentTarget.style.background = 'rgba(212,165,116,0.12)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(212,165,116,0.2)'
                e.currentTarget.style.background = 'rgba(212,165,116,0.08)'
              }}
            >
              <div>
                <p style={{ fontSize: 13, color: '#fff', fontWeight: 700, margin: '0 0 4px' }}>
                  {option.name}
                </p>
                <p style={{ fontSize: 12, color: '#888', margin: 0 }}>
                   {option.days} dias úteis
                </p>
              </div>
              <span style={{ fontSize: 18, fontWeight: 900, color: '#D4A574' }}>
                R$ {option.price.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      )}
      
      {!options && !loading && (
        <p style={{ fontSize: 11, color: '#888', marginTop: 12 }}>
          <a href="https://buscacepinter.correios.com.br" target="_blank" rel="noreferrer" style={{ color: '#D4A574' }}>
            Não sei meu CEP
          </a>
        </p>
      )}
    </div>
  )
}
