import { useCallback, useEffect, useState } from "react"
import axios from "axios"

export const useDocuments = (initialPerPage = 50) => {
    const [documents, setDocuments] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        per_page: initialPerPage,
        total: 0,
    })

    const [filters, setFilters] = useState({
        search: "",
        document_type_id: "",
        document_topic_id: "",
        year: "",
    })

    const fetchDocuments = useCallback(async (page = 1) => {
        try {
            setLoading(true)
            setError(null)

            const { data } = await axios.get("/api/documents", {
                params: {
                    page,
                    per_page: pagination.per_page,
                    ...filters,
                },
            })

            setDocuments(data.data ?? [])

            setPagination({
                current_page: data.meta.current_page,
                last_page: data.meta.last_page,
                per_page: data.meta.per_page,
                total: data.meta.total,
            })

        } catch (err) {
            console.error("Error al obtener documentos:", err)
            setError(err)
            setDocuments([])
        } finally {
            setLoading(false)
        }
    }, [pagination.per_page, filters])

    useEffect(() => {
        fetchDocuments(1)
    }, [fetchDocuments])

    const changePage = (page) => {
        if (
            page < 1 ||
            page > pagination.last_page ||
            loading
        ) return

        fetchDocuments(page)
    }

    const updateFilters = (newFilters) => {
        setFilters((prev) => ({
            ...prev,
            ...newFilters,
        }))
    }

    return {
        documents,
        loading,
        error,
        pagination,
        filters,
        updateFilters,
        changePage,
        refresh: () => fetchDocuments(pagination.current_page),
    }
}