# Contributing to Client Contacts Manager

## Code Standards

### TypeScript Best Practices

1. **No `any` Types**
   ```typescript
   // ❌ Bad
   function process(data: any) { }
   
   // ✅ Good
   function process(data: Client) { }
   ```

2. **Explicit Return Types**
   ```typescript
   // ❌ Bad
   function getClient(id: string) {
     return this.http.get(`/api/clients/${id}`);
   }
   
   // ✅ Good
   function getClient(id: string): Observable<Client> {
     return this.http.get<Client>(`/api/clients/${id}`);
   }
   ```

3. **Use Interfaces Over Classes for Models**
   ```typescript
   // ✅ Good
   export interface Client {
     id?: string;
     firstname: string;
     lastname: string;
   }
   ```

4. **Readonly Properties**
   ```typescript
   // ✅ Good
   export class ClientService {
     private readonly apiUrl = 'api/clients';
     
     constructor(private readonly http: HttpClient) {}
   }
   ```

### Angular Best Practices

1. **Subscription Management**
   ```typescript
   // ✅ Good - Use takeUntil pattern
   export class MyComponent implements OnInit, OnDestroy {
     private readonly destroy$ = new Subject<void>();
     
     ngOnInit(): void {
       this.service.getData()
         .pipe(takeUntil(this.destroy$))
         .subscribe(data => this.data = data);
     }
     
     ngOnDestroy(): void {
       this.destroy$.next();
       this.destroy$.complete();
     }
   }
   ```

2. **Error Handling**
   ```typescript
   // ✅ Good - Handle errors in services
   getData(): Observable<Data> {
     return this.http.get<Data>(this.url).pipe(
       catchError(this.handleError)
     );
   }
   
   private handleError(error: Error): Observable<never> {
     console.error('An error occurred:', error);
     return throwError(() => new Error('Something went wrong'));
   }
   ```

3. **Component Inputs/Outputs**
   ```typescript
   // ✅ Good - Type your inputs and outputs
   @Input() client!: Client;
   @Output() saveEvent = new EventEmitter<Client>();
   ```

4. **Dependency Injection**
   ```typescript
   // ✅ Good - Use readonly for injected dependencies
   constructor(
     private readonly service: ClientService,
     private readonly router: Router
   ) {}
   ```

### RxJS Best Practices

1. **Type Observable Emissions**
   ```typescript
   // ❌ Bad
   getClients(): Observable<Object> { }
   
   // ✅ Good
   getClients(): Observable<Client[]> { }
   ```

2. **Use Operators for Transformations**
   ```typescript
   // ✅ Good
   getClients(): Observable<Client[]> {
     return this.http.get<Client[]>(this.url).pipe(
       map(clients => clients.filter(c => c.active)),
       catchError(this.handleError)
     );
   }
   ```

### Code Organization

1. **File Naming Conventions**
   - Components: `component-name.component.ts`
   - Services: `service-name.service.ts`
   - Interfaces: `model-name.ts`
   - Modules: `module-name.module.ts`

2. **Directory Structure**
   - Feature modules in their own directories
   - Shared code in `shared/` directory
   - Services in appropriate feature or shared directory

3. **Import Organization**
   ```typescript
   // Angular core imports
   import { Component, OnInit } from '@angular/core';
   
   // Angular modules
   import { FormBuilder, FormGroup } from '@angular/forms';
   
   // Third-party imports
   import { Observable } from 'rxjs';
   
   // Application imports
   import { Client } from './client';
   import { ClientService } from './client.service';
   ```

## Git Commit Guidelines

### Commit Message Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, missing semi-colons, etc)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples
```
feat(client): add client search functionality

Implement search feature that allows users to search clients by firstname.
Uses HttpParams for query string parameters.

Closes #123
```

```
fix(company): correct null reference error in company detail

Add null check before accessing company properties in the detail view.
```

## Pull Request Process

1. Update documentation with any changes
2. Run `npm run lint:fix` to fix linting issues
3. Run `npm run format` to format code
4. Ensure all tests pass with `npm test`
5. Update README.md if needed
6. Request review from maintainers

## Code Review Checklist

- [ ] Code follows TypeScript best practices
- [ ] No `any` types used
- [ ] Proper error handling implemented
- [ ] Subscriptions properly managed
- [ ] Code is properly formatted
- [ ] Tests are included/updated
- [ ] Documentation is updated
- [ ] No console.log statements (use console.error/warn if needed)
- [ ] Proper typing for all functions and variables
- [ ] Components implement OnDestroy when subscriptions are used

## Development Workflow

1. Create a feature branch from `main`
2. Make your changes following coding standards
3. Write/update tests
4. Run linting and formatting
5. Commit with descriptive messages
6. Push and create a pull request
7. Address review comments
8. Merge after approval

## Questions?

Feel free to open an issue for:
- Questions about implementation
- Clarification on coding standards
- Feature requests
- Bug reports
