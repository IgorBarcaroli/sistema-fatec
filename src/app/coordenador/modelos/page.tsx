import ModelosPage from "@/components/shared/ModelosPage"

export default function CoordModelosPage() {
    return (
        <ModelosPage 
            showActions={true}
            canCreate={true}
            canEdit={true}
            canDelete={true}
            title="Modelos de Documentos"
            description="Visualize e baixe os modelos de documentos disponíveis"
        />
    )
}
