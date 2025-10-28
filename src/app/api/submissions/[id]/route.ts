import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { deleteFromS3 } from "@/lib/s3"

export const dynamic = "force-dynamic"

export async function GET(request: Request, { params }: { params: { id: string } }) {
    try {
        const getUser = requireAuth()
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

        const sub = await prisma.studentSubmission.findUnique({
            where: { id: params.id },
            include: { user: true, documentModel: true }
        })
        if (!sub) return NextResponse.json({ error: "Envio não encontrado" }, { status: 404 })

        const isStaff = ["admin", "coordenador", "supervisor"].includes(user.role)
        if (!isStaff && sub.userId !== user.id) {
            return NextResponse.json({ error: "Acesso negado" }, { status: 403 })
        }

        return NextResponse.json(sub)
    } catch (error) {
        console.error("[SUBMISSIONS_ID][GET]", error)
        return NextResponse.json({ error: "Erro ao buscar envio" }, { status: 500 })
    }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
    try {
        const getUser = requireAuth()
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

        const current = await prisma.studentSubmission.findUnique({ where: { id: params.id } })
        if (!current) return NextResponse.json({ error: "Envio não encontrado" }, { status: 404 })

        const isStaff = ["admin", "coordenador"].includes(user.role)
        if (!isStaff && current.userId !== user.id) {
            return NextResponse.json({ error: "Acesso negado" }, { status: 403 })
        }

        const body = await request.json()
        const { notes, status } = body

        const updateData: any = {}
        if (notes !== undefined) updateData.notes = notes || null
        if (status && isStaff) updateData.status = status // somente staff muda status

        const updated = await prisma.studentSubmission.update({ where: { id: params.id }, data: updateData })
        return NextResponse.json(updated)
    } catch (error) {
        console.error("[SUBMISSIONS_ID][PATCH]", error)
        return NextResponse.json({ error: "Erro ao atualizar envio" }, { status: 500 })
    }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
        const getUser = requireAuth()
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

        const current = await prisma.studentSubmission.findUnique({ where: { id: params.id } })
        if (!current) return NextResponse.json({ error: "Envio não encontrado" }, { status: 404 })

        const isStaff = ["admin", "coordenador"].includes(user.role)
        if (!isStaff && current.userId !== user.id) {
            return NextResponse.json({ error: "Acesso negado" }, { status: 403 })
        }

        if (current.filePath) {
            try {
                await deleteFromS3(current.filePath)
            } catch (error) {
                console.log("Arquivo não encontrado no S3 ou já removido")
            }
        }

        await prisma.studentSubmission.delete({ where: { id: params.id } })
        return NextResponse.json({ ok: true })
    } catch (error) {
        console.error("[SUBMISSIONS_ID][DELETE]", error)
        return NextResponse.json({ error: "Erro ao remover envio" }, { status: 500 })
    }
}


