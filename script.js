// Document data
const documents = [
    {
        id: 1,
        name: 'Aadhaar Card',
        description: 'Official Aadhaar identification document',
        fileName: 'aadhaar_card.pdf',
        fileType: 'pdf',
        fileSize: '2.3 MB',
        category: 'identity',
        icon: 'fa-id-card'
    },
    {
        id: 2,
        name: 'PAN Card',
        description: 'Permanent Account Number card',
        fileName: 'pan_card.pdf',
        fileType: 'pdf',
        fileSize: '1.8 MB',
        category: 'identity',
        icon: 'fa-credit-card'
    },
    {
        id: 3,
        name: '10th Marksheet',
        description: 'Secondary school examination marksheet',
        fileName: '10th_marksheet.pdf',
        fileType: 'pdf',
        fileSize: '3.1 MB',
        category: 'education',
        icon: 'fa-graduation-cap'
    },
    {
        id: 4,
        name: '12th Marksheet',
        description: 'Higher secondary examination marksheet',
        fileName: '12th_marksheet.pdf',
        fileType: 'pdf',
        fileSize: '2.9 MB',
        category: 'education',
        icon: 'fa-graduation-cap'
    },
    {
        id: 5,
        name: 'Long Memo',
        description: 'Detailed memorandum document',
        fileName: 'long_memo.docx',
        fileType: 'doc',
        fileSize: '4.5 MB',
        category: 'official',
        icon: 'fa-file-alt'
    },
    {
        id: 6,
        name: 'Passport',
        description: 'Official passport document',
        fileName: 'passport.pdf',
        fileType: 'pdf',
        fileSize: '3.7 MB',
        category: 'identity',
        icon: 'fa-passport'
    },
    {
        id: 7,
        name: 'Driving License',
        description: 'Driving license document',
        fileName: 'driving_license.pdf',
        fileType: 'pdf',
        fileSize: '2.1 MB',
        category: 'identity',
        icon: 'fa-car'
    },
    {
        id: 8,
        name: 'Voter ID',
        description: 'Voter identification card',
        fileName: 'voter_id.pdf',
        fileType: 'pdf',
        fileSize: '1.9 MB',
        category: 'identity',
        icon: 'fa-vote-yea'
    },
    {
        id: 9,
        name: 'Birth Certificate',
        description: 'Official birth certificate',
        fileName: 'birth_certificate.pdf',
        fileType: 'pdf',
        fileSize: '2.4 MB',
        category: 'identity',
        icon: 'fa-baby'
    },
    {
        id: 10,
        name: 'Degree Certificate',
        description: 'Graduation degree certificate',
        fileName: 'degree_certificate.pdf',
        fileType: 'pdf',
        fileSize: '3.3 MB',
        category: 'education',
        icon: 'fa-university'
    },
    {
        id: 11,
        name: 'Experience Letter',
        description: 'Work experience certificate',
        fileName: 'experience_letter.docx',
        fileType: 'doc',
        fileSize: '2.8 MB',
        category: 'official',
        icon: 'fa-briefcase'
    },
    {
        id: 12,
        name: 'Salary Slip',
        description: 'Monthly salary statement',
        fileName: 'salary_slip.pdf',
        fileSize: '1.5 MB',
        category: 'official',
        icon: 'fa-money-check-alt'
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderDocuments(documents);
    setupSearch();
});

// Render documents to the grid
function renderDocuments(docsToRender) {
    const grid = document.getElementById('documentsGrid');
    const noResults = document.querySelector('.no-results');
    
    if (docsToRender.length === 0) {
        grid.innerHTML = '';
        if (!noResults) {
            const noResultsDiv = document.createElement('div');
            noResultsDiv.className = 'no-results';
            noResultsDiv.innerHTML = `
                <i class="fas fa-search"></i>
                <p>No documents found matching your search.</p>
            `;
            grid.appendChild(noResultsDiv);
        }
        return;
    }
    
    grid.innerHTML = docsToRender.map(doc => createDocumentCard(doc)).join('');
    
    // Add click handlers to document cards
    document.querySelectorAll('.document-card').forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger download if clicking on the download button
            if (!e.target.closest('.download-btn')) {
                const docId = parseInt(card.dataset.docId);
                downloadDocument(docId);
            }
        });
    });
    
    // Add click handlers to download buttons
    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const docId = parseInt(btn.dataset.docId);
            downloadDocument(docId);
        });
    });
}

// Create document card HTML
function createDocumentCard(doc) {
    const iconClass = getIconClass(doc.fileType);
    
    return `
        <div class="document-card" data-doc-id="${doc.id}">
            <button class="download-btn" data-doc-id="${doc.id}" title="Download ${doc.name}">
                <i class="fas fa-download"></i>
            </button>
            <div class="document-icon ${iconClass}">
                <i class="fas ${doc.icon}"></i>
            </div>
            <h3 class="document-title">${doc.name}</h3>
            <p class="document-description">${doc.description}</p>
            <div class="document-meta">
                <span class="document-size">
                    <i class="fas fa-file"></i>
                    ${doc.fileSize}
                </span>
                <span class="document-type">${doc.fileType}</span>
            </div>
        </div>
    `;
}

// Get icon class based on file type
function getIconClass(fileType) {
    const iconMap = {
        'pdf': 'pdf',
        'doc': 'doc',
        'docx': 'doc',
        'jpg': 'image',
        'jpeg': 'image',
        'png': 'image',
        'gif': 'image'
    };
    return iconMap[fileType] || 'default';
}

// Download document
function downloadDocument(docId) {
    const document = documents.find(doc => doc.id === docId);
    if (!document) return;
    
    // Create a temporary anchor element for download
    const link = document.createElement('a');
    link.href = `documents/${document.fileName}`;
    link.download = document.fileName;
    
    // For demo purposes, create a dummy file if it doesn't exist
    link.addEventListener('error', function() {
        createDummyFile(document);
    });
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show download feedback
    showDownloadFeedback(document.name);
}

// Create dummy file for demonstration
function createDummyFile(doc) {
    const content = `This is a dummy ${doc.name} file for demonstration purposes.\n\n` +
                   `Document Name: ${doc.name}\n` +
                   `Description: ${doc.description}\n` +
                   `File Type: ${doc.fileType}\n` +
                   `File Size: ${doc.fileSize}\n` +
                   `Created: ${new Date().toLocaleString()}\n\n` +
                   `This is a sample file to demonstrate the download functionality.`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = doc.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    window.URL.revokeObjectURL(url);
}

// Show download feedback
function showDownloadFeedback(docName) {
    // Create toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.3s ease;
    `;
    
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>Downloading ${docName}...</span>
    `;
    
    document.body.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        if (searchTerm === '') {
            renderDocuments(documents);
            return;
        }
        
        const filteredDocs = documents.filter(doc => 
            doc.name.toLowerCase().includes(searchTerm) ||
            doc.description.toLowerCase().includes(searchTerm) ||
            doc.category.toLowerCase().includes(searchTerm)
        );
        
        renderDocuments(filteredDocs);
    });
    
    // Add search on Enter key
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const searchTerm = e.target.value.toLowerCase();
            const filteredDocs = documents.filter(doc => 
                doc.name.toLowerCase().includes(searchTerm) ||
                doc.description.toLowerCase().includes(searchTerm) ||
                doc.category.toLowerCase().includes(searchTerm)
            );
            renderDocuments(filteredDocs);
        }
    });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
