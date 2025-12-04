# Client Contacts Manager Angular

A modern Angular application for managing client contacts and companies, built with best practices and TypeScript strict mode.

## 🚀 Features

- Client and Company management
- Search functionality
- Reactive forms with validation
- Type-safe TypeScript implementation
- In-memory web API for development
- Material Design UI components

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)
- Angular CLI (v15)

## 🛠️ Installation

```bash
npm install
```

## 💻 Development

### Development Server
```bash
npm start
# or
ng serve
```
Navigate to `http://localhost:4200/`. The app will automatically reload if you change any source files.

### Code Quality

#### Linting
```bash
npm run lint          # Check for linting errors
npm run lint:fix      # Fix auto-fixable linting errors
```

#### Formatting
```bash
npm run format        # Format all files
npm run format:check  # Check if files are formatted
```

## 🏗️ Build

```bash
npm run build         # Development build
npm run build:prod    # Production build
```

Build artifacts will be stored in the `dist/` directory.

## 🧪 Testing

```bash
npm test
```

Execute unit tests via [Karma](https://karma-runner.github.io).

## 📐 Project Structure

```
src/
├── app/
│   ├── clients/          # Client management module
│   ├── company/          # Company management module
│   ├── navigation/       # Navigation components
│   ├── services/         # Shared services
│   └── shared/           # Shared components/modules
├── assets/               # Static assets
└── environments/         # Environment configurations
```

## ✨ Best Practices Implemented

### TypeScript
- ✅ Strict type checking enabled
- ✅ No `any` types - proper interfaces used throughout
- ✅ Explicit return types on all functions
- ✅ Readonly modifiers for immutable properties

### Angular
- ✅ Proper subscription management with `takeUntil` pattern
- ✅ OnDestroy lifecycle hooks for cleanup
- ✅ Reactive forms with validation
- ✅ Dependency injection best practices
- ✅ Component communication via @Input/@Output

### Code Quality
- ✅ ESLint configuration for Angular projects
- ✅ Prettier for consistent code formatting
- ✅ EditorConfig for editor consistency
- ✅ Error handling with RxJS catchError
- ✅ Environment-based configuration

### RxJS
- ✅ Proper Observable typing
- ✅ Error handling with catchError operator
- ✅ Memory leak prevention with takeUntil
- ✅ Typed HTTP responses

## 🔧 Configuration Files

- `.eslintrc.json` - ESLint rules for TypeScript and Angular
- `.prettierrc` - Code formatting rules
- `.editorconfig` - Editor configuration
- `tsconfig.json` - TypeScript compiler options (strict mode enabled)

## 🤝 Contributing

1. Follow the existing code style
2. Run linting and formatting before committing
3. Ensure all tests pass
4. Write meaningful commit messages

## 📝 Code Scaffolding

```bash
ng generate component component-name
ng generate service service-name
ng generate directive|pipe|guard|interface|enum|module
```

## 📚 Further Help

- [Angular CLI Documentation](https://angular.io/cli)
- [Angular Style Guide](https://angular.io/guide/styleguide)
- [RxJS Documentation](https://rxjs.dev/)
- [Material Design](https://material.angular.io/)
