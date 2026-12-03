"use client";

import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import { useState } from "react";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
).toString();

interface PDFViewerProps {
    file: string;
}

export default function PDFViewer({ file }: PDFViewerProps) {
    const [numPages, setNumPages] = useState(0);
    const [pageNumber, setPageNumber] = useState(1);

    return (
        <div className="w-full space-y-4">
            <div className="flex items-center justify-between">
                <button
                    onClick={() => setPageNumber(p => Math.max(p - 1, 1))}
                    disabled={pageNumber <= 1}
                    className="px-4 py-2 rounded-lg bg-primary text-white disabled:opacity-40"
                >
                    Anterior
                </button>

                <span>
                    Página {pageNumber} de {numPages || "..."}
                </span>

                <button
                    onClick={() => setPageNumber(p => Math.min(p + 1, numPages))}
                    disabled={pageNumber >= numPages}
                    className="px-4 py-2 rounded-lg bg-primary text-white disabled:opacity-40"
                >
                    Siguiente
                </button>
            </div>

            <div className="flex justify-center bg-gray-100 rounded-xl p-4">
                <Document
                    file={file}
                    onLoadSuccess={({ numPages }) => setNumPages(numPages)}
                    loading="Cargando PDF..."
                    error="No se pudo cargar el documento."
                >
                    <Page
                        pageNumber={pageNumber}
                        width={800}
                    />
                </Document>
            </div>
        </div>
    );
}