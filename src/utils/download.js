import { getFolderPath } from './folderPaths';

export const downloadDocument = (doc, personName = 'Sowmya') => {
    const folderPath = getFolderPath(personName);
    const link = document.createElement('a');
    link.href = `${folderPath}/${doc.fileName}`;
    link.download = doc.fileName;
    
    // Add error handling
    link.onerror = function() {
        createFallbackFile(doc);
    };
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Check if file exists by trying to load it
    fetch(`${folderPath}/${doc.fileName}`, { method: 'HEAD' })
        .then(response => {
            if (!response.ok) {
                createFallbackFile(doc);
            } else {
                showDownloadFeedback(doc.name);
            }
        })
        .catch(() => {
            createFallbackFile(doc);
        });
};

const createFallbackFile = (doc) => {
    const content = `This is a placeholder file for ${doc.name}\n\n` +
                   `Document Name: ${doc.name}\n` +
                   `Description: ${doc.description}\n` +
                   `File Type: ${doc.fileType}\n` +
                   `File Size: ${doc.fileSize}\n` +
                   `Category: ${doc.category}\n` +
                   `Created: ${new Date().toLocaleString()}\n\n` +
                   `Note: This is a generated placeholder file as the original file was not found.`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${doc.fileName.replace(/\.[^/.]+$/, "")}_placeholder.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    window.URL.revokeObjectURL(url);
    showDownloadFeedback(doc.name, ' (placeholder file created)');
};

export const showDownloadFeedback = (docName, message = '') => {
    // Create toast notification
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>Downloading ${docName}${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => {
            if (document.body.contains(toast)) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 3000);
};
