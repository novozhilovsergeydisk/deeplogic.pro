# DevAgency Website

A modern, responsive website for a freelance web development and IT infrastructure agency.

## Features

- **Modern Design**: Clean, professional design with light/dark theme toggle
- **Responsive**: Fully responsive design that works on all devices
- **Interactive Calculator**: Cost estimation tool for web development projects
- **Portfolio Gallery**: Modal-based image gallery for showcasing work
- **Contact Form**: Functional contact form with validation
- **Smooth Animations**: Fade-in animations and smooth scrolling
- **Mobile Menu**: Burger menu for mobile navigation
- **Scroll to Top**: Convenient scroll-to-top button

## Services Offered

- Web Development (Websites, E-commerce, Information Systems)
- Server Infrastructure Setup (Linux: Debian, Ubuntu)
- Database Administration (PostgreSQL, MySQL, MariaDB)

## Tech Stack

- **Backend**: Node.js (vanilla, no frameworks)
- **Frontend**: HTML5, Tailwind CSS, Vanilla JavaScript
- **Server**: Custom Node.js HTTP server

## Installation & Running

1. Make sure you have Node.js installed (version 14+)
2. Clone or download the project files
3. Navigate to the project directory
4. Run the server:

```bash
npm start
# or
node server.js
```

5. Open your browser and go to `http://localhost:3000`

## Project Structure

```
/
├── server.js          # Node.js server
├── package.json       # Project dependencies and scripts
├── public/            # Static files
│   ├── index.html     # Main HTML file
│   ├── styles.css     # Custom CSS styles
│   ├── script.js      # JavaScript functionality
│   └── images/        # SVG illustrations
│       ├── web-dev.svg
│       ├── server.svg
│       └── database.svg
└── README.md          # This file
```

## Features Overview

### Theme Toggle
- Switch between light and dark themes
- Preference saved in localStorage
- Smooth transitions between themes

### Cost Calculator
- Interactive form to estimate project costs
- Considers: number of pages, design requirements, additional features
- Real-time cost calculation

### Portfolio
- Clickable portfolio items
- Modal popup with enlarged images
- Smooth animations

### Contact Form
- Form validation
- Loading states
- Success/error feedback

### Responsive Design
- Mobile-first approach
- Burger menu for mobile navigation
- Optimized layouts for all screen sizes

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

MIT License - feel free to use this project for your own purposes.