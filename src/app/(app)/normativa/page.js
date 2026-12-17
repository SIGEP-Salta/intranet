import Header from "@/components/common/Header"
import DocumentsTable from "@/components/modules/normativa/DocumentsTable"

export const metadata = {
    title: 'Control',
}

const Posts = () => {
    return (
        <>
            <Header
                title="Normativa"
            />
            <DocumentsTable/>
        </>
    )
}
export default Posts