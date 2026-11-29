import HomeSuperacao from '@/src/views/HomeSuperacao'
import { CartProvider } from '@/src/context/CartContext'

export const metadata = {
  title: 'Superação — Gilberto de Souza',
  description: 'Uma história real de dor, fé, luta e vitória. O novo livro de Gilberto de Souza.',
  icons: { icon: '/favicon.ico' },
}

export default function SuperacaoPage() {
  return (
    <CartProvider>
      <HomeSuperacao />
    </CartProvider>
  )
}
