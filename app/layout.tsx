import './globals.css';
import { Urbanist } from 'next/font/google';
import Navbar from './components/Navbar/index';
import Footer from './components/Footer/index';
import CookieBanner from './components/CookieBanner';
import WhatsappButton from './components/WhatsappButton';


const urbanist = Urbanist({ subsets: ['latin'], display: 'optional', preload: false })

export const metadata = {
  metadataBase: new URL('https://service.coffee-boom.com.ua'),
  title: 'Ремонт кавоварок та встановлення вендингових автоматів у Києві | Coffee-Boom Сервіс',
  description: 'Ремонт кавоварок, професійних кавомашин та вендингових автоматів у Києві',
  other: {
    'google-site-verification': 'FMTLZq7FYZn8zobHMHdulE4h72OlgyxkEUwTV0lmYcs'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk">
      <body className={urbanist.className}>
        <Navbar />
        {children}
        <Footer />
        <WhatsappButton />
        <CookieBanner />
      </body>
    </html>
  )
}
