import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export const generatePDF = async (element: HTMLElement, fileName: string) => {
  try {
    // Create a temporary container with white background
    const tempContainer = document.createElement('div');
    tempContainer.style.position = 'fixed';
    tempContainer.style.left = '-9999px';
    tempContainer.style.backgroundColor = 'white';
    tempContainer.style.padding = '20px';
    
    // Clone the element
    const clone = element.cloneNode(true) as HTMLElement;
    
    // Force white background and black text
    clone.style.backgroundColor = 'white';
    clone.style.color = 'black';
    clone.style.maxWidth = '8.5in';
    clone.style.margin = '0 auto';
    
    // Remove any dark mode classes
    clone.classList.remove('dark');
    
    // Add the clone to the temporary container
    tempContainer.appendChild(clone);
    document.body.appendChild(tempContainer);
    
    // Convert to canvas with white background
    const canvas = await html2canvas(clone, {
      backgroundColor: '#ffffff',
      scale: 2, // Higher quality
      logging: false,
      useCORS: true,
    });
    
    // Create PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });
    
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    
    // Clean up
    document.body.removeChild(tempContainer);
    
    // Save the PDF
    pdf.save(fileName);
    
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};
