# Document Download Center

A modern, responsive web application for downloading various types of documents including identity cards, educational certificates, and official documents.

## Features

- **Modern UI Design**: Clean, gradient-based design with smooth animations
- **Document Categories**: Organized documents by categories (Identity, Education, Official)
- **Search Functionality**: Real-time search to find documents quickly
- **Download on Click**: Simply click any document card to download it
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Visual Feedback**: Toast notifications for download confirmations

## Document Types Included

### Identity Documents
- Aadhaar Card
- PAN Card
- Passport
- Driving License
- Voter ID
- Birth Certificate

### Educational Documents
- 10th Marksheet
- 12th Marksheet
- Degree Certificate

### Official Documents
- Long Memo
- Experience Letter
- Salary Slip

## File Structure

```
mydoc/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── documents/          # Document files folder
│   ├── aadhaar_card.pdf
│   ├── pan_card.pdf
│   ├── 10th_marksheet.pdf
│   ├── long_memo.docx
│   └── [other documents...]
└── README.md           # This file
```

## How to Use

1. Open `index.html` in a web browser
2. Browse through the available documents
3. Click on any document card to download it
4. Use the search bar to find specific documents
5. Click the download button on any card for direct download

## Adding New Documents

To add new documents:

1. Place the actual document file in the `documents/` folder
2. Add the document details to the `documents` array in `script.js`:

```javascript
{
    id: [unique_id],
    name: 'Document Name',
    description: 'Document description',
    fileName: 'filename.extension',
    fileType: 'pdf/doc/etc',
    fileSize: 'X.X MB',
    category: 'identity/education/official',
    icon: 'fa-icon-name'
}
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients and animations
- **JavaScript ES6**: Interactive functionality
- **Font Awesome**: Icons
- **Google Fonts**: Inter font family

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Notes

- The sample documents included are dummy files for demonstration purposes
- In a production environment, replace these with actual document files
- The application creates dummy files automatically if the actual files are not found
- All downloads are handled client-side for security and privacy
