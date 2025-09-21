# Quiz Database Management Guide

## 📁 New Modular Structure

The quiz application now uses separate database files for easier customization and maintenance:

```
quiz-mawas-diri/
├── quiz-standalone.html          # Main quiz application
└── src/database/                 # Database files
    ├── questionsTypeA.js         # Type A questions
    ├── questionsTypeB.js         # Type B questions
    ├── answerKeys.js             # Answer keys for both types
    └── README.md                 # Database customization guide
```

## 🎯 Benefits of Separated Databases

### ✅ **Easy Customization**
- Modify questions without touching the main code
- Add new questions independently
- Change answer keys separately
- Collaborate on content creation

### ✅ **Maintainable Structure**
- Clean separation of content and logic
- Each database file has a single responsibility
- Easy backup and version control of questions
- Multiple question sets can be created

### ✅ **Flexible Configuration**
- Switch between different question sets
- Create variations for different classes
- Easy translation to other languages
- Custom scoring systems

## 🛠 How to Customize

### 1. **Adding New Questions**

Edit `src/database/questionsTypeA.js`:
```javascript
{
    id: 9,  // Next available ID
    question: "Apakah saya sudah melaksanakan ibadah haji jika mampu?",
    options: ["Sudah", "Belum mampu", "Sedang menabung", "Belum dipikirkan", "Tidak berencana"]
}
```

### 2. **Setting Answer Keys**

Edit `src/database/answerKeys.js`:
```javascript
typeA: {
    // ... existing answers
    9: 'A'  // New question's correct answer
}
```

### 3. **Modifying Existing Questions**

Simply edit the question text or options in the respective database file:
```javascript
{
    id: 1,
    question: "Modified question text here?",
    options: ["New Option A", "New Option B", "New Option C", "New Option D", "New Option E"]
}
```

## 📋 Content Management Workflow

### For Teachers/Content Creators:
1. **Edit Questions**: Open the appropriate database file (`questionsTypeA.js` or `questionsTypeB.js`)
2. **Update Content**: Modify questions, options, and correct answers in one place
3. **Test**: Open the quiz to verify changes
4. **Backup**: Save your customized files

### For Developers:
1. **Structure**: Database files are automatically loaded
2. **Answer Keys**: Built dynamically from question objects
3. **Validation**: Questions and answers are always synchronized
4. **Extensions**: Easy to add new question types

## 🔧 Technical Implementation

### Database Loading
```javascript
// Main quiz file automatically loads:
window.questionsTypeA  // From questionsTypeA.js (includes correctAnswer)
window.questionsTypeB  // From questionsTypeB.js (includes correctAnswer)
// Answer keys are built automatically from question objects
```

### Integrated Structure
```javascript
const answerKeyDatabase = {
    typeA: {},
    typeB: {}
};

// Auto-built from question objects:
typeAQuestions.forEach(question => {
    answerKeyDatabase.typeA[question.id] = question.correctAnswer;
});
```

### Cross-Browser Compatibility
- Works in all modern browsers
- No external dependencies
- Lightweight and fast loading
- Offline functionality maintained

## 📝 Creating Custom Question Sets

### Step 1: Duplicate Database Files
```bash
cp questionsTypeA.js questionsTypeA_class7.js
cp questionsTypeB.js questionsTypeB_class7.js
```

### Step 2: Update Main HTML
```html
<!-- Change the script sources -->
<script src="src/database/questionsTypeA_class7.js"></script>
<script src="src/database/questionsTypeB_class7.js"></script>
```

### Step 3: Customize Content
Edit the duplicated files with class-specific questions and answers.

## 🚀 Advanced Features

### Multi-Language Support
Create language-specific database files:
- `questionsTypeA_en.js` (English with integrated answers)
- `questionsTypeA_id.js` (Indonesian with integrated answers)
- `questionsTypeA_ar.js` (Arabic with integrated answers)

### Dynamic Question Loading
Future enhancement possibilities:
- Load questions from external APIs
- Database-driven question management
- Real-time question updates
- Randomized question selection

### Analytics Integration
Track question performance:
- Most difficult questions
- Common wrong answers
- Student progress patterns
- Adaptive question selection

## 🔒 Best Practices

### Security
- Validate question IDs are unique
- Ensure correctAnswer values are valid (A, B, C, D, or E)
- Backup original files before editing

### Performance
- Keep question arrays reasonably sized
- Optimize for fast loading
- Minimize file sizes

### Maintenance
- Regular content reviews
- Verify answer accuracy
- Version control for question changes
- Document customization reasons

## 📞 Support

For questions about database customization:
1. Check the `src/database/README.md` for detailed examples
2. Test changes in a local environment first
3. Keep backups of working configurations
4. Document any custom modifications

This integrated approach makes the quiz system **even more streamlined and user-friendly** for content creators while maintaining all advanced features!