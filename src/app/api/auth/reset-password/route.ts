import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"

export const dynamic = "force-dynamic"

export async function POST(request: Request) {
    try {
        const { token, password } = await request.json()

        if (!token || !password) {
            return NextResponse.json({ 
                error: "Token e nova senha são obrigatórios" 
            }, { status: 400 })
        }

        // Validar força da senha
        if (password.length < 6) {
            return NextResponse.json({ 
                error: "A senha deve ter pelo menos 6 caracteres" 
            }, { status: 400 })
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

        // Hash da nova senha
        const hashedPassword = await bcrypt.hash(password, 12)

        // Atualizar senha do usuário
        await prisma.user.update({
            where: { id: resetToken.userId },
            data: { 
                password: hashedPassword,
                updatedAt: new Date()
            }
        })

        // Marcar token como usado
        await prisma.passwordResetToken.update({
            where: { id: resetToken.id },
            data: { used: true }
        })

        // Invalidar todos os outros tokens do usuário
        await prisma.passwordResetToken.updateMany({
            where: { 
                userId: resetToken.userId,
                used: false,
                id: { not: resetToken.id }
            },
            data: { used: true }
        })

        return NextResponse.json({ 
            message: "Senha redefinida com sucesso! Você já pode fazer login com sua nova senha." 
        })

    } catch (error) {
        console.error("[RESET_PASSWORD][POST]", error)
        return NextResponse.json({ 
            error: "Erro interno do servidor" 
        }, { status: 500 })
    }
}
