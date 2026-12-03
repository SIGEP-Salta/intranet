import CursosGrid from "@/components/modules/capacitacion/CursosGrid"
import Header from "@/components/common/Header"
import PDFViewer from "@/components/PdfViewer"

export const metadata = {
    title: 'Control',
}

const Posts = () => {
    return (
        <>
            <Header
                title="Organigrama"
            />

            <PDFViewer file="/assets/organigrama.pdf" />
        </>
    )
}
export default Posts