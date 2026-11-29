"use client"
import { useState } from 'react'
/*
 * Compatibilidade temporária:
 * o Framer Motion está causando Invalid Hook Call neste projeto.
 * Estes componentes preservam o layout e ignoram somente as
 * propriedades específicas de animação.
 */
function CleanMotionProps({
  initial,
  animate,
  exit,
  whileInView,
  whileHover,
  whileTap,
  transition,
  viewport,
  variants,
  layout,
  layoutId,
  drag,
  dragConstraints,
  ...htmlProps
}) {
  return htmlProps
}

function MotionDiv(props) {
  return <div {...CleanMotionProps(props)} />
}

function MotionImg(props) {
  return <img {...CleanMotionProps(props)} />
}

function MotionSection(props) {
  return <section {...CleanMotionProps(props)} />
}

function MotionSpan(props) {
  return <span {...CleanMotionProps(props)} />
}

function MotionButton(props) {
  return <button {...CleanMotionProps(props)} />
}

const motion = {
  div: MotionDiv,
  img: MotionImg,
  section: MotionSection,
  span: MotionSpan,
  button: MotionButton,
}

import { ArrowRight, RotateCcw, Shield, Check } from 'lucide-react'
import AddToCartButton from '../components/AddToCartButton'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import HeroVideo from '../components/HeroVideo'
import FooterSuperacao from '../components/FooterSuperacao'
import ShippingCalculator from '../components/ShippingCalculator'
import ShippingDataModal from '../components/ShippingDataModal'

const AMAZON_PT_PHYSICAL_URL = 'https://www.amazon.com/dp/B0H9R8ZK7T'
const AMAZON_PT_EBOOK_URL = 'https://www.amazon.com.br/Supera%C3%A7%C3%A3o-futuro-hist%C3%B3ria-vit%C3%B3ria-Portuguese-ebook/dp/B0H9N93T5J'
const BARNES_URL = '#'

const CORES = {
  primaria: '#D4A574',
  primariaEscura: '#C9A962',
  secundaria: '#2C1810',
  background: '#0a0a0a',
  backgroundSecundario: '#111111',
  texto: '#FFFFFF',
  textoSecundario: '#B8C8E0',
  textoMuted: '#888888',
  destaque: '#FFB800',
  accent: '#A0522D'
}

export default function HomeSuperacao() {
  const [openFaq, setOpenFaq] = useState(null)
  const [showShippingModal, setShowShippingModal] = useState(false)
  const [selectedShipping, setSelectedShipping] = useState(null)
  const [orderId, setOrderId] = useState(null)

  
  const handleShippingSelect = (shipping) => {
    setSelectedShipping(shipping)
    setShowShippingModal(true)
  }

  const handleModalComplete = (newOrderId) => {
    setOrderId(newOrderId)
    setShowShippingModal(false)
    // Redirecionar para checkout Stripe
    window.location.href = `/superacao/checkout?orderId=${newOrderId}`
  }

  const faq = [
    { q: 'O livro é enviado para todo o Brasil?', a: 'Sim! Embalamos com cuidado e enviamos pelos Correios (PAC ou SEDEX) para qualquer endereço do país. Você recebe o código de rastreamento por e-mail.' },
    { q: 'Como recebo o eBook digital?', a: 'Imediatamente após a confirmação do pagamento, você recebe um e-mail com um link exclusivo e seguro para baixar o arquivo PDF do livro.' },
    { q: 'Tem versão em áudio (audiobook)?', a: 'Para este lançamento, o "Superação" está disponível apenas no formato físico e eBook (PDF). O foco é na leitura e reflexão profunda.' },
    { q: 'E se eu não gostar do livro?', a: 'Oferecemos garantia incondicional de 14 dias. Se não sentir que o livro agregou valor à sua jornada, devolvemos 100% do seu dinheiro.' },
    { q: 'O livro estará disponível em outros idiomas?', a: 'Por enquanto, o lançamento é exclusivo em Português. Estamos avaliando a demanda para futuras traduções.' }
  ]

  return (
    <div style={{ backgroundColor: CORES.background, color: CORES.texto, minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
      <HeroVideo />

      <section style={{ background: '#EDE6DA', padding: '70px 6vw', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(240px, 380px) 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: 13, letterSpacing: 2, color: '#8a6a4a', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Tudo mudou...</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(26px, 3vw, 38px)', color: '#1a1410', fontWeight: 900, lineHeight: 1.15, marginBottom: 14 }}>EM UM ÚNICO DIA.</h2>
            <p style={{ fontSize: 15, color: '#4a4038', lineHeight: 1.7, maxWidth: 320 }}>Passei onze anos construindo uma família. Um telefonema mudou tudo.</p>
          </div>

          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {[
                { img: '/superacao/timeline/sonhos.jpg', label: 'SONHOS' },
                { img: '/superacao/timeline/casamento.jpg', label: 'CASAMENTO' },
                { img: '/superacao/timeline/familia.jpg', label: 'FAMÍLIA' },
                { img: '/superacao/timeline/traicao.jpg', label: 'A TRAIÇÃO' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  style={{ textAlign: 'center' }}
                >
                  <div style={{
                    aspectRatio: '1 / 1',
                    borderRadius: 12,
                    overflow: 'hidden',
                    border: i === 3 ? '2px solid #C9A24E' : '1px solid rgba(0,0,0,0.08)',
                    boxShadow: i === 3 ? '0 8px 24px rgba(201,162,78,0.35)' : '0 4px 12px rgba(0,0,0,0.08)',
                  }}>
                    <img src={item.img} alt={item.label} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <span style={{ display: 'block', marginTop: 10, fontSize: 10, letterSpacing: 1.5, fontWeight: 800, color: i === 3 ? '#a0522d' : '#8a7a68' }}>{item.label}</span>
                </motion.div>
              ))}
            </div>

            <div style={{ position: 'relative', marginTop: 20, height: 2 }}>
              <div style={{ position: 'absolute', top: 0, left: '12.5%', right: '12.5%', height: 2, background: 'rgba(0,0,0,0.12)' }} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', position: 'relative' }}>
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'center' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: i === 3 ? '#a0522d' : 'rgba(0,0,0,0.25)', transform: 'translateY(-3px)' }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 6vw 100px', background: `linear-gradient(180deg, ${CORES.background} 0%, ${CORES.backgroundSecundario} 100%)` }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <span style={{ fontSize: 11, letterSpacing: 4, color: CORES.primaria, fontWeight: 800, textTransform: 'uppercase', display: 'block', marginBottom: 16 }}>A Transformação</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px, 4vw, 48px)', color: CORES.texto, fontWeight: 900 }}>Arraste e veja a diferença</h2>
        </div>
        <BeforeAfterSlider />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40, marginTop: 60, maxWidth: 900, margin: '60px auto 0' }}>
          <div>
            <h3 style={{ fontSize: 24, fontWeight: 900, color: CORES.textoMuted, marginBottom: 24, textAlign: 'center', textTransform: 'uppercase', letterSpacing: 2 }}>ANTES</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {['Sem direção', 'Preso ao passado', 'Culpa', 'Tristeza', 'Medo', 'Desistência'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'rgba(136,136,136,0.08)', borderRadius: 8, border: '1px solid rgba(136,136,136,0.15)' }}>
                  <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(136,136,136,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={CORES.textoMuted} strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  </div>
                  <span style={{ fontSize: 15, color: CORES.textoMuted, fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: 24, fontWeight: 900, color: CORES.primaria, marginBottom: 24, textAlign: 'center', textTransform: 'uppercase', letterSpacing: 2 }}>DEPOIS</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {['Paz', 'Propósito', 'Fé', 'Confiança', 'Força', 'Recomeço'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'rgba(212,165,116,0.08)', borderRadius: 8, border: '1px solid rgba(212,165,116,0.2)' }}>
                  <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(212,165,116,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={CORES.primaria} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <span style={{ fontSize: 15, color: CORES.primaria, fontWeight: 600 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: CORES.background, padding: '100px 6vw', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px, 3.2vw, 38px)', fontWeight: 900, lineHeight: 1.3, marginBottom: 56 }}>
            <span style={{ color: CORES.texto }}>A PIOR PARTE NÃO FOI PERDÊ-LA.</span><br />
            <span style={{ color: CORES.primaria, fontStyle: 'italic', fontWeight: 400 }}>A PIOR PARTE FOI PERDER A MIM MESMO.</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 16, marginBottom: 40 }}>
            {[
              { label: 'Você parou de dormir.', path: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' },
              { label: 'Você parou de comer.', path: 'M3 2v7c0 1.1.9 2 2 2h1a2 2 0 0 0 2-2V2M8 2v20M17 2v7a2 2 0 0 1-2 2h-1M17 2v20M12 2v20' },
              { label: 'Você vivia no celular.', path: 'M17 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM12 18h.01' },
              { label: 'Você se culpava.', path: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' },
              { label: 'Você implorava por respostas.', path: 'M9 12h6M12 9v6M12 3a9 9 0 1 0 9 9' },
              { label: 'Você se perdia de si mesmo.', path: 'M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5z' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{
                  background: CORES.backgroundSecundario,
                  border: '1px solid rgba(212,165,116,0.1)',
                  borderRadius: 12,
                  padding: '28px 16px',
                }}
              >
                <div style={{
                  width: 42, height: 42, borderRadius: '50%',
                  background: 'rgba(212,165,116,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px',
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={CORES.primaria} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.path} />
                  </svg>
                </div>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', lineHeight: 1.5, fontWeight: 500 }}>{item.label}</span>
              </motion.div>
            ))}
          </div>

          <p style={{ fontSize: 13, letterSpacing: 1, color: CORES.textoMuted, textTransform: 'uppercase', fontStyle: 'italic' }}>Eu estive aí. Eu sei como é.</p>
        </div>
      </section>

      <section style={{ background: '#0d0f14', padding: '110px 6vw' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: 11, letterSpacing: 3, color: CORES.primaria, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 14 }}>Não é um método. É a minha história.</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(26px, 3.5vw, 44px)', color: CORES.texto, fontWeight: 900, marginBottom: 16 }}>Os 3 momentos que eu vivi</h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', maxWidth: 560, margin: '0 auto 64px', lineHeight: 1.7 }}>Não escrevo como quem ensina um caminho pronto. Escrevo como quem passou por cada um desses momentos e conseguiu atravessar.</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 32 }}>
            {[
              { n: '01', titulo: 'Quando o chão sumiu', texto: 'Os primeiros dias depois da traição, tentando simplesmente continuar respirando.' },
              { n: '02', titulo: 'Quando eu me libertei', texto: 'O momento em que percebi que continuar dependendo de quem me destruiu era escolher continuar sofrendo.' },
              { n: '03', titulo: 'Quando eu me reconheci de novo', texto: 'Reconstruir minha identidade, meu propósito e a versão de mim que eu queria ser.' },
            ].map((item, i) => (
              <motion.div
                key={item.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                style={{
                  background: 'rgba(212,165,116,0.04)',
                  border: '1px solid rgba(212,165,116,0.15)',
                  borderRadius: 16,
                  padding: '40px 28px',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 900, color: 'rgba(212,165,116,0.3)', display: 'block', marginBottom: 12 }}>{item.n}</span>
                <h3 style={{ fontSize: 19, fontWeight: 700, color: CORES.texto, marginBottom: 10 }}>{item.titulo}</h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>{item.texto}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ 
        position: 'relative',
        background: 'linear-gradient(180deg, #1a1410 0%, #0a0a0a 100%)', 
        padding: '120px 6vw',
        overflow: 'hidden'
      }}>
        {/* Efeito de luz dourada */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '5%',
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(212,165,116,0.1) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} />

        <div style={{ 
          maxWidth: 1100, 
          margin: '0 auto', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: 80, 
          alignItems: 'center',
          position: 'relative',
          zIndex: 2
        }}>
          {/* Capa do Livro */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <motion.img 
              src="/books/superacao/book-front-back.png" 
              alt="Capa do livro Superação — frente e verso" 
              initial={{ y: 40, opacity: 0, rotateY: -15 }} 
              whileInView={{ y: 0, opacity: 1, rotateY: 0 }} 
              transition={{ duration: 0.8, ease: "easeOut" }} 
              style={{ 
                width: 'min(560px, 100%)', 
                display: 'block', 
                filter: 'drop-shadow(0 50px 100px rgba(212,165,116,0.3))'
              }} 
            />
          </div>

          {/* Conteúdo */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 16px',
              background: 'rgba(212,165,116,0.1)',
              border: '1px solid rgba(212,165,116,0.2)',
              borderRadius: 999,
              marginBottom: 24
            }}>
              <div style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#D4A574',
                boxShadow: '0 0 10px rgba(212,165,116,0.8)'
              }} />
              <span style={{
                fontSize: 11,
                letterSpacing: 2,
                color: '#D4A574',
                fontWeight: 700,
                textTransform: 'uppercase'
              }}>
                Transformação Real
              </span>
            </div>

            <h2 style={{ 
              fontFamily: "'Playfair Display', serif", 
              fontSize: 'clamp(36px, 5vw, 56px)', 
              color: '#ffffff', 
              fontWeight: 900, 
              marginBottom: 20, 
              lineHeight: 1.1,
              letterSpacing: -0.5
            }}>
              O LIVRO QUE<br />
              <span style={{ 
                color: '#D4A574',
                fontStyle: 'italic',
                fontWeight: 400
              }}>
                SEPARA ESSES
              </span><br />
              DOIS HOMENS.
            </h2>

            <p style={{ 
              fontSize: 17, 
              color: 'rgba(255,255,255,0.7)', 
              lineHeight: 1.8, 
              marginBottom: 36,
              maxWidth: 500
            }}>
              Uma história real de dor, fé, luta e vitória.<br />
              Não é sobre um final feliz. É sobre um recomeço real.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 48 }}>
              {[
                { icon: '📖', text: 'História real — Nada de fantasia.', highlight: true },
                { icon: '🎯', text: 'Transformação — Direção para mudar de vida.', highlight: true },
                { icon: '✨', text: 'Fé e propósito — Força para seguir em frente.', highlight: true }
              ].map((item, i) => (
                <div key={i} style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  gap: 16,
                  padding: '14px 18px',
                  background: item.highlight ? 'rgba(212,165,116,0.06)' : 'transparent',
                  borderRadius: 10,
                  border: item.highlight ? '1px solid rgba(212,165,116,0.12)' : 'none',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ 
                    width: 28, 
                    height: 28, 
                    borderRadius: '50%', 
                    background: 'linear-gradient(135deg, #FFB800, #D4A574)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    flexShrink: 0,
                    boxShadow: '0 4px 12px rgba(255,184,0,0.3)'
                  }}>
                    <Check size={14} color="#0a0a0a" strokeWidth={3} />
                  </div>
                  <span style={{ 
                    fontSize: 15, 
                    color: item.highlight ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.6)', 
                    lineHeight: 1.6,
                    fontWeight: item.highlight ? 500 : 400
                  }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Botão Principal */}
            <div style={{ marginBottom: 16 }}>
              <button
            onClick={() => document.getElementById('comprar').scrollIntoView({ behavior: 'smooth' })}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              padding: '18px 36px',
              background: 'linear-gradient(135deg, #D4A574, #C9A962)',
              border: 'none',
              borderRadius: 12,
              color: '#0a0a0a',
              fontSize: 15,
              fontWeight: 900,
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(212,165,116,0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(212,165,116,0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(212,165,116,0.3)'
            }}
          >
            EU QUERO MINHA SUPERAÇÃO
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H7M17 7V17"/>
            </svg>
          </button>
<ShippingCalculator onSelectShipping={handleShippingSelect} />
            </div>
            
            <p style={{ 
              fontSize: 13, 
              color: 'rgba(255,255,255,0.5)', 
              textAlign: 'center',
              fontStyle: 'italic'
            }}>
              Quero transformar a minha história
            </p>

            {/* Badge de segurança */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
              marginTop: 28,
              paddingTop: 24,
              borderTop: '1px solid rgba(212,165,116,0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D4A574" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                Compra segura
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D4A574" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13"/>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/>
                  <circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
                Envio para todo Brasil
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: CORES.backgroundSecundario, padding: '110px 6vw' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <span style={{ fontSize: 11, letterSpacing: 3, color: CORES.primaria, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 14 }}>Sobre o Autor</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(26px, 3.5vw, 42px)', color: CORES.texto, fontWeight: 900, marginBottom: 18, lineHeight: 1.25 }}>Por que você pode confiar em mim?</h2>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', maxWidth: 560, margin: '0 auto', lineHeight: 1.8 }}>
              Eu não escrevi este livro porque me tornei bem-sucedido.<br />Eu escrevi porque quase não sobrevivi.
            </p>
          </div>

          <div style={{ position: 'relative', overflowX: 'auto', paddingBottom: 12 }}>
            <div style={{ display: 'flex', minWidth: 700, gap: 0, position: 'relative' }}>
              <div style={{ position: 'absolute', top: 20, left: '6%', right: '6%', height: 1, background: 'rgba(212,165,116,0.2)' }} />
              {[
                { ano: '2004', texto: 'Conheci o amor da minha vida' },
                { ano: '2010', texto: 'Casamento e novos sonhos' },
                { ano: '2014', texto: 'Nossos filhos chegaram' },
                { ano: '2016', texto: 'A traição destruiu tudo' },
                { ano: '2018', texto: 'Fundo do poço. Deus começou a me levantar' },
                { ano: '2020', texto: 'Reconstruí minha vida' },
                { ano: '2022', texto: 'Escrevi este livro pra ajudar' },
              ].map((item, i) => (
                <motion.div
                  key={item.ano}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  style={{ flex: 1, textAlign: 'center', padding: '0 10px', position: 'relative' }}
                >
                  <div style={{
                    width: 12, height: 12, borderRadius: '50%',
                    background: CORES.primaria, margin: '0 auto 14px',
                    boxShadow: '0 0 10px rgba(212,165,116,0.6)',
                    position: 'relative', zIndex: 2,
                  }} />
                  <span style={{ display: 'block', fontSize: 13, fontWeight: 800, color: CORES.primaria, marginBottom: 6 }}>{item.ano}</span>
                  <span style={{ display: 'block', fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{item.texto}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: CORES.background, padding: '110px 6vw' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(240px, 340px) 1fr', gap: 64, alignItems: 'center' }}>
          <motion.img
            src="/books/superacao/book-front-back.png"
            alt="Capa do livro Superação"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            style={{ width: '100%', display: 'block', filter: 'drop-shadow(0 30px 60px rgba(212,165,116,0.25))' }}
          />
          <div>
            <span style={{ fontSize: 11, letterSpacing: 3, color: CORES.primaria, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 14 }}>O Livro</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px, 3vw, 36px)', color: CORES.texto, fontWeight: 900, marginBottom: 32, lineHeight: 1.25 }}>Dentro dele, você vai descobrir</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {[
                'Por que a traição causa tanta dor (e como seu cérebro reage)',
                'O que fazer nas primeiras 72 horas',
                'Como parar de checar o celular e as redes sociais dela',
                'Como reconstruir sua autoestima e confiança',
                'O mapa completo para se tornar irreconhecível',
                'Por que você não precisa de respostas para seguir em frente',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg, #FFB800, #D4A574)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                    <Check size={13} color="#0a0a0a" strokeWidth={3} />
                  </div>
                  <span style={{ fontSize: 15, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: CORES.backgroundSecundario, padding: '100px 6vw' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(22px, 2.6vw, 32px)', color: CORES.texto, fontWeight: 900, textAlign: 'center', marginBottom: 56 }}>Histórias reais de homens reais</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {[
              { nome: 'Marcos, 34', frase: 'Esse livro me salvou de fazer coisas que eu ia me arrepender pra sempre.' },
              { nome: 'André, 29', frase: 'Finalmente consegui dormir de novo depois de meses.' },
              { nome: 'Paulo, 41', frase: 'Hoje eu sou um homem novo. Com propósito, fé e paz.' },
            ].map((item, i) => (
              <motion.div
                key={item.nome}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  position: 'relative',
                  aspectRatio: '4 / 5',
                  borderRadius: 14,
                  overflow: 'hidden',
                  background: 'linear-gradient(180deg, rgba(212,165,116,0.1) 0%, #1a1410 100%)',
                  border: '1px solid rgba(212,165,116,0.12)',
                  display: 'flex', alignItems: 'flex-end',
                  padding: 20,
                }}
              >
                <div style={{
                  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                  width: 52, height: 52, borderRadius: '50%',
                  background: 'rgba(212,165,116,0.9)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#0a0a0a"><polygon points="6 4 20 12 6 20" /></svg>
                </div>
                <div>
                  <p style={{ fontSize: 14, color: '#fff', lineHeight: 1.5, marginBottom: 8, fontStyle: 'italic' }}>"{item.frase}"</p>
                  <span style={{ fontSize: 12, color: CORES.primaria, fontWeight: 700 }}>— {item.nome}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ position: 'relative', background: 'linear-gradient(180deg, #111111 0%, #1a1410 50%, #0a0a0a 100%)', padding: '120px 6vw', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(212,165,116,0.08) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(255,184,0,0.06) 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '8px 20px', background: 'rgba(212,165,116,0.08)', border: '1px solid rgba(212,165,116,0.15)', borderRadius: 999, marginBottom: 24 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: CORES.primaria, boxShadow: '0 0 12px rgba(212,165,116,0.6)' }} />
              <span style={{ fontSize: 11, letterSpacing: 3, color: CORES.primaria, fontWeight: 700, textTransform: 'uppercase' }}>Escolha Onde Comprar</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px, 4.5vw, 56px)', color: CORES.texto, fontWeight: 700, lineHeight: 1.1, marginBottom: 16 }}>
              Disponível nas<br /><span style={{ color: CORES.primaria, fontStyle: 'italic', fontWeight: 400 }}>principais plataformas</span>
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', maxWidth: 500, margin: '0 auto', lineHeight: 1.6 }}>Escolha o formato ideal para você e comece sua transformação hoje</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, alignItems: 'stretch' }}>
            <div style={{ position: 'relative', background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid rgba(212,165,116,0.12)', borderRadius: 20, padding: '48px 32px', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', overflow: 'hidden' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.borderColor = 'rgba(212,165,116,0.3)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(212,165,116,0.15)' }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(212,165,116,0.12)'; e.currentTarget.style.boxShadow = 'none' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,165,116,0.4), transparent)' }} />
              <div style={{ background: '#fff', borderRadius: 12, padding: '14px 18px', marginBottom: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
                <img src="/retailer-logos/amazon.png" alt="Amazon" style={{ height: 32, width: 'auto', display: 'block' }} />
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: CORES.texto, fontSize: 24, fontWeight: 700, margin: '0 0 12px', letterSpacing: -0.5 }}>Livro Físico</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.7, marginBottom: 28, minHeight: 48 }}>Receba o livro impresso em casa com a qualidade e rapidez da Amazon</p>
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 42, fontWeight: 700, color: CORES.primaria, lineHeight: 1, letterSpacing: -1 }}>R$ 141,97</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 6 }}>+ frete calculado na finalização</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                {['Entrega rápida e segura', 'Frete grátis com Prime', 'Devolução facilitada'].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
                    <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(212,165,116,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={CORES.primaria} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>{item}
                  </div>
                ))}
              </div>
              <a href={AMAZON_PT_PHYSICAL_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '16px', borderRadius: 12, background: `linear-gradient(135deg, ${CORES.primaria}, ${CORES.primariaEscura})`, color: CORES.background, fontSize: 14, fontWeight: 700, textDecoration: 'none', transition: 'all 0.3s ease', boxShadow: '0 8px 24px rgba(212,165,116,0.25)' }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 32px rgba(212,165,116,0.4)' }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(212,165,116,0.25)' }}>
                Comprar na Amazon
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={CORES.background} strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
              </a>
            </div>

            <div style={{ position: 'relative', background: 'linear-gradient(180deg, rgba(212,165,116,0.08) 0%, rgba(255,255,255,0.02) 100%)', backdropFilter: 'blur(20px)', border: '1px solid rgba(212,165,116,0.25)', borderRadius: 20, padding: '48px 32px', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', overflow: 'visible', boxShadow: '0 20px 60px rgba(212,165,116,0.1)' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 30px 80px rgba(212,165,116,0.2)' }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(212,165,116,0.1)' }}>
              <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: `linear-gradient(135deg, ${CORES.destaque}, ${CORES.primaria})`, color: CORES.background, fontSize: 10, fontWeight: 800, padding: '6px 16px', borderRadius: 999, letterSpacing: 1.5, whiteSpace: 'nowrap', boxShadow: '0 8px 24px rgba(255,184,0,0.3)' }}>
                ACESSO IMEDIATO
              </div>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,184,0,0.6), transparent)' }} />
              <div style={{ background: 'rgba(212,165,116,0.15)', borderRadius: 12, padding: '14px 18px', marginBottom: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={CORES.primaria} strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: CORES.texto, fontSize: 24, fontWeight: 700, margin: '0 0 12px', letterSpacing: -0.5 }}>eBook Digital</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.7, marginBottom: 28, minHeight: 48 }}>Leia imediatamente no Kindle, tablet, celular ou computador</p>
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 42, fontWeight: 700, color: CORES.destaque, lineHeight: 1, letterSpacing: -1 }}>R$ 66,10</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 6 }}>download instantâneo</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                {['Download instantâneo', 'Leia em qualquer dispositivo', 'Sem frete'].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>
                    <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(255,184,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={CORES.destaque} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>{item}
                  </div>
                ))}
              </div>
              <a href={AMAZON_PT_EBOOK_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '16px', borderRadius: 12, background: `linear-gradient(135deg, ${CORES.destaque}, ${CORES.primaria})`, color: CORES.background, fontSize: 14, fontWeight: 700, textDecoration: 'none', transition: 'all 0.3s ease', boxShadow: '0 8px 24px rgba(255,184,0,0.3)' }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 32px rgba(255,184,0,0.5)' }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,184,0,0.3)' }}>
                Comprar eBook Agora
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={CORES.background} strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
              </a>
            </div>

            <div style={{ position: 'relative', background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '48px 32px', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', overflow: 'hidden', opacity: BARNES_URL === '#' ? 0.7 : 1 }}
              onMouseEnter={(e) => { if (BARNES_URL !== '#') { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)' } }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}>
              <div style={{ background: '#fff', borderRadius: 12, padding: '14px 18px', marginBottom: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
                <img src="/retailer-logos/barnes.png" alt="Barnes & Noble" style={{ height: 38, width: 'auto', display: 'block' }} />
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: CORES.texto, fontSize: 24, fontWeight: 700, margin: '0 0 12px', letterSpacing: -0.5 }}>Barnes & Noble</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.7, marginBottom: 28, minHeight: 48 }}>Compre o livro físico na maior rede de livrarias dos EUA</p>
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'rgba(255,255,255,0.4)', lineHeight: 1, letterSpacing: -1 }}>Em Breve</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                {['Livro físico premium', 'Retire em loja', 'Programa de fidelidade'].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
                    <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>{item}
                  </div>
                ))}
              </div>
              {BARNES_URL === '#' ? (
                <button disabled style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '16px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.4)', fontSize: 14, fontWeight: 700, border: '1px dashed rgba(255,255,255,0.15)', cursor: 'not-allowed' }}>
                  Em Breve
                </button>
              ) : (
                <a href={BARNES_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '16px', borderRadius: 12, background: '#fff', color: CORES.background, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>
                  Comprar na B&N
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={CORES.background} strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </a>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 60, padding: '24px', background: 'rgba(212,165,116,0.03)', border: '1px solid rgba(212,165,116,0.08)', borderRadius: 16, backdropFilter: 'blur(10px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, flexWrap: 'wrap', fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={CORES.primaria} strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Compra 100% segura
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={CORES.primaria} strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                Entrega garantida
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={CORES.primaria} strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                Suporte ao cliente
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: CORES.backgroundSecundario, padding: '80px 6vw' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 24 }}>
          <div style={{ width: 80, height: 80, background: 'rgba(212,165,116,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <RotateCcw size={36} color={CORES.primaria} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: CORES.texto, fontWeight: 900 }}>Garantia Incondicional de 14 Dias</h2>
          <p style={{ fontSize: 16, color: CORES.textoMuted, lineHeight: 1.7 }}>Eu confio tanto no poder transformador desta história que assumo todo o risco. Se em 14 dias você sentir que o livro não agregou valor, devolvemos 100% do seu investimento.</p>
        </div>
      </section>

      <section style={{ background: '#0d0f14', padding: '90px 6vw' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 40, alignItems: 'center', background: 'linear-gradient(135deg, rgba(212,165,116,0.06), rgba(255,255,255,0.02))', border: '1px solid rgba(212,165,116,0.15)', borderRadius: 20, padding: '40px 44px' }}>
          <div style={{ display: 'flex', gap: -10 }}>
            <img src="/books/superacao/book-front-back.png" alt="Kit Superação" style={{ width: 130, filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))' }} />
          </div>

          <div>
            <span style={{ fontSize: 11, letterSpacing: 2, color: CORES.primaria, fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Oferta Especial · Superação</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: CORES.texto, fontWeight: 900, marginBottom: 6 }}>Livro Físico + Digital + Bônus</h3>
            <div style={{ fontSize: 34, fontWeight: 900, color: CORES.destaque, marginBottom: 14 }}>R$ 66,10</div>
            <button
              onClick={() => document.getElementById('comprar').scrollIntoView({ behavior: 'smooth' })}
              className="sup-btn-primary"
              style={{ padding: '14px 32px', borderRadius: 10, fontSize: 14, fontWeight: 800, cursor: 'pointer' }}
            >
              QUERO MINHA SUPERAÇÃO →
            </button>
          </div>

          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', border: '2px solid ' + CORES.primaria, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 18, fontWeight: 900, color: CORES.primaria, lineHeight: 1 }}>14<br /><span style={{ fontSize: 8 }}>DIAS</span></span>
            </div>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', maxWidth: 100 }}>Garantia incondicional</span>
          </div>
        </div>
      </section>

      <section style={{ background: CORES.background, padding: '100px 6vw' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: CORES.texto, textAlign: 'center', marginBottom: 48, fontWeight: 900 }}>Perguntas Frequentes</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {faq.map((item, i) => (
              <div key={i} style={{ background: 'rgba(17,17,17,0.5)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, overflow: 'hidden' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', color: CORES.texto, fontSize: 15, fontWeight: 600, cursor: 'pointer', textAlign: 'left' }}>
                  {item.q}
                  <span style={{ color: CORES.primaria, fontSize: 24, transition: 'transform 0.3s', transform: openFaq === i ? 'rotate(45deg)' : 'none', flexShrink: 0 }}>+</span>
                </button>
                {openFaq === i && <div style={{ padding: '0 24px 24px', fontSize: 14, color: CORES.textoMuted, lineHeight: 1.7 }}>{item.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ background: '#050505', padding: '40px 6vw', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: '#444444', margin: 0 }}>© 2026 Gilberto de Souza · Todos os direitos reservados.</p>
        <p style={{ fontSize: 12, color: '#444444', margin: '8px 0 0' }}>Editora Suprema · Hortolândia – SP – Brasil</p>
      </footer>
      <FooterSuperacao />
      
      <ShippingDataModal
        isOpen={showShippingModal}
        onClose={() => {
          setShowShippingModal(false)
          setSelectedShipping(null)
        }}
        shipping={selectedShipping}
        onComplete={handleModalComplete}
      />
    </div>
  )
}
