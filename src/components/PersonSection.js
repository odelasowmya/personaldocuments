import React from 'react';
import DocumentCard from './DocumentCard';

const PersonSection = ({ person, documents, onDownload }) => {
    const getPersonIcon = (personName) => {
        const iconMap = {
            'Sowmya': 'fa-user',
            'Family': 'fa-home'
        };
        return iconMap[personName] || 'fa-user';
    };

    const getPersonColor = (personName) => {
        const colorMap = {
            'Sowmya': '#667eea',
            'Family': '#43e97b'
        };
        return colorMap[personName] || '#667eea';
    };

    return (
        <div className="person-section">
            <div className="person-header" style={{ borderColor: getPersonColor(person) }}>
                <div className="person-info">
                    <div className="person-icon" style={{ background: getPersonColor(person) }}>
                        <i className={`fas ${getPersonIcon(person)}`}></i>
                    </div>
                    <div className="person-details">
                        <h2 className="person-name">{person}</h2>
                        <p className="document-count">{documents.length} documents</p>
                    </div>
                </div>
            </div>
            
            <div className="documents-grid">
                {documents.map(doc => (
                    <DocumentCard 
                        key={doc.id} 
                        document={doc} 
                        onDownload={onDownload}
                    />
                ))}
            </div>
        </div>
    );
};

export default PersonSection;
