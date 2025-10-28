"use client"

import { useState } from "react"
import { Trash2 } from "lucide-react"

interface DeleteConfirmationModalProps {
    onClose: () => void
    onConfirm: () => Promise<void>
}

export default function DeleteConfirmationModal({ onClose, onConfirm }: DeleteConfirmationModalProps) {
    const [loading, setLoading] = useState(false)

    const handleConfirm = async () => {
        setLoading(true)
        try {
            await onConfirm()
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                        <Trash2 className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="ml-4">
                        <h3 className="text-lg font-semibold text-slate-900">Confirmar Exclusão</h3>
                        <p className="text-sm text-slate-600">Esta ação não pode ser desfeita.</p>
                    </div>
                </div>
                
                <div className="mb-6">
                    <p className="text-slate-700">
                        Tem certeza que deseja excluir esta permissão? Esta ação removerá permanentemente 
                        a permissão do sistema e pode afetar os usuários que possuem esta permissão.
                    </p>
                </div>
                
                <div className="flex space-x-3">
                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="flex-1 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleConfirm}
                        disabled={loading}
                        className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                    >
                        {loading ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                Excluindo...
                            </>
                        ) : (
                            "Excluir"
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}
