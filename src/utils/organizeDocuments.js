import { documents } from '../data/documents';

export const organizeDocumentsByPerson = () => {
    const organized = {
        'Sowmya': []
    };

    documents.forEach(doc => {
        organized['Sowmya'].push(doc);
    });

    return organized;
};

export const filterDocumentsByPerson = (person, searchTerm = '') => {
    const organized = organizeDocumentsByPerson();
    const personDocs = organized[person] || [];

    if (searchTerm === '') {
        return personDocs;
    }

    return personDocs.filter(doc => 
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
};
