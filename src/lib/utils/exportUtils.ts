import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export interface ExportColumn {
    header: string;
    key: string;
    width?: number;
}

/**
 * Export data to Excel file
 * @param data Array of data objects to export
 * @param columns Column definitions
 * @param fileName Name of the file (without extension)
 * @param sheetName Name of the worksheet
 */
export function exportToExcel<T>(
    data: T[],
    columns: ExportColumn[],
    fileName: string,
    sheetName: string = 'Sheet1'
): void {
    try {
        // Create worksheet
        const worksheet = XLSX.utils.json_to_sheet(data);

        // Set column widths
        const colWidths = columns.map(col => ({
            wch: col.width || Math.max(col.header.length, 15)
        }));

        worksheet['!cols'] = colWidths;

        // Create workbook
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

        // Export file
        XLSX.writeFile(workbook, `${fileName}.xlsx`);
    } catch (error) {
        console.error('Error exporting to Excel:', error);
        throw new Error('Failed to export to Excel');
    }
}

/**
 * Export data to PDF file
 * @param data Array of data objects to export
 * @param columns Column definitions
 * @param fileName Name of the file (without extension)
 * @param title Title of the report
 */
export function exportToPDF<T>(
    data: T[],
    columns: ExportColumn[],
    fileName: string,
    title: string = 'Relatório'
): void {
    try {
        // Create PDF document
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
        });

        // Add title
        doc.setFontSize(18);
        doc.text(title, doc.internal.pageSize.width / 2, 15, { align: 'center' });

        // Prepare data for table
        const headers = columns.map(col => col.header);
        const rows = data.map(item =>
            columns.map(col => {
                const value = (item as any)[col.key];
                // Format dates
                if (value instanceof Date) {
                    return value.toLocaleDateString();
                }
                return value ?? '';
            })
        );

        // Add table
        autoTable(doc, {
            head: [headers],
            body: rows,
            startY: 25,
            styles: {
                fontSize: 8,
                cellPadding: 2
            },
            headStyles: {
                fillColor: [22, 160, 133],
                textColor: 255
            },
            alternateRowStyles: {
                fillColor: [240, 240, 240]
            }
        });

        // Add page numbers
        const pageCount = (doc as any).getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(10);
            doc.text(
                `Página ${i} de ${pageCount}`,
                doc.internal.pageSize.width / 2,
                doc.internal.pageSize.height - 10,
                { align: 'center' }
            );
        }

        // Save file
        doc.save(`${fileName}.pdf`);
    } catch (error) {
        console.error('Error exporting to PDF:', error);
        throw new Error('Failed to export to PDF');
    }
}