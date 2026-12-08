import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"Mohammad Naushad Rain | Full Stack Software Developer",description:"Full stack developer focused on SaaS, ERP, REST APIs and production web applications."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className="scroll-smooth"><body>{children}</body></html>}
