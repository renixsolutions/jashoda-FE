# Jashoda Jewellers - Frontend Application

A modern Next.js frontend application for Jashoda Jewellers built with TypeScript, Tailwind CSS, and the App Router.

## Tech Stack

- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting and quality assurance

## Prerequisites

- Node.js 18+ installed on your system
- npm or yarn package manager

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

or

```bash
yarn install
```

### Development

Run the development server on port 3001:

```bash
npm run dev
```

or

```bash
yarn dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser to see the application.

### Build

Build the application for production:

```bash
npm run build
```

or

```bash
yarn build
```

### Start Production Server

Start the production server on port 3001:

```bash
npm start
```

or

```bash
yarn start
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

or

```bash
yarn lint
```

## Project Structure

```
.
├── app/                    # App Router directory
│   ├── components/        # Reusable components
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles with Tailwind
├── public/                # Static assets
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
├── postcss.config.js      # PostCSS configuration
├── .eslintrc.json         # ESLint configuration
└── package.json           # Dependencies and scripts
```

## API Integration

The backend API is running on `http://localhost:3000/api/v1`. When integrating API calls, use this base URL.

## Features

- ✅ Next.js 14 with App Router
- ✅ TypeScript support
- ✅ Tailwind CSS styling
- ✅ ESLint configuration
- ✅ Responsive design
- ✅ Modern, clean UI

## Future Enhancements

- Component library for jewelry display
- Product catalog pages
- Shopping cart functionality
- User authentication
- Admin dashboard
- API integration with backend

## License

Private - Jashoda Jewellers
