import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const dynamic = "force-dynamic"

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { currentPassword, newPassword } = body

        // Verificar autenticação
        const authHeader = request.headers.get("authorization")
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return NextResponse.json({ error: "Token não fornecido" }, { status: 401 })
        }

        const token = authHeader.substring(7)
        const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-key"

        let decoded: any
        try {
            decoded = jwt.verify(token, JWT_SECRET)
        } catch (error) {
            return NextResponse.json({ error: "Token inválido" }, { status: 401 })
        }

        // Validações
        if (!currentPassword || !newPassword) {
            return NextResponse.json({ 
                error: "Senha atual e nova senha são obrigatórias" 
            }, { status: 400 })
        }

        if (newPassword.length < 6) {
            return NextResponse.json({ 
                error: "Nova senha deve ter pelo menos 6 caracteres" 
            }, { status: 400 })
        }

        // Buscar usuário
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId }
        })

        if (!user) {
            return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 })
        }

        // Verificar senha atual
        const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password)
        if (!isCurrentPasswordValid) {
            return NextResponse.json({ 
                error: "Senha atual incorreta" 
            }, { status: 400 })
        }

        // Hash da nova senha
        const hashedNewPassword = await bcrypt.hash(newPassword, 12)

        // Atualizar senha
        await prisma.user.update({
            where: { id: user.id },
            data: { password: hashedNewPassword }
        })

        return NextResponse.json({ message: "Senha alterada com sucesso" })
    } catch (error) {
        console.error("[AUTH_CHANGE_PASSWORD][POST]", error)
        return NextResponse.json({ error: "Erro ao alterar senha" }, { status: 500 })
    }
}
