---
name: fe-coding-standards
description: TypeScript and React conventions for this repo: strict typing, formatting, Zustand state, error handling, async patterns, naming, code organisation, performance, comments. Use when writing or reviewing any .ts/.tsx code.
---

# Coding Standards & Conventions

Follow these coding standards for TypeScript/JavaScript files in this Next.js project.

## TypeScript Standards

- Use strict TypeScript configuration with `"strict": true`
- Always define explicit types for function parameters and return values
- Use interfaces for object shapes, types for unions/primitives
- Prefer `interface` over `type` for object definitions
- Use generic constraints when appropriate: `<T extends Record<string, unknown>>`

## Code Formatting Rules

- **NO SEMICOLONS**: Never use semicolons at the end of statements
- **ALWAYS TRAILING COMMAS**: Always add trailing commas in objects, arrays, function parameters, etc.
- Use single quotes for strings
- Use 2 spaces for indentation

- Use functional components with hooks
- Prefer `React.memo()` for performance optimization when needed
- Use proper TypeScript typing for component props
- Follow the component structure: imports → types → component → export

## State Management (Zustand)

- Use Zustand for global state management
- Create stores in the slice's `model/` segment (e.g. `src/entities/<slice>/model/store.ts`); shared helpers are in `src/shared/lib/zustand`
- Use selectors for accessing specific state slices
- Follow the pattern: `const useStore = create<StoreState>((set, get) => ({ ... }))`

## Error Handling

- Use try-catch blocks for async operations
- Implement proper error boundaries for React components
- Use the error service in `src/shared/services/error/`
- Log errors appropriately without exposing sensitive data

## Async/Await Patterns

- Prefer async/await over Promise chains
- Use `Promise.allSettled()` for parallel operations that can fail independently
- Handle loading states properly in UI components
- Use proper error handling for async operations

## Naming Conventions

- Use camelCase for variables, functions, and methods
- Use PascalCase for components, interfaces, and types
- Use UPPER_CASE for constants and enums
- Use descriptive names that explain intent
- Prefix boolean variables with `is`, `has`, `should`, `can`

## Code Organization

- Group imports: external libraries → internal modules → relative imports
- Use absolute imports with the `@/` path alias
- Keep functions small and focused (single responsibility)
- Use early returns to reduce nesting
- Extract complex logic into custom hooks or utilities

## Performance Considerations

- Use `React.memo()` for expensive components
- Implement proper dependency arrays in useEffect
- Use `useCallback()` and `useMemo()` when appropriate
- Avoid creating objects/functions in render methods
- Use lazy loading for heavy components

## Comments & Documentation

- Write self-documenting code with clear variable names
- Add JSDoc comments for complex functions
- Use TODO comments for temporary workarounds
- Document business logic and non-obvious decisions
