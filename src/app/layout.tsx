import type { Metadata } from 'next'; import './globals.css'; import './premium.css'; import './auth.css';
export const metadata: Metadata={title:'GoDev Finance — clareza para o seu dinheiro',description:'Painel financeiro pessoal'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
