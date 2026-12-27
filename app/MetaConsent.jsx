'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const id = '4779852068947346'
const key = 'gilberto-meta-v1'
const pages = new Set(['/', '/en', '/es', '/link', '/links', '/o-livro', '/superacao'])
const copy = {
  pt: ['Usar cookies da Meta para medir visitas e personalizar anúncios no Facebook e Instagram? A Meta recebe a URL, o IP e identificadores do navegador.', 'Aceitar', 'Recusar', 'Cookies'],
  en: ['Allow Meta cookies to measure visits and personalize Facebook and Instagram ads? Meta receives the URL, IP address and browser identifiers.', 'Accept', 'Decline', 'Cookies'],
  es: ['¿Permitir cookies de Meta para medir visitas y personalizar anuncios en Facebook e Instagram? Meta recibe la URL, la IP e identificadores del navegador.', 'Aceptar', 'Rechazar', 'Cookies']
}

function track(path) {
  if (!window.fbq) {
    const fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments)
      else fbq.queue.push(arguments)
    }
    Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] })
    window.fbq = window._fbq = fbq
    fbq('set', 'autoConfig', false, id)
    fbq('init', id)
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(script)
  }
  const fbq = window.fbq
  fbq('consent', 'grant')
  fbq('trackSingle', id, 'PageView')
  if (!['/link', '/links'].includes(path)) fbq('trackSingle', id, 'ViewContent')
}

export default function MetaConsent({ lang }) {
  const path = usePathname()
  const [choice, setChoice] = useState(null)
  const [message, yes, no, settings] = copy[lang]
  useEffect(() => {
    try { setChoice(localStorage.getItem(key) || 'ask') }
    catch { setChoice('ask') }
  }, [])
  useEffect(() => {
    if (choice !== 'yes' || !pages.has(path)) return
    const url = new URL(location.href)
    if (url.hash || [...url.searchParams.keys()].some(k => !/^(utm_(source|medium|campaign|content|term)|fbclid)$/.test(k))) return
    if (navigator.globalPrivacyControl) return
    track(path)
    return () => window.fbq?.('consent', 'revoke')
  }, [choice, path])

  function save(value) {
    try { localStorage.setItem(key, value) } catch {}
    if (value === 'no') {
      for (const name of ['_fbp', '_fbc']) {
        for (const domain of ['', '; Domain=gilberto-souza.com', '; Domain=www.gilberto-souza.com']) {
          document.cookie = name + '=; Max-Age=0; Path=/' + domain
        }
      }
    }
    setChoice(value)
  }

  if (!choice || !pages.has(path)) return null
  const button = { padding:'8px 14px', color:'white', background:'#152843', border:'1px solid #adbbce', borderRadius:8, cursor:'pointer' }
  return <aside aria-label={settings} style={{ position:'fixed', zIndex:100000, bottom:12, left:12, maxWidth:'min(390px, 94vw)', font:'14px/1.45 system-ui', color:'white' }}>
    {choice === 'ask' ? <div style={{ padding:16, background:'#0b182c', borderRadius:12 }}>
      <p style={{ marginBottom:12 }}>{message}</p>
      <div style={{ display:'flex', gap:10 }}>
        <button style={button} onClick={() => save('yes')}>{yes}</button>
        <button style={button} onClick={() => save('no')}>{no}</button>
      </div>
    </div> : <button style={{ ...button, fontSize:12, padding:'4px 8px' }} onClick={() => setChoice('ask')}>{settings}</button>}
  </aside>
}
