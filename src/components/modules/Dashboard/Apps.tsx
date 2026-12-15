'use client'

import { useEffect, useState } from 'react'
import axios from '@/lib/axios'
import App from './App'

interface AppItem {
    id: number
    name: string
    description: string
    url: string
    icon?: string
}

export default function Apps() {
    const [apps, setApps] = useState<AppItem[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let cancelled = false

        const fetchApps = async () => {
            try {
                const { data } = await axios.get('/api/v1/user')

                if (!cancelled) {
                    const userId = data.id

                    const response = await axios.get(
                        `/api/v1/users/${userId}?include_apps=1`
                    )

                    if (!cancelled) {
                        setApps(response.data.data?.apps ?? [])
                    }
                }
            } catch (error) {
                console.error('Error cargando Apps:', error)
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        fetchApps()

        return () => {
            cancelled = true
        }
    }, [])

    if (loading) return <p>Cargando aplicaciones...</p>

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-10 gap-4">
            {apps.map((app, i) => (
                <App
                    key={app.id}
                    url={app.url}
                    name={app.name}
                    description={app.description}
                    icon={app.icon}
                    colorIndex={i}
                />
            ))}
        </div>
    )
}