# Database Configuration Guide

## Overview
This directory contains the separated database files for easy customization of quiz questions and answers. **Answer keys are now integrated directly into question objects** for simpler management.

## File Structure
```
src/database/
├── questionsTypeA.js    # Type A questions with integrated answer keys
├── questionsTypeB.js    # Type B questions with integrated answer keys
└── README.md           # This guide
```

## New Integrated Structure

Each question now includes its correct answer directly in the object:

```javascript
{
    id: 1,
    question: "Your question here?",
    options: ["Option A", "Option B", "Option C", "Option D", "Option E"],
    correctAnswer: 'A' // The correct answer letter
}
```

## Customization Guide

### 1. Adding New Questions

#### For Type A Questions (`questionsTypeA.js`):
```javascript
{
    id: 9,  // Increment the ID
    question: "Your new question here?",
    options: ["Option A", "Option B", "Option C", "Option D", "Option E"],
    correctAnswer: 'B' // Set the correct answer (A, B, C, D, or E)
}
```

#### For Type B Questions (`questionsTypeB.js`):
```javascript
{
    id: 9,  // Increment the ID
    question: "Your new question here?",
    options: ["Option A", "Option B", "Option C", "Option D", "Option E"],
    correctAnswer: 'C' // Set the correct answer (A, B, C, D, or E)
}
```

### 2. Modifying Existing Questions
- Edit the `question` text directly
- Modify the `options` array to change answer choices
- Update the `correctAnswer` to match the new correct option
- Keep the `id` unchanged to maintain consistency

### 3. Answer Options Reference
- **A** = First option (index 0)
- **B** = Second option (index 1)
- **C** = Third option (index 2)
- **D** = Fourth option (index 3)
- **E** = Fifth option (index 4)

## Usage Instructions

### Step 1: Edit Questions
1. Open the relevant question file (`questionsTypeA.js` or `questionsTypeB.js`)
2. Modify questions, options, and correct answers as needed
3. Save the file

### Step 2: Test Changes
1. Refresh the quiz to see changes
2. Verify correct answers are highlighted properly
3. Test navigation and functionality

## Best Practices

1. **Backup First**: Always backup your files before making changes
2. **Test Changes**: Test your quiz after modifications
3. **Consistent IDs**: Don't change question IDs unless necessary
4. **Clear Options**: Make sure answer options are clear and distinct
5. **Logical Flow**: Maintain logical question progression
6. **Correct Answers**: Double-check that `correctAnswer` matches the intended option

## Example Customization

### Adding a New Question to Type A:
```javascript
// In questionsTypeA.js, add to the array:
{
    id: 9,
    question: "Apakah saya sudah melaksanakan ibadah haji jika mampu?",
    options: ["Sudah", "Belum mampu", "Sedang menabung", "Belum dipikirkan", "Tidak berencana"],
    correctAnswer: 'A' // "Sudah" is the ideal answer
}
```

### Modifying an Existing Question:
```javascript
// Change question 1 in questionsTypeA.js:
{
    id: 1,
    question: "Apakah saya sudah melaksanakan sholat 5 waktu dengan konsisten?", // Modified question
    options: ["Selalu tepat waktu", "Sering tepat waktu", "Kadang-kadang", "Jarang", "Tidak pernah"], // Modified options
    correctAnswer: 'A' // Still the first option
}
```

## Advantages of Integrated Structure

1. **Simplified Management**: Question and answer are in one place
2. **Reduced Errors**: No risk of mismatched question IDs and answer keys
3. **Easier Editing**: Change question and answer together
4. **Better Organization**: Self-contained question objects
5. **Cleaner Code**: Less complex database structure

This integrated approach makes it even easier to:
- Add new questions without worrying about separate answer key files
- Modify existing questions and their answers in one location
- Maintain consistency between questions and correct answers
- Collaborate on content creation with less complexity