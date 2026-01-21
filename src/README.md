# Dynamic Form Project

A flexible React application that renders accessible forms dynamically based on a JSON schema configuration.

## Features

- **Schema-Driven Rendering**: Generates form fields (text, email, select, textarea) from a JSON object.
- **Validation**: Supports required fields and Regex pattern matching with custom error messages.
- **Async Data**: Simulates fetching options for select fields asynchronously.
- **Accessibility**: Includes ARIA labels, descriptions, and error handling.

## Project Structure

- `src/DynamicForm.tsx`: The core component that parses the schema and manages form state.
- `src/App.tsx`: Example usage of the DynamicForm component.
- `src/types.ts`: TypeScript interfaces for the form schema.
- `src/stories/`: Storybook documentation and examples.

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the application:**

   ```bash
   npm run dev
   ```

3. **Run Storybook:**
   ```bash
   npm run storybook
   ```
