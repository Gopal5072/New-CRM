# Sales CRM - Next.js Application

A modern Sales CRM application built with Next.js, TypeScript, Redux Toolkit, and MongoDB. This application provides company-specific data separation and role-based access control.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **Company Separation**: Data isolation between Techcurators and Transcurators companies
- **Role-Based Access**: 
  - Salesperson: Can manage their own deals within their company
  - Admin: Can manage all deals and users within their company
  - Founder: Can manage all deals and users across all companies
- **Deal Management**: Create, read, update, and delete deals with stages and notes
- **User Management**: Admin and founder can manage user accounts
- **Modern UI**: Responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT tokens
- **Password Hashing**: bcryptjs

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── users/         # User management endpoints
│   │   └── deals/         # Deal management endpoints
│   ├── dashboard/         # Dashboard page
│   ├── deals/            # Deals pages
│   ├── users/            # User management pages
│   ├── profile/          # User profile page
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Login page
│   └── providers.tsx     # Redux provider
├── components/            # Reusable components
│   └── Header.tsx        # Navigation header
├── lib/                  # Utility functions
│   ├── auth.ts           # Authentication utilities
│   └── db.ts            # Database connection
├── models/               # Mongoose models
│   ├── User.ts          # User model
│   └── Deal.ts          # Deal model
└── store/               # Redux store
    ├── store.ts         # Store configuration
    └── slices/          # Redux slices
        ├── authSlice.ts  # Authentication state
        ├── dealSlice.ts  # Deal management state
        └── userSlice.ts  # User management state
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sales-crm-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
   JWT_SECRET=your-secret-key-here
   NODE_ENV=development
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## API Endpoints

### Authentication
- `POST /api/users` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### User Management (Admin/Founder only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Deal Management
- `GET /api/deals` - Get all deals (filtered by user role)
- `POST /api/deals` - Create a new deal
- `GET /api/deals/:id` - Get single deal
- `PUT /api/deals/:id` - Update deal
- `DELETE /api/deals/:id` - Delete deal

## User Roles & Permissions

### Salesperson
- Can view and manage their own deals within their company
- Cannot access deals from other users or companies
- Cannot change deal company
- Cannot manage users

### Admin
- Can view and manage all deals within their company
- Can manage users within their company
- Cannot access data from other companies
- Cannot change user companies

### Founder
- Can view and manage all deals across all companies
- Can manage all users across all companies
- Can change user companies
- Full system access

## Database Models

### User Model
```typescript
{
  name: string;
  email: string;
  password: string;
  company: 'Techcurators' | 'Transcurators';
  role: 'salesperson' | 'admin' | 'founder';
  createdAt: Date;
  updatedAt: Date;
}
```

### Deal Model
```typescript
{
  title: string;
  description: string;
  value: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'INR';
  stage: 'Lead' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
  company: 'Techcurators' | 'Transcurators';
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  expectedCloseDate?: Date;
  user: ObjectId;
  notes: Array<{
    text: string;
    createdAt: Date;
    user: ObjectId;
  }>;
}
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Structure

The application follows a clean architecture pattern:

1. **API Routes**: Handle HTTP requests and business logic
2. **Models**: Define database schemas and validation
3. **Components**: Reusable UI components
4. **Store**: Centralized state management with Redux
5. **Utilities**: Helper functions and configurations

### Adding New Features

1. **API Routes**: Add new endpoints in `src/app/api/`
2. **Models**: Create new Mongoose models in `src/models/`
3. **Components**: Build reusable components in `src/components/`
4. **Pages**: Create new pages in `src/app/`
5. **State Management**: Add new Redux slices in `src/store/slices/`

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
- **Netlify**: Configure build settings for Next.js
- **Railway**: Deploy with automatic environment variable management
- **AWS**: Use AWS Amplify or Elastic Beanstalk

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGO_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |
| `NODE_ENV` | Environment (development/production) | No |
| `PORT` | Server port (default: 3000) | No |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the GitHub repository.