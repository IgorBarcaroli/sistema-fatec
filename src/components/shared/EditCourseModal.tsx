"use client"

import { useState, useEffect } from "react"
import { UpdateCourseData } from "@/hooks/useCourses"

interface EditCourseModalProps {
    course: any
    onClose: () => void
    onSubmit: (data: UpdateCourseData) => Promise<void>
}

export default function EditCourseModal({ 
    course,
    onClose, 
    onSubmit 
}: EditCourseModalProps) {
    const [formData, setFormData] = useState<UpdateCourseData>({
        name: "",
        code: "",
        duration: "",
        coordinator: "",
        status: "ativo"
    })
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (course) {
            setFormData({
                name: course.name,
                code: course.code,
                duration: course.duration,
                coordinator: course.coordinator,
                status: course.status
            })
        }
    }, [course])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!formData.name || !formData.code || !formData.duration || !formData.coordinator) {
            return
        }

        setLoading(true)
        try {
            await onSubmit(formData)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Editar Curso</h3>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Nome do Curso *
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Ex: Análise e Desenvolvimento de Sistemas"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Código do Curso *
                        </label>
                        <input
                            type="text"
                            value={formData.code}
                            onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Ex: ADS"
                            required
                            maxLength={10}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Duração *
                        </label>
                        <select 
                            value={formData.duration}
                            onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        >
                            <option value="">Selecione a duração</option>
                            <option value="4 semestres">4 semestres</option>
                            <option value="6 semestres">6 semestres</option>
                            <option value="8 semestres">8 semestres</option>
                        </select>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Coordenador *
                        </label>
                        <input
                            type="text"
                            value={formData.coordinator}
                            onChange={(e) => setFormData(prev => ({ ...prev, coordinator: e.target.value }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Ex: Prof. Maria Santos"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Status
                        </label>
                        <select 
                            value={formData.status}
                            onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="ativo">Ativo</option>
                            <option value="inativo">Inativo</option>
                        </select>
                    </div>
                </form>
                
                <div className="flex space-x-3 mt-6">
                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="flex-1 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading || !formData.name || !formData.code || !formData.duration || !formData.coordinator}
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                    >
                        {loading ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                Salvando...
                            </>
                        ) : (
                            "Salvar Alterações"
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}
