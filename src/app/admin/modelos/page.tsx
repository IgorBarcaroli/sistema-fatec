import ModelosPage from "@/components/shared/ModelosPage"

export default function AdminModelosPage() {
    return (
        <ModelosPage
            showActions={true}
            canCreate={true}
            canEdit={true}
            canDelete={true}
            title="Modelos de Documentos"
            description="Gerencie todos os modelos de documentos do sistema"
        />
    )
}