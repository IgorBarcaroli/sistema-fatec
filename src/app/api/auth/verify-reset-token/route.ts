import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function POST(request: Request) {
    try {
        const { token } = await request.json()

        if (!token) {
            return NextResponse.json({ error: "Token é obrigatório" }, { status: 400 })
        }

        // Buscar token no banco
        const resetToken = await prisma.passwordResetToken.findUnique({
            where: { token },
            include: { user: true }
        })

        if (!resetToken) {
            return NextResponse.json({ 
                error: "Token inválido ou expirado" 
            }, { status: 400 })
        }

        // Verificar se o token já foi usado
        if (resetToken.used) {
            return NextResponse.json({ 
                error: "Token já foi utilizado" 
            }, { status: 400 })
        }

        // Verificar se o token expirou
        if (new Date() > resetToken.expiresAt) {
            return NextResponse.json({ 
                error: "Token expirado" 
            }, { status: 400 })
        }

        // Verificar se o usuário ainda está ativo
        if (resetToken.user.status !== "ativo") {
            return NextResponse.json({ 
                error: "Conta inativa" 
            }, { status: 400 })
        }

        return NextResponse.json({ 
            valid: true,
            user: {
                id: resetToken.user.id,
                name: resetToken.user.name,
                email: resetToken.user.email
            }
        })

    } catch (error) {
        console.error("[VERIFY_RESET_TOKEN][POST]", error)
        return NextResponse.json({ 
            error: "Erro interno do servidor" 
        }, { status: 500 })
    }
}
