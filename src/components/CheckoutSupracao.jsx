"use client"
import { useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { SUPRACAO_CONFIG, calcularFreteSupracao } from '@/src/lib/superacao-config'
import { Package, Shield, ChevronRight, Lock } from 'lucide-react'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)

function CheckoutFormSupracao({ cep, shipping, onClose }) {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setLoading(true)
    setError('')

    try {
      // Criar Payment Intent
      const response = await fetch('/api/stripe/payment-intent-superacao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: SUPRACAO_CONFIG.FISICO_PRECO * 100, // em centavos
          currency: 'brl',
          customerInfo: {
            name: formData.name,
            email: formData.email,
            whatsapp: formData.whatsapp
          },
          shipping: {
            cep,
            method: shipping.type,
            price: shipping.price
          }
        })
      })

      const data = await response.json()
      
      if (data.error) {
        setError(data.error)
        setLoading(false)
        return
      }

      // Confirmar pagamento
      const result = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/superacao/obrigado`,
          receipt_email: formData.email
        }
      })

      if (result.error) {
        setError(result.error.message)
      }
    } catch (err) {
      setError('Erro ao processar pagamento. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
      {/* Resumo do Pedido */}
      <div style={{ 
        background: 'rgba(212,165,116,0.05)', 
        border: '1px solid rgba(212,165,116,0.15)', 
        borderRadius: 12, 
        padding: 20, 
        marginBottom: 24 
      }}>
        <p style={{ fontSize: 12, color: '#D4A574', margin: '0 0 8px', fontWeight: 700, textTransform: 'uppercase' }}>
          Resumo do Pedido
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: '#B8C8E0' }}>Superação - Livro Físico</span>
          <span style={{ fontSize: 13, color: '#fff' }}>R$ {SUPRACAO_CONFIG.FISICO_PRECO.toFixed(2)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 13, color: '#888' }}>Frete ({shipping.type})</span>
          <span style={{ fontSize: 13, color: '#fff' }}>R$ {shipping.price.toFixed(2)}</span>
        </div>
        <div style={{ borderTop: '1px solid rgba(212,165,116,0.2)', paddingTop: 12, display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Total</span>
          <span style={{ fontSize: 24, fontWeight: 900, color: '#D4A574' }}>
            R$ {(SUPRACAO_CONFIG.FISICO_PRECO + shipping.price).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Dados do Cliente */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 13, color: '#B8C8E0', marginBottom: 6 }}>
            Nome completo *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            style={{
              width: '100%',
              padding: '12px 16px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8,
              color: '#fff',
              fontSize: 14
            }}
            placeholder="Seu nome completo"
            required
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 13, color: '#B8C8E0', marginBottom: 6 }}>
            Email *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={{
              width: '100%',
              padding: '12px 16px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8,
              color: '#fff',
              fontSize: 14
            }}
            placeholder="seu@email.com"
            required
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 13, color: '#B8C8E0', marginBottom: 6 }}>
            WhatsApp
          </label>
          <input
            type="tel"
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
            style={{
              width: '100%',
              padding: '12px 16px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8,
              color: '#fff',
              fontSize: 14
            }}
            placeholder="(00) 00000-0000"
          />
        </div>
      </div>

      {/* Stripe Payment Element */}
      <div style={{ marginBottom: 24 }}>
        <PaymentElement options={{
          layout: 'tabs',
          defaultValues: {
            billingDetails: {
              name: formData.name,
              email: formData.email
            }
          }
        }} />
      </div>

      {error && (
        <div style={{
          background: 'rgba(248,113,113,0.1)',
          border: '1px solid rgba(248,113,113,0.3)',
          borderRadius: 8,
          padding: 12,
          marginBottom: 16,
          color: '#f87171',
          fontSize: 13
        }}>
          {error}
        </div>
      )}

      {/* Botão de Pagamento */}
      <button
        type="submit"
        disabled={!stripe || loading}
        style={{
          width: '100%',
          padding: '16px',
          background: loading ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #D4A574, #C9A962)',
          border: 'none',
          borderRadius: 8,
          color: loading ? '#888' : '#0a0a0a',
          fontSize: 15,
          fontWeight: 900,
          cursor: loading ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8
        }}
      >
        {loading ? (
          <>
            <div style={{
              width: 16,
              height: 16,
              border: '2px solid rgba(0,0,0,0.2)',
              borderTop: '2px solid #0a0a0a',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }} />
            Processando...
          </>
        ) : (
          <>
            Pagar Agora
            <ChevronRight size={18} />
          </>
        )}
      </button>

      {/* Segurança */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 20,
        marginTop: 16,
        fontSize: 11,
        color: '#888'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Shield size={12} color="#D4A574" />
          Pagamento Seguro
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Lock size={12} color="#D4A574" />
          SSL Criptografado
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </form>
  )
}

export default function CheckoutSupracao({ isOpen, onClose, cep, shipping }) {
  if (!isOpen) return null

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.8)',
      backdropFilter: 'blur(8px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }}>
      <div style={{
        background: 'linear-gradient(160deg, #0a0a0a, #111111)',
        borderRadius: 16,
        maxWidth: 520,
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        border: '1px solid rgba(212,165,116,0.2)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.6)'
      }}>
        {/* Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid rgba(212,165,116,0.15)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: '#fff', margin: 0 }}>
              Checkout - Superação
            </h2>
            <p style={{ fontSize: 13, color: '#888', margin: '4px 0 0' }}>
              Complete sua compra com segurança
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#888',
              cursor: 'pointer',
              fontSize: 24,
              padding: 4
            }}
          >
            ×
          </button>
        </div>

        {/* Formulário */}
        <Elements stripe={stripePromise} options={{
          appearance: {
            theme: 'night',
            variables: {
              colorPrimary: '#D4A574',
              colorBackground: 'rgba(255,255,255,0.03)',
              colorText: '#ffffff',
              colorDanger: '#f87171',
              fontFamily: 'Inter, sans-serif'
            }
          }
        }}>
          <CheckoutFormSupracao cep={cep} shipping={shipping} onClose={onClose} />
        </Elements>
      </div>
    </div>
  )
}
