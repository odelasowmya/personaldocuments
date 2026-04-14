import React from 'react';

const DocumentCard = ({ document, onDownload }) => {
    const getIconClass = (fileType) => {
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
    };

    const handleCardClick = (e) => {
        if (!e.target.closest('.download-btn')) {
            onDownload(document);
        }
    };

    const handleDownloadClick = (e) => {
        e.stopPropagation();
        onDownload(document);
    };

    return (
        <div className="document-card" onClick={handleCardClick}>
            <button 
                className="download-btn" 
                onClick={handleDownloadClick}
                title={`Download ${document.name}`}
            >
                <i className="fas fa-download"></i>
            </button>
            <div className={`document-icon ${getIconClass(document.fileType)}`}>
                <i className={`fas ${document.icon}`}></i>
            </div>
            <h3 className="document-title">{document.name}</h3>
            <p className="document-description">{document.description}</p>
            <div className="document-meta">
                <span className="document-size">
                    <i className="fas fa-file"></i>
                    {document.fileSize}
                </span>
                <span className="document-type">{document.fileType}</span>
            </div>
        </div>
    );
};

export default DocumentCard;
