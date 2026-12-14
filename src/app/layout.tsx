import type { Metadata, Viewport } from 'next'; import './globals.css'; import './premium.css'; import './auth.css'; import './brand.css'; import './bento.css'; import './modules.css';
export const metadata: Metadata={title:'GoDev Finance',description:'Clareza para cada entrada.',icons:{icon:'/icon.png',apple:'/apple-icon.png'}}; export const viewport:Viewport={themeColor:'#090612'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
