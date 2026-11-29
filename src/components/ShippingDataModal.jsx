"use client"
import { useState } from 'react'
import { X, MapPin, Phone, User, Home, MessageSquare } from 'lucide-react'

export default function ShippingDataModal({ isOpen, onClose, shipping, onComplete }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    cep: '',
    address: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    reference: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim() || formData.name.split(' ').length < 2) {
      newErrors.name = 'Informe seu nome completo'
    }
    if (!formData.email.includes('@')) {
      newErrors.email = 'Email inválido'
    }
    if (formData.whatsapp.replace(/\D/g, '').length < 10) {
      newErrors.whatsapp = 'WhatsApp inválido'
    }
    if (formData.cep.replace(/\D/g, '').length !== 8) {
      newErrors.cep = 'CEP inválido'
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Informe o endereço'
    }
    if (!formData.number.trim()) {
      newErrors.number = 'Informe o número'
    }
    if (!formData.neighborhood.trim()) {
      newErrors.neighborhood = 'Informe o bairro'
    }
    if (!formData.city.trim()) {
      newErrors.city = 'Informe a cidade'
    }
    if (!formData.state.trim()) {
      newErrors.state = 'Informe o estado'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const response = await fetch('/api/save-shipping-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          shipping: {
            type: shipping.type,
            name: shipping.name,
            price: shipping.price,
            days: shipping.days
          }
        })
      })

      const data = await response.json()
      if (data.success) {
        onComplete(data.orderId)
      } else {
        alert('Erro ao salvar dados. Tente novamente.')
      }
    } catch (error) {
      console.error('Erro:', error)
      alert('Erro de conexão. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(8px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }}>
      <div style={{
        background: 'linear-gradient(160deg, #1a1410, #0a0a0a)',
        borderRadius: 20,
        maxWidth: 650,
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        border: '1px solid rgba(212,165,116,0.2)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.6)'
      }}>
        {/* Header */}
        <div style={{
          padding: '24px 32px',
          borderBottom: '1px solid rgba(212,165,116,0.15)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: '#fff', margin: 0 }}>
              Dados de Entrega
            </h2>
            <p style={{ fontSize: 13, color: '#888', margin: '4px 0 0' }}>
              Preencha seus dados para receber o livro
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8,
              width: 34,
              height: 34,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#888'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Resumo do Frete */}
        <div style={{
          padding: '20px 32px',
          background: 'rgba(212,165,116,0.05)',
          borderBottom: '1px solid rgba(212,165,116,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: 13, color: '#D4A574', margin: '0 0 4px' }}>
                {shipping.name}
              </p>
              <p style={{ fontSize: 12, color: '#888', margin: 0 }}>
                {shipping.days} dias úteis
              </p>
            </div>
            <span style={{ fontSize: 24, fontWeight: 900, color: '#D4A574' }}>
              R$ {shipping.price.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} style={{ padding: '32px' }}>
          <div style={{ display: 'grid', gap: 20 }}>
            {/* Nome Completo */}
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                <User size={14} />
                Nome completo *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Digite seu nome completo"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.05)',
                  border: errors.name ? '1px solid #ef4444' : '1px solid rgba(212,165,116,0.2)',
                  borderRadius: 10,
                  color: '#fff',
                  fontSize: 14,
                  outline: 'none'
                }}
              />
              {errors.name && <p style={{ color: '#ef4444', fontSize: 11, margin: '4px 0 0' }}>{errors.name}</p>}
            </div>

            {/* Email e WhatsApp */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: errors.email ? '1px solid #ef4444' : '1px solid rgba(212,165,116,0.2)',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
                {errors.email && <p style={{ color: '#ef4444', fontSize: 11, margin: '4px 0 0' }}>{errors.email}</p>}
              </div>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                  <Phone size={14} />
                  WhatsApp *
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="(00) 00000-0000"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: errors.whatsapp ? '1px solid #ef4444' : '1px solid rgba(212,165,116,0.2)',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
                {errors.whatsapp && <p style={{ color: '#ef4444', fontSize: 11, margin: '4px 0 0' }}>{errors.whatsapp}</p>}
              </div>
            </div>

            {/* CEP */}
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                <MapPin size={14} />
                CEP *
              </label>
              <input
                type="text"
                name="cep"
                value={formData.cep}
                onChange={handleChange}
                placeholder="00000-000"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.05)',
                  border: errors.cep ? '1px solid #ef4444' : '1px solid rgba(212,165,116,0.2)',
                  borderRadius: 10,
                  color: '#fff',
                  fontSize: 14,
                  outline: 'none'
                }}
              />
              {errors.cep && <p style={{ color: '#ef4444', fontSize: 11, margin: '4px 0 0' }}>{errors.cep}</p>}
            </div>

            {/* Endereço e Número */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                  <Home size={14} />
                  Endereço *
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Rua, Avenida, etc."
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: errors.address ? '1px solid #ef4444' : '1px solid rgba(212,165,116,0.2)',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
                {errors.address && <p style={{ color: '#ef4444', fontSize: 11, margin: '4px 0 0' }}>{errors.address}</p>}
              </div>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                  Número *
                </label>
                <input
                  type="text"
                  name="number"
                  value={formData.number}
                  onChange={handleChange}
                  placeholder="123"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: errors.number ? '1px solid #ef4444' : '1px solid rgba(212,165,116,0.2)',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
                {errors.number && <p style={{ color: '#ef4444', fontSize: 11, margin: '4px 0 0' }}>{errors.number}</p>}
              </div>
            </div>

            {/* Bairro, Cidade, Estado */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                  Bairro *
                </label>
                <input
                  type="text"
                  name="neighborhood"
                  value={formData.neighborhood}
                  onChange={handleChange}
                  placeholder="Bairro"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: errors.neighborhood ? '1px solid #ef4444' : '1px solid rgba(212,165,116,0.2)',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
                {errors.neighborhood && <p style={{ color: '#ef4444', fontSize: 11, margin: '4px 0 0' }}>{errors.neighborhood}</p>}
              </div>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                  Cidade *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Cidade"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: errors.city ? '1px solid #ef4444' : '1px solid rgba(212,165,116,0.2)',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
                {errors.city && <p style={{ color: '#ef4444', fontSize: 11, margin: '4px 0 0' }}>{errors.city}</p>}
              </div>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                  Estado *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="SP"
                  maxLength={2}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: errors.state ? '1px solid #ef4444' : '1px solid rgba(212,165,116,0.2)',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    outline: 'none',
                    textTransform: 'uppercase'
                  }}
                />
                {errors.state && <p style={{ color: '#ef4444', fontSize: 11, margin: '4px 0 0' }}>{errors.state}</p>}
              </div>
            </div>

            {/* Complemento e Referência */}
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                Complemento
              </label>
              <input
                type="text"
                name="complement"
                value={formData.complement}
                onChange={handleChange}
                placeholder="Apto, Bloco, etc. (opcional)"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(212,165,116,0.2)',
                  borderRadius: 10,
                  color: '#fff',
                  fontSize: 14,
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D4A574', marginBottom: 8, fontWeight: 600 }}>
                <MessageSquare size={14} />
                Ponto de Referência
              </label>
              <input
                type="text"
                name="reference"
                value={formData.reference}
                onChange={handleChange}
                placeholder="Ex: Próximo ao mercado, casa azul, etc. (opcional)"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(212,165,116,0.2)',
                  borderRadius: 10,
                  color: '#fff',
                  fontSize: 14,
                  outline: 'none'
                }}
              />
            </div>
          </div>

          {/* Botão de Continuar */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '18px',
              marginTop: 32,
              background: loading ? 'rgba(212,165,116,0.3)' : 'linear-gradient(135deg, #D4A574, #C9A962)',
              border: 'none',
              borderRadius: 12,
              color: loading ? '#888' : '#0a0a0a',
              fontSize: 15,
              fontWeight: 900,
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              boxShadow: '0 8px 24px rgba(212,165,116,0.3)'
            }}
          >
            {loading ? (
              <>
                <div style={{
                  width: 18,
                  height: 18,
                  border: '2px solid rgba(0,0,0,0.2)',
                  borderTop: '2px solid #0a0a0a',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                Salvando dados...
              </>
            ) : (
              <>
                Continuar para Pagamento
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </>
            )}
          </button>

          <p style={{ fontSize: 11, color: '#888', textAlign: 'center', marginTop: 16 }}>
            Seus dados estão protegidos e serão usados apenas para o envio
          </p>
        </form>

        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  )
}
