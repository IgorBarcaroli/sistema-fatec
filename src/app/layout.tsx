import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
    title: "Sistema de Controle de Estágio - FATEC",
    description: "Sistema integrado para gerenciamento de estágios supervisionados e equivalências da FATEC Franca",
    icons: {
        icon: "/assets/icons/favicon.ico",
        shortcut: "/assets/icons/favicon.ico",
        apple: ["/assets/icons/icon-192x192.png", "/assets/icons/icon-512x512.png"],
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="pt-BR">
            <body className={inter.className}>{children}</body>
        </html>
    )
}
