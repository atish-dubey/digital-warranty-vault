# Digital Warranty & Guarantee Vault

A modern, responsive web application for tracking and managing product warranties and guarantees. Built with React, Vite, and TailwindCSS.

## 🚀 Live Demo

[**Manage Your Products Warranty Here**](https://digital-warranty-vault.vercel.app/)

## 🌟 Features

- **📝 Warranty Management**: Add, edit, and delete warranty records with ease
- **⏰ Smart Reminders**: Get alerts for warranties expiring soon
- **🔍 Advanced Search & Filter**: Find warranties quickly with powerful search and filtering options
- **📊 Statistics Dashboard**: View warranty statistics at a glance
- **🌓 Dark/Light Theme**: Toggle between light and dark modes for comfortable viewing
- **📱 Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **💾 Local Storage**: All data is stored locally in your browser
- **🎨 Modern UI**: Clean, professional design with smooth animations

## 🛠️ Tech Stack
- Frontend Framework: React 18
- Build Tool: Vite 5
- Styling: TailwindCSS 3
- Icons: Lucide React
- Date Handling: date-fns
- Storage: Browser LocalStorage

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm/yarn installed
- Git (for cloning the repository)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/atish-dubey/digital-warranty-vault.git
cd digital-warranty-vault
```
2. **Install dependencies**
```bash
pnpm install
# or
npm install
```

3. **Start development server**
```bash
pnpm run dev
# or
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173` to view the application.

## 📁 Project Structure
```
digital-warranty-vault/
├── src/
│   ├── components/       # React components
│   │   ├── Dashboard/    # Dashboard components
│   │   ├── Forms/        # Form components
│   │   ├── Layout/       # Layout components
│   │   └── UI/           # UI components
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main App component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # TailwindCSS configuration
└── README.md           # Documentation
```

## 🎯 Usage

### Adding a Warranty
- Click the "Add Warranty" button
- Fill in the product details:
- Product name (required)
- Brand (optional)
- Category (optional)
- Purchase date (required)
- Warranty duration or custom expiry date
- Add any additional notes
- Click "Save Warranty"

### Managing Warranties
- View: Browse warranties in grid or table view
- Edit: Click the edit icon on any warranty card/row
- Delete: Click the delete icon and confirm
- Search: Use the search bar to find specific warranties
- Filter: Filter by status (Active, Expiring Soon, Expired)
- Sort: Sort by expiry date, purchase date, product name, or status

### Understanding Status Indicators
- 🟢 Active: Warranty is valid
- 🟡 Expiring Soon: Warranty expires within 30 days
- 🔴 Critical: Warranty expires within 7 days
- ⚫ Expired: Warranty has expired

### Key Features Implemented
```bash
✅ Full CRUD Operations - Create, Read, Update, Delete warranties
✅ Smart Expiry Tracking - Automatic calculation and status indicators
✅ Responsive Design - Works on all devices
✅ Dark/Light Theme - User preference saved
✅ Local Storage - Persistent data storage
✅ Advanced Search & Filter - Find warranties quickly
✅ Statistics Dashboard - Overview of warranty status
✅ In-app Reminders - Alerts for expiring warranties
✅ Professional UI - Modern, clean design with TailwindCSS
✅ Production Ready - Clean, modular, commented code
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.