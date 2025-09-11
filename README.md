<<<<<<< HEAD
# Interactive Dashboard / Admin Panel

A comprehensive full-stack admin dashboard built with React, TypeScript, TailwindCSS, and JSON Server.

## Features

### 🎯 Core Features
- **JWT-based Authentication** with role-based access control (Admin, Manager, User)
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Dark/Light Mode Toggle** with persistent theme preference
- **Real-time Data Visualization** with interactive charts
- **CRUD Operations** for users and products
- **Export Functionality** - CSV and PDF export capabilities

### 📊 Dashboard Pages
1. **Dashboard Home** - KPI cards, sales trends, product performance, user demographics
2. **User Management** - Full CRUD operations with role-based permissions
3. **Product Management** - Inventory management with performance charts
4. **Reports & Analytics** - Comprehensive data analysis and export options
5. **Settings** - User preferences, notifications, and account settings

### 🎨 UI/UX Features
- Modern, clean interface with TailwindCSS
- Interactive charts using Recharts (Line, Bar, Pie, Area charts)
- Responsive sidebar navigation with icons
- Notification system with real-time updates
- Data tables with search, sort, filter, and pagination
- Toast notifications for user feedback

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **TailwindCSS** for styling
- **React Router** for navigation
- **Recharts** for data visualization
- **Lucide React** for icons
- **React Hot Toast** for notifications
- **Context API** for state management

### Backend
- **JSON Server** for mock API
- **JWT** for authentication
- **RESTful API** endpoints

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dashboard-admin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   This will start both the JSON Server (port 3001) and React app (port 3000)

   Or start them separately:
   ```bash
   # Terminal 1 - Start JSON Server
   npm run server
   
   # Terminal 2 - Start React App
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Demo Credentials

Use these credentials to test different user roles:

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| Admin | admin@example.com | password | Full access to all features |
| Manager | manager@example.com | password | Can manage users and products |
| User | user@example.com | password | Read-only access to dashboard and reports |

## Project Structure

```
dashboard-admin/
├── public/
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Layout.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── Sidebar.tsx
│   │   └── UI/
│   │       ├── ChartCard.tsx
│   │       ├── DataTable.tsx
│   │       └── KPICard.tsx
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   └── ThemeContext.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Login.tsx
│   │   ├── Products.tsx
│   │   ├── Reports.tsx
│   │   ├── Settings.tsx
│   │   └── Users.tsx
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── index.css
├── backend/
│   └── db.json
├── tailwind.config.js
└── package.json
```

## API Endpoints

The JSON Server provides the following endpoints:

- `GET /users` - Get all users
- `POST /users` - Create a new user
- `PATCH /users/:id` - Update a user
- `DELETE /users/:id` - Delete a user
- `GET /products` - Get all products
- `POST /products` - Create a new product
- `PATCH /products/:id` - Update a product
- `DELETE /products/:id` - Delete a product
- `GET /sales` - Get sales data
- `GET /revenue` - Get revenue data
- `GET /userDemographics` - Get user demographics
- `GET /activityLog` - Get activity log
- `GET /notifications` - Get notifications

## Features in Detail

### Authentication & Authorization
- JWT-based authentication with localStorage persistence
- Role-based access control with hierarchical permissions
- Protected routes with automatic redirects
- Session management with automatic logout

### Dashboard Analytics
- Real-time KPI cards with growth indicators
- Interactive charts for sales trends, revenue analysis, and user demographics
- Product performance comparison with visual charts
- Responsive chart layouts that adapt to screen size

### User Management
- Complete CRUD operations for user accounts
- Role assignment (Admin, Manager, User)
- User status management (Active/Inactive)
- Avatar display and user information
- Export user data to CSV

### Product Management
- Product inventory management
- Category-based organization
- Stock level monitoring with color-coded indicators
- Sales tracking and performance metrics
- Product status management

### Reports & Analytics
- Comprehensive data visualization
- Multiple chart types (Line, Bar, Pie, Area)
- Export functionality for CSV and PDF
- Real-time data updates
- Customizable date ranges and filters

### Settings & Preferences
- User profile management
- Notification preferences (Email, Push, SMS)
- Privacy and security settings
- Theme customization (Dark/Light mode)
- Language and timezone preferences

## Customization

### Adding New Charts
1. Create a new chart component in `src/components/UI/`
2. Import Recharts components as needed
3. Add the chart to the desired page
4. Style with TailwindCSS classes

### Adding New Pages
1. Create a new page component in `src/pages/`
2. Add the route to `src/App.tsx`
3. Add navigation link to `src/components/Layout/Sidebar.tsx`
4. Implement role-based access if needed

### Styling Customization
- Modify `tailwind.config.js` for theme customization
- Update color schemes in the config file
- Add custom CSS in `src/index.css`

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify/Vercel
1. Build the project: `npm run build`
2. Deploy the `build` folder
3. Set up environment variables if needed

### Deploy with JSON Server
For production, replace JSON Server with a real backend API:
1. Update API endpoints in `src/services/api.ts`
2. Implement proper authentication on the backend
3. Add environment variables for API URLs

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

---

**Built with ❤️ using React, TypeScript, and TailwindCSS**
=======
# react-admin-dashboard
A modern, responsive admin dashboard built with React, TypeScript, and Tailwind CSS, featuring analytics, data visualization, CRUD operations, and mock API integration with JSON Server—ideal for business analytics or as a full-stack portfolio project.
>>>>>>> 72038093bc1b04d79bfdaa57eb507fd6b8e971f4
