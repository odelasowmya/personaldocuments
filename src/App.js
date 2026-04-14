import React, { useState, useEffect } from 'react';
import './App.css';
import DocumentCard from './components/DocumentCard';
import PersonSection from './components/PersonSection';
import HomeCard from './components/HomeCard';
import Login from './components/Login';
import { downloadDocument } from './utils/download';
import { organizeDocumentsByPerson, filterDocumentsByPerson } from './utils/organizeDocuments';
import { familyMembers } from './data/familyMembers';
import { allFamilyDocuments } from './data/allFamilyDocuments';

function App() {
    const [searchTerm, setSearchTerm] = useState('');
    const [organizedDocuments, setOrganizedDocuments] = useState({});
    const [selectedMember, setSelectedMember] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        setOrganizedDocuments(organizeDocumentsByPerson());
    }, []);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleDownload = (document) => {
        downloadDocument(document, selectedMember.name);
    };

    const handleMemberClick = (member) => {
        setSelectedMember(member);
    };

    const handleBackToHome = () => {
        setSelectedMember(null);
        setSearchTerm('');
    };

    const handleLogin = (user) => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setSelectedMember(null);
        setSearchTerm('');
    };

    const getFilteredDocuments = () => {
        if (!selectedMember) return {};
        
        const memberDocs = allFamilyDocuments[selectedMember.name] || [];
        
        if (searchTerm === '') {
            return { [selectedMember.name]: memberDocs };
        } else {
            const filtered = memberDocs.filter(doc => 
                doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doc.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
            return { [selectedMember.name]: filtered };
        }
    };

    const filteredDocs = getFilteredDocuments();
    const hasAnyDocuments = Object.values(filteredDocs).some(docs => docs.length > 0);

    // Show login page if not authenticated
    if (!isAuthenticated) {
        return <Login onLogin={handleLogin} />;
    }

    // Show home page with 6 cards
    if (!selectedMember) {
        return (
            <div className="container">
                <header className="header">
                    <button className="logout-btn" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt"></i> Logout
                    </button>
                    <h1><i className="fas fa-home"></i> Family Document Center</h1>
                    <p>Select a family member to view their documents</p>
                </header>

                <main className="main-content">
                    <div className="home-cards-grid">
                        {familyMembers.map(member => (
                            <HomeCard 
                                key={member.id}
                                title={member.name}
                                icon={member.icon}
                                color={member.color}
                                documentCount={member.documentCount}
                                onClick={() => handleMemberClick(member)}
                            />
                        ))}
                    </div>
                </main>

                <footer className="footer">
                    <p>&copy; 2024 Family Document Center. All rights reserved.</p>
                </footer>
            </div>
        );
    }

    // Show documents for selected member (only Sowmya has actual documents for now)
    return (
        <div className="container">
            <header className="header">
                <div className="header-buttons">
                    <button className="back-btn" onClick={handleBackToHome}>
                        <i className="fas fa-arrow-left"></i> Back to Home
                    </button>
                    <button className="logout-btn" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt"></i> Logout
                    </button>
                </div>
                <h1><i className="fas fa-file-download"></i> {selectedMember.name} Documents</h1>
                <p>{selectedMember.documentCount} documents available</p>
            </header>

            <main className="main-content">
                <>
                    <div className="search-container">
                        <input 
                            type="text" 
                            id="searchInput" 
                            placeholder="Search documents..."
                            value={searchTerm}
                            onChange={handleSearch}
                        />
                        <i className="fas fa-search"></i>
                    </div>

                    {hasAnyDocuments ? (
                        Object.entries(filteredDocs).map(([person, docs]) => (
                            docs.length > 0 && (
                                <PersonSection 
                                    key={person}
                                    person={person}
                                    documents={docs}
                                    onDownload={handleDownload}
                                />
                            )
                        ))
                    ) : (
                        <div className="no-results">
                            <i className="fas fa-search"></i>
                            <p>No documents found matching your search.</p>
                        </div>
                    )}
                </>
            </main>

            <footer className="footer">
                <p>&copy; 2024 Family Document Center. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
