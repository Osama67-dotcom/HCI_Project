# FunLearn Egypt

A comprehensive React-based learning management platform designed for educational institutions in Egypt. FunLearn provides multi-role support for students, parents, and teachers with features including personalized learning paths, progress tracking, puzzles, quizzes, stories, and interactive timelines.

## Project Description

FunLearn Egypt is a modern educational platform that serves three main user roles:

- **Child/Student Users**: Access personalized learning content, solve puzzles, take quizzes, read stories, track progress, and connect with friends
- **Parent Users**: Monitor their children's learning progress, manage parental controls, and set screen time restrictions
- **Teacher Users**: Create and manage assignments, assess student progress, and track class performance

### Key Features

- **Role-based Authentication**: Secure login and signup system for students, parents, and teachers
- **Child Dashboard**: Interactive learning hub with access to puzzles, quizzes, stories, and progress tracking
- **Parent Dashboard**: Monitor and manage children's educational activity and screen time
- **Teacher Dashboard**: Comprehensive classroom management with assignment creation and student assessment
- **Progress Analytics**: Visual progress tracking with timeline views and detailed performance metrics
- **Friend System**: Enable students to collaborate and learn together
- **Context-based State Management**: Efficient data management using React Context API

### Tech Stack

- **Frontend**: React 19.2.0
- **Router**: React Router DOM 7.9.5
- **Testing**: Jest and React Testing Library
- **Build Tool**: Create React App with React Scripts 5.0.1

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Git

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/funlearn-egypt.git
   cd funlearn-egypt
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Verify the installation**:
   ```bash
   npm test
   ```

### Project Structure

```
src/
├── pages/               # Application pages and components
│   ├── LoginPage.js
│   ├── SignUpPage.js
│   ├── ProfileSetupPage.js
│   ├── child/           # Student-specific pages
│   ├── parent/          # Parent-specific pages
│   └── teacher/         # Teacher-specific pages
├── context/             # React Context for state management
│   ├── AuthContext.js   # Authentication state
│   └── DataContext.js   # Application data state
├── styles/              # CSS stylesheets
├── data/                # Mock/dummy data
├── App.js               # Main app component
└── index.js             # Entry point
```

## Development

### Run the Development Server

Start the application in development mode:

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000). The page automatically reloads when you make changes, and lint errors will appear in the console.

### Run Tests

Launch the test runner in interactive watch mode:

```bash
npm test
```

See the [testing documentation](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### Build for Production

Create an optimized production build:

```bash
npm run build
```

This builds the app for production in the `build` folder, minifying the code and optimizing for the best performance. Filenames include hashes for cache-busting.

## Deployment Steps

### Prerequisites for Deployment

- Build artifacts ready (run `npm run build`)
- Hosting environment configured (Vercel, Netlify, GitHub Pages, or custom server)
- Environment variables set up (if applicable)

### Deployment Options

#### Option 1: Deploy to Vercel (Recommended)

1. **Create a Vercel account** at [vercel.com](https://vercel.com)

2. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

3. **Deploy the application**:
   ```bash
   vercel
   ```

4. **Follow the interactive prompts** to link your Git repository

#### Option 2: Deploy to Netlify

1. **Create a Netlify account** at [netlify.com](https://netlify.com)

2. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

3. **Deploy the application**:
   ```bash
   netlify deploy --prod --dir=build
   ```

4. **Authenticate and follow the prompts**

#### Option 3: Deploy to GitHub Pages

1. **Add homepage to `package.json`**:
   ```json
   "homepage": "https://yourusername.github.io/funlearn-egypt"
   ```

2. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add deploy scripts to `package.json`**:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

#### Option 4: Deploy to Custom Server

1. **Build the production bundle**:
   ```bash
   npm run build
   ```

2. **Upload the `build` directory** to your server

3. **Configure your web server** (Apache/Nginx) to serve the `index.html` for all routes (for React Router)

### Post-Deployment Checklist

- [ ] Test all authentication flows (login, signup, profile setup)
- [ ] Verify responsive design on mobile and desktop
- [ ] Test all role-based features (child, parent, teacher dashboards)
- [ ] Check console for errors and warnings
- [ ] Monitor application performance and error tracking
- [ ] Set up SSL/HTTPS if not automatically configured

## Available Scripts

In the project directory, you can run:

- `npm start` - Run in development mode
- `npm test` - Run test suite
- `npm run build` - Create production build
- `npm run eject` - Eject from Create React App (one-way operation)

## Learn More

- [Create React App Documentation](https://facebook.github.io/create-react-app/docs/getting-started)
- [React Documentation](https://reactjs.org/)
- [React Router Documentation](https://reactrouter.com/)

## Contributing

Contributions are welcome! Please fork the repository and create a pull request with your changes.

## License

This project is private and owned by FunLearn Egypt.

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
