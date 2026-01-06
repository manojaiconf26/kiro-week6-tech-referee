# Dynamic Comparison Tool

A command-line tool that accepts natural language queries and provides structured technology comparisons with trade-offs, pros, and cons.

## Project Structure

```
src/
├── types/           # TypeScript interfaces and type definitions
├── parser/          # Query parsing and natural language processing
├── knowledge/       # Knowledge base for technology information
├── comparison/      # Comparison engine and analysis logic
├── output/          # Output formatting and display
├── cli/            # Command-line interface
└── index.ts        # Main entry point
```

## Installation

```bash
npm install
```

## Development

```bash
# Build the project
npm run build

# Run in development mode
npm run dev

# Run tests
npm test

# Clean build artifacts
npm run clean
```

## Usage

```bash
# Run the tool
npm start

# Or after building
node dist/index.js
```

## Requirements

- Node.js 16+
- TypeScript 5+

## Architecture

The tool is built with a modular architecture:

- **QueryParser**: Extracts comparison subjects from natural language input
- **KnowledgeBase**: Stores and retrieves technology information
- **ComparisonEngine**: Generates structured comparisons and recommendations
- **OutputFormatter**: Presents results in user-friendly format
- **CLI**: Handles command-line interface and user interaction