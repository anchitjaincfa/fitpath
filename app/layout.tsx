import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata={title:"FitPath — Know it fits before it ships",description:"Check every doorway, elevator, turn, and building rule before buying furniture."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
