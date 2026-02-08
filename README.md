# Next.js Full-Stack Starter

A modern full-stack Next.js application with MongoDB, authentication, API documentation, and CI/CD.

[![CI](https://github.com/your-username/your-repo/workflows/CI/badge.svg)](https://github.com/your-username/your-repo/actions/workflows/ci.yml)

## 🚀 Features

- ⚡ **Next.js 16** with App Router
- 🗄️ **MongoDB** integration with Mongoose
- 🔐 **NextAuth.js** authentication
- 📚 **Swagger/OpenAPI** API documentation
- 🎨 **Shadcn UI** components with Tailwind CSS
- 🔄 **React Query** for data fetching
- 📝 **Form validation** with React Hook Form + Zod
- 🔗 **URL state management** with nuqs
- ✅ **CI/CD** with GitHub Actions
- 🧪 **TypeScript** for type safety

## 📋 Prerequisites

- Node.js 20+
- pnpm 8+
- MongoDB database (local or Atlas)

## 🛠️ Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Update .env.local with your configuration
```

### Environment Variables

Create a `.env.local` file with the following:

```env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_key
RESEND_API_KEY=your_resend_api_key (optional)
UPSTASH_REDIS_REST_URL=your_redis_url (optional)
UPSTASH_REDIS_REST_TOKEN=your_redis_token (optional)
```

### Development

```bash
# Start development server
pnpm dev

# Run linting
pnpm lint

# Type check
pnpm type-check

# Format code
pnpm format

# Build for production
pnpm build
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## 📚 Documentation

- [API Documentation](http://localhost:3000/api-docs) - Swagger UI
- [CI/CD Setup](./CI_CD_SETUP.md) - CI/CD configuration guide
- [Swagger Setup](./SWAGGER_SETUP.md) - API documentation guide

## 🧪 Testing

```bash
# Run all CI checks locally
pnpm ci

# Run tests (when configured)
pnpm test
```

## 🚢 Deployment

The project includes GitHub Actions workflows for automated deployment:

- **CI**: Runs on every push/PR (lint, type-check, build)
- **CD**: Deploys to production on push to main branch

See [CI_CD_SETUP.md](./CI_CD_SETUP.md) for detailed deployment configuration.

## 📦 Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   └── api-docs/          # Swagger UI
├── components/            # React components
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and configurations
├── types/                # TypeScript types
└── .github/              # GitHub Actions workflows
```

## 🔧 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm lint:fix` - Fix ESLint errors
- `pnpm type-check` - Type check with TypeScript
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting
- `pnpm ci` - Run all CI checks

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB with Mongoose](https://mongoosejs.com/)
- [NextAuth.js](https://next-auth.js.org/)
- [Swagger/OpenAPI](https://swagger.io/)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.
