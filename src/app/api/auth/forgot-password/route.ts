import prisma from "@/lib/prisma"
import { sendEmail, generateResetPasswordEmail } from "@/lib/mailer"
import { NextResponse } from "next/server"
import crypto from "crypto"

export const dynamic = "force-dynamic"

export async function POST(request: Request) {
    try {
        const { email } = await request.json()

        if (!email) {
            return NextResponse.json({ error: "Email é obrigatório" }, { status: 400 })
        }

        // Verificar se o usuário existe
        const user = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
            include: { role: true }
        })

        if (!user) {
            // Por segurança, retornar sucesso mesmo se o email não existir
            return NextResponse.json({ 
                message: "Se o email estiver cadastrado, você receberá instruções para redefinir sua senha." 
            })
        }

        // Verificar se o usuário está ativo
        if (user.status !== "ativo") {
            return NextResponse.json({ 
                error: "Conta inativa. Entre em contato com o administrador." 
            }, { status: 400 })
        }

        // Invalidar tokens anteriores do usuário
        await prisma.passwordResetToken.updateMany({
            where: { 
                userId: user.id,
                used: false 
            },
            data: { used: true }
        })

        // Gerar novo token
        const token = crypto.randomBytes(32).toString('hex')
        const expiresAt = new Date(Date.now() + 60 * 60 * 1000) // 1 hora

        // Salvar token no banco
        await prisma.passwordResetToken.create({
            data: {
                userId: user.id,
                token,
                expiresAt
            }
        })

        // Gerar link de redefinição
        const resetLink = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/redefinir-senha?token=${token}`

        // Enviar email
        const emailContent = generateResetPasswordEmail(user.name, resetLink)
        
        const emailResult = await sendEmail({
            to: user.email,
            subject: emailContent.subject,
            html: emailContent.html
        })

        if (!emailResult.success) {
            console.error('Erro ao enviar email:', emailResult.error)
            return NextResponse.json({ 
                error: "Erro ao enviar email. Tente novamente mais tarde." 
            }, { status: 500 })
        }

        return NextResponse.json({ 
            message: "Se o email estiver cadastrado, você receberá instruções para redefinir sua senha." 
        })

    } catch (error) {
        console.error("[FORGOT_PASSWORD][POST]", error)
        return NextResponse.json({ 
            error: "Erro interno do servidor" 
        }, { status: 500 })
    }
}
