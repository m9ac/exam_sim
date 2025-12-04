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
