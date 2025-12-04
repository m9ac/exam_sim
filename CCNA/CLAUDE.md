# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

CCNA Quiz Application - An interactive web-based quiz platform for practicing CCNA certification questions. The application features 25 multiple-choice questions covering various networking topics including subnetting, routing, switching, security, and more.

## Project Structure

```
├── server.js              # Express server running on port 3500
├── package.json           # Node.js dependencies
├── public/
│   ├── index.html        # Main HTML structure with Bootstrap
│   ├── styles.css        # Custom styling with brand colors
│   ├── quiz.js           # Quiz logic and scoring system
│   └── questions.js      # Question bank (25 questions)
```

## Development Commands

### Start the Application
```bash
npm start
```
Server runs at http://localhost:3500

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Install Dependencies
```bash
npm install
```

## Architecture

### Technology Stack
- **Backend**: Express.js server serving static files
- **Frontend**: Vanilla JavaScript, Bootstrap 5, HTML5/CSS3
- **Port**: 3500 (localhost)

### Brand Colors & Design
- **Brand Primary**: #E5A03B
- **Accent**: #BF6233
- **Backgrounds**: #F2F2F2 (dark/light), #FFFFFF (body)
- **Text**: #171723 (dark), #FFFFFF (light)
- **Links**: #BF6233
- **Fonts**: Montserrat (headings), Oxygen (body text)

### Quiz Features
- 25 multiple-choice questions (single and multiple answer types)
- At least 15% subnetting questions (5 out of 25)
- Real-time progress tracking
- Question navigator for jumping between questions
- Instant scoring with detailed results
- Performance feedback based on score percentage
- Question categories: subnetting, OSI, routing, switching, security, IP addressing, WAN, services, troubleshooting, management
- **Answer shuffling**: Each quiz session randomizes the order of answer choices to prevent memorization of positions

### Key Components

#### questions.js
Contains the question bank with structure:
- `id`: Unique question identifier
- `question`: Question text
- `type`: "single" or "multiple" answer
- `options`: Array of answer choices
- `correct`: Array of correct answer indices
- `category`: Question topic category

#### quiz.js
Handles all quiz logic:
- Question navigation and state management
- Answer tracking and validation
- Score calculation
- Results display with detailed breakdown
- Array comparison for multi-answer questions
- **Answer shuffling system**: Uses `optionMappings` array to track shuffled option positions while maintaining correct answer validation against original indices

#### styles.css
Custom styling that extends Bootstrap with brand identity and interactive elements like hover effects, selected states, and animations.

## Question Format Guidelines

When adding new questions:
- Maintain CCNA certification exam format
- Use realistic scenarios and terminology
- Include clear, unambiguous answer choices
- Ensure at least 15% focus on subnetting
- Mark type as "single" or "multiple"
- Provide correct answer indices in array format
- Assign appropriate category tags

## Development Workflow

### CSS/HTML Changes Protocol
When making CSS or HTML changes that affect the visual layout:
1. Make the necessary changes to `index.html` or `styles.css`
2. Kill the running server on port 3500: `lsof -ti:3500 | xargs kill -9`
3. Restart the server: `cd "/Users/micahcerasani/exam sim/CCNA" && npm start`
4. Test changes in browser at http://localhost:3500

## Recent Enhancements

### Admin Interface Replication (2025-12-04)
Copied admin interface (`admin.html` and `admin.js`) to all quiz applications for question management.

**Admin Interface URLs:**
- CCNA: http://localhost:3500/admin.html
- CompTIA A+ Core 1: http://localhost:3501/admin.html
- CompTIA Security+: http://localhost:3502/admin.html
- CompTIA Network+: http://localhost:3503/admin.html
- Cisco ENCORE 350-401: http://localhost:3504/admin.html
- CompTIA A+ Core 2: http://localhost:3505/admin.html

**Admin Features:**
- View all questions in the question bank
- Search and filter questions by category, type, or keyword
- Edit existing questions
- Add new questions
- Delete questions
- Export/import question data

**Note:** After copying admin files to other quizzes, restart all servers to ensure changes take effect:
```bash
# Kill all servers
lsof -ti:3501,3502,3503,3504,3505 | xargs kill -9

# Restart each quiz server
cd "/Users/micahcerasani/exam sim/CompTIA A+ Core 1" && npm start &
cd "/Users/micahcerasani/exam sim/SEC+" && npm start &
cd "/Users/micahcerasani/exam sim/NETWORK+" && npm start &
cd "/Users/micahcerasani/exam sim/ENCORE 350-401 v1.2" && npm start &
cd "/Users/micahcerasani/exam sim/CompTIA A+ Core 2" && npm start &
```

### UI Layout Improvements (2025-12-04)
Updated button layout on welcome screen for better visual organization:

**Changes Applied to All Quizzes:**
- CCNA
- CompTIA A+ Core 1
- CompTIA A+ Core 2
- NETWORK+
- ENCORE 350-401 v1.2
- SEC+

**Specific Changes:**
- **Topic Selection Header** (index.html): Moved "Select All" and "Deselect All" buttons to same line as "Select Exam Topics" label
  - Label remains left-aligned
  - Buttons aligned to the right using `d-flex justify-content-between align-items-center`
  - Removed `mb-0` from label to eliminate extra margin

- **Topic Selection Container** (index.html): Removed dashed border styling
  - Removed: `border: 2px dashed #F2F2F2;`
  - Removed: `border-radius: 10px;`
  - Kept: `min-height: 300px; padding: 15px;` for spacing and consistency

- **Quiz Start Buttons** (index.html): Placed "Start Quiz" and "Random Quiz" buttons on same line, centered
  - Used `d-flex justify-content-center gap-3` for horizontal layout with spacing
  - Both buttons on same visual level
  - Help text moved below buttons, centered
  - Maintains responsive behavior

### Answer Shuffling Implementation (2025-12-04)
Added randomization of answer choices to prevent position-based memorization:

**Changes made to `quiz.js`:**
1. Added `optionMappings` state variable to track shuffled answer positions
2. Modified `startQuiz()` function to generate shuffled mappings for each question on quiz initialization
3. Updated `displayOptions()` function to render options in shuffled order while maintaining original index references
4. Added mapping reset in `restartQuiz()` function to ensure new shuffling on each quiz attempt

**How it works:**
- When a quiz starts, each question's answer options are shuffled using the existing `shuffleArray()` function
- The mapping between shuffled display positions and original answer indices is stored in `optionMappings[questionIndex]`
- Options are displayed in shuffled order, but user selections are tracked using original indices
- Scoring remains accurate as it compares against original correct answer indices
- Each new quiz attempt generates a fresh shuffle, while navigation within a session maintains consistent order
