'use client';

import { PDFViewer, Document, Page, Text } from '@react-pdf/renderer';

import Header from "@/components/common/Header"


        

const MyDocument = () => (
    <>
        <Header
            title="Organigrama"
            description="Estructura SIGEP"
        />
        <PDFViewer 
            style={{ width: '100%', height: '90vh' }} 
            fileName="Organigrama"
            src="/assets/files/organigrama.pdf"
            className="w-full h-[85vh]"
        >
        </PDFViewer>
    </>
);

export default MyDocument