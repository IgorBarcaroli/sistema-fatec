"use client"

import { useEffect, useState } from "react"

export interface DocumentModel {
    id: string
    name: string
    description?: string | null
    type: string
    version: string
    fileName?: string | null
    filePath?: string | null
    fileSize?: number | null
    mimeType?: string | null
    downloads: number
    status: string
    studentName: string
    course: string
    ra: string
    createdAt: string
    updatedAt: string
}

export function useDocuments() {
    const [documents, setDocuments] = useState<DocumentModel[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    const fetchDocuments = async () => {
        try {
            setLoading(true)
            setError(null)
            const res = await fetch("/api/documentos")
            if (!res.ok) throw new Error("Erro ao carregar documentos")
            const data = await res.json()
            setDocuments(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao carregar documentos")
        } finally {
            setLoading(false)
        }
    }

    const uploadDocument = async (payload: {
        name: string
        description?: string
        type: string
        version?: string
        file: File
        courseId?: string
        course?: string
    }) => {
        try {
            setError(null)
            const form = new FormData()
            form.append("name", payload.name)
            if (payload.description) form.append("description", payload.description)
            form.append("type", payload.type)
            if (payload.version) form.append("version", payload.version)
            form.append("file", payload.file)
            if (payload.courseId) form.append("courseId", payload.courseId)
            if (payload.course) form.append("course", payload.course)

            const res = await fetch("/api/documentos", { method: "POST", body: form })
            if (!res.ok) {
                const data = await res.json().catch(() => ({}))
                console.log("Erro ao enviar documento", data.error)
                throw new Error(data.error || "Erro ao enviar documento")
            }
            const created: DocumentModel = await res.json()
            setDocuments(prev => [created, ...prev])
            return created
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Erro ao enviar documento"
            console.log("Erro ao enviar documento", msg)
            setError(msg)
            throw err
        }
    }

    const updateDocument = async (id: string, payload: {
        name?: string
        description?: string
        type?: string
        version?: string
        file?: File
        courseId?: string | null
        course?: string | null
    }) => {
        try {
            setError(null)
            const form = new FormData()
            if (payload.name) form.append("name", payload.name)
            if (payload.description !== undefined) form.append("description", payload.description)
            if (payload.type) form.append("type", payload.type)
            if (payload.version) form.append("version", payload.version)
            if (payload.file) form.append("file", payload.file)
            if (payload.courseId !== undefined) form.append("courseId", payload.courseId || "")
            if (payload.course !== undefined) form.append("course", payload.course || "")

            const res = await fetch(`/api/documentos/${id}`, { method: "PATCH", body: form })
            if (!res.ok) {
                const data = await res.json().catch(() => ({}))
                throw new Error(data.error || "Erro ao atualizar documento")
            }
            const updated: DocumentModel = await res.json()
            setDocuments(prev => prev.map(d => d.id === id ? updated : d))
            return updated
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Erro ao atualizar documento"
            setError(msg)
            throw err
        }
    }

    const deleteDocument = async (id: string) => {
        try {
            setError(null)
            const res = await fetch(`/api/documentos/${id}`, { method: "DELETE" })
            if (!res.ok) {
                const data = await res.json().catch(() => ({}))
                throw new Error(data.error || "Erro ao excluir documento")
            }
            setDocuments(prev => prev.filter(d => d.id !== id))
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Erro ao excluir documento"
            setError(msg)
            throw err
        }
    }

    useEffect(() => {
        fetchDocuments()
    }, [])

    return { documents, loading, error, fetchDocuments, uploadDocument, updateDocument, deleteDocument }
}


