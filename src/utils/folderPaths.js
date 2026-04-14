export const getFolderPath = (personName) => {
    const folderMap = {
        'Sowmya': 'sowmya%20doc',
        'Accenture': 'accenture%20doc',
        'Mounika': 'mounika%20doc',
        'Mom': 'mom%20doc',
        'Dad': 'dad%20doc',
        'Home': 'home%20doc'
    };
    return folderMap[personName] || 'sowmya%20doc';
};
