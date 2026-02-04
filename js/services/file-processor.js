/**
 * services/file-processor.js
 * Handles text extraction from various file formats (PDF, HTML, Docx).
 */

export const FileProcessor = {
    /**
     * Extract text from a uploaded file.
     * @param {File} file - The file object to process.
     * @returns {Promise<string>} - Extracted text content.
     */
    processFile: async (file) => {
        const fileType = file.name.split('.').pop().toLowerCase();

        try {
            let extractedText = '';

            if (fileType === 'pdf') {
                extractedText = await FileProcessor.extractPDF(file);
            } else if (fileType === 'html' || fileType === 'htm') {
                extractedText = await FileProcessor.extractHTML(file);
            } else if (fileType === 'doc' || fileType === 'docx') {
                extractedText = await FileProcessor.extractWord(file);
            } else {
                throw new Error('Unsupported file type. Please upload PDF, HTML, or Word documents.');
            }

            if (!extractedText) {
                throw new Error('No text could be extracted from the file.');
            }

            return extractedText;
        } catch (error) {
            console.error('File processing error:', error);
            throw error;
        }
    },

    extractPDF: async (file) => {
        try {
            // Ensure PDF.js worker is configured (loaded in index.html)
            if (typeof pdfjsLib !== 'undefined' && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
                pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            }

            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            let fullText = '';

            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                const pageText = textContent.items.map(item => item.str).join(' ');
                fullText += pageText + '\n\n';
            }

            return fullText.trim();
        } catch (error) {
            throw new Error('Failed to extract text from PDF. Please ensure the file is a valid PDF.');
        }
    },

    extractHTML: async (file) => {
        try {
            const text = await file.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(text, 'text/html');

            // Remove script and style tags
            doc.querySelectorAll('script, style, noscript').forEach(el => el.remove());

            // Get text content
            return doc.body.textContent.replace(/\s+/g, ' ').trim();
        } catch (error) {
            throw new Error('Failed to extract text from HTML file.');
        }
    },

    extractWord: async (file) => {
        try {
            const arrayBuffer = await file.arrayBuffer();
            const result = await mammoth.extractRawText({ arrayBuffer });
            return result.value.trim();
        } catch (error) {
            throw new Error('Failed to extract text from Word document. Please ensure the file is a valid .docx file.');
        }
    }
};
