import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
    try {
        const { id } = params
        const { viewed } = await request.json()

        if (typeof viewed !== "boolean") {
            return NextResponse.json({ error: "O campo 'viewed' deve ser um booleano." }, { status: 400 })
        }

        const updatedMessage = await prisma.contactMessage.update({
            where: { id },
            data: { viewed },
        })

        return NextResponse.json(updatedMessage)
    } catch (error) {
        console.error("Erro ao atualizar a mensagem:", error)
        return NextResponse.json({ error: "Ocorreu um erro ao atualizar a mensagem." }, { status: 500 })
    }
} 