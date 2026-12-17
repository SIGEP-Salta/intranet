"use client"

import { AgGridReact } from "ag-grid-react"
import {
    AllCommunityModule,
    ModuleRegistry,
    themeQuartz,
} from "ag-grid-community"

import { useDocuments } from "@/hooks/useDocuments"

ModuleRegistry.registerModules([AllCommunityModule])

const DocumentsGrid = () => {
    const {
        documents,
        loading,
        pagination,
        changePage,
        filters,
        updateFilters,
    } = useDocuments(50)

    const columnDefs = [
        {
            headerName: "Tipo",
            field: "document_type.name",
            flex: 1,
        },
        {
            headerName: "Número",
            field: "number",
            width: 120,
        },
        {
            headerName: "Año",
            field: "year",
            width: 100,
        },
        {
            headerName: "Fecha",
            field: "date",
            width: 130,
        },
        {
            headerName: "Asunto",
            field: "subject",
            flex: 2,
            minWidth: 300,
        },
        {
            headerName: "Tema",
            field: "document_topic.name",
            flex: 1,
        },
    ]

    const defaultColDef = {
        sortable: false,
        resizable: true,
        filter: false,
    }

    return (
        <div className="space-y-4">

            <div className="flex items-center justify-between gap-4">
                <input
                    type="text"
                    placeholder="Buscar por asunto, número o año..."
                    value={filters.search}
                    onChange={(e) =>
                        updateFilters({ search: e.target.value })
                    }
                    className="h-10 w-full max-w-md rounded-md border px-3 text-sm"
                />

                <span className="text-sm text-muted-foreground whitespace-nowrap">
                    {pagination.total} documentos
                </span>
            </div>

            <AgGridReact
                theme={themeQuartz}
                rowData={documents}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                loading={loading}
                domLayout="autoHeight"
                animateRows
                suppressCellFocus
                getRowId={(params) => String(params.data.id)}
            />

            <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                    Página {pagination.current_page} de {pagination.last_page}
                </span>

                <div className="flex gap-2">
                    <button
                        onClick={() => changePage(pagination.current_page - 1)}
                        disabled={pagination.current_page <= 1 || loading}
                        className="rounded-md border px-3 py-2 text-sm disabled:opacity-50"
                    >
                        Anterior
                    </button>

                    <button
                        onClick={() => changePage(pagination.current_page + 1)}
                        disabled={
                            pagination.current_page >= pagination.last_page ||
                            loading
                        }
                        className="rounded-md border px-3 py-2 text-sm disabled:opacity-50"
                    >
                        Siguiente
                    </button>
                </div>
            </div>

        </div>
    )
}

export default DocumentsGrid