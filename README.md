# Dynamic Comparison Tool 🔍

A command-line tool that accepts natural language queries and provides structured technology comparisons with trade-offs, pros, and cons. Get instant, comprehensive comparisons of technologies to make informed decisions.

## Features ✨

- **Natural Language Processing**: Enter queries in plain English
- **Comprehensive Knowledge Base**: Covers APIs, frameworks, cloud providers, databases, and more
- **Structured Output**: Clear pros/cons, trade-offs, and recommendations
- **Interactive Mode**: Real-time query processing with helpful suggestions
- **Multiple Query Formats**: Flexible input parsing for various comparison styles
- **Error Handling**: Intelligent suggestions for typos and unknown technologies

## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [Usage Examples](#usage-examples)
- [Supported Technologies](#supported-technologies)
- [Query Formats](#query-formats)
- [Interactive Mode](#interactive-mode)
- [Command Line Options](#command-line-options)
- [Troubleshooting](#troubleshooting)
- [Architecture](#architecture)
- [Development](#development)
- [Contributing](#contributing)

## Installation

### Prerequisites

- Node.js 16.0 or higher
- npm or yarn package manager

### Install from Source

```bash
# Clone the repository
git clone https://github.com/your-repo/dynamic-comparison-tool.git
cd dynamic-comparison-tool

# Install dependencies
npm install

# Build the project
npm run build
```

### Verify Installation

```bash
# Check if the tool works
npm start --version

# Run a quick test
npm start "React vs Angular"
```

## Quick Start

### Basic Usage

```bash
# Run with a direct query
npm start "Compare React vs Angular"

# Or run interactively
npm start
```

### Your First Comparison

```bash
npm start "REST vs GraphQL"
```

This will output a structured comparison showing:
- Overview of both technologies
- Pros and cons for each
- Trade-offs analysis
- Use case recommendations
- Decision guidance

## Usage Examples

### All Supported Query Formats

The tool supports multiple natural language formats for maximum flexibility:

#### 1. Formal Comparison Format
```bash
npm start "Compare React vs Angular"
npm start "Compare REST API vs SOAP"
npm start "Compare AWS vs Google Cloud vs Azure"
```

#### 2. Simple "vs" Format
```bash
npm start "React vs Angular"
npm start "MySQL vs PostgreSQL"
npm start "Docker vs Kubernetes"
```

#### 3. Multiple Options with "vs"
```bash
npm start "React vs Angular vs Vue"
npm start "AWS vs Google Cloud vs Azure"
npm start "MySQL vs PostgreSQL vs MongoDB"
```

#### 4. "Or" Format
```bash
npm start "React or Angular"
npm start "REST or GraphQL"
npm start "AWS or Azure"
```

#### 5. "And" Format
```bash
npm start "React and Angular"
npm start "Docker and Kubernetes"
```

#### 6. Comma-Separated Format
```bash
npm start "React, Angular, Vue"
npm start "AWS, Google Cloud, Azure"
npm start "MySQL, PostgreSQL, MongoDB"
```

#### 7. Space-Separated Format
```bash
npm start "React Angular"
npm start "REST GraphQL"
npm start "Docker Kubernetes"
```

### Real-World Examples

#### Frontend Framework Comparison
```bash
npm start "Compare React vs Vue vs Angular"
```

#### API Technology Comparison
```bash
npm start "REST vs GraphQL vs gRPC"
```

#### Cloud Provider Comparison
```bash
npm start "AWS vs Google Cloud vs Azure"
```

#### Database Technology Comparison
```bash
npm start "MySQL vs PostgreSQL vs MongoDB"
```

#### Programming Language Comparison
```bash
npm start "JavaScript vs Python vs Java"
```

## Supported Technologies

### API Technologies
- **REST API**: Representational State Transfer
- **SOAP**: Simple Object Access Protocol
- **GraphQL**: Query language for APIs
- **gRPC**: High-performance RPC framework

### Frontend Frameworks
- **React**: JavaScript library for building user interfaces
- **Angular**: TypeScript-based web application framework
- **Vue.js**: Progressive JavaScript framework
- **Svelte**: Compile-time optimized framework

### Cloud Providers
- **AWS**: Amazon Web Services
- **Google Cloud**: Google Cloud Platform
- **Azure**: Microsoft Azure
- **DigitalOcean**: Simple cloud computing

### Database Technologies
- **MySQL**: Open-source relational database
- **PostgreSQL**: Advanced open-source relational database
- **MongoDB**: Document-oriented NoSQL database
- **Redis**: In-memory data structure store

### Programming Languages
- **JavaScript**: Dynamic programming language
- **Python**: High-level programming language
- **Java**: Object-oriented programming language
- **Go**: Statically typed compiled language

*Note: The knowledge base is continuously expanding. If you need a comparison that's not available, the tool will suggest similar alternatives.*

## Query Formats

### Pattern Recognition

The tool uses intelligent pattern matching to understand various input formats:

| Format | Example | Description |
|--------|---------|-------------|
| `Compare X vs Y` | `Compare React vs Angular` | Formal comparison format |
| `X vs Y` | `React vs Angular` | Simple versus format |
| `X vs Y vs Z` | `React vs Angular vs Vue` | Multiple option comparison |
| `X or Y` | `React or Angular` | Alternative format |
| `X and Y` | `React and Angular` | Conjunction format |
| `X, Y, Z` | `React, Angular, Vue` | Comma-separated list |
| `X Y` | `React Angular` | Space-separated format |

### Case Insensitive

All queries are case-insensitive:
```bash
npm start "react vs angular"     # Works
npm start "REACT VS ANGULAR"     # Works
npm start "React vs Angular"     # Works
```

### Alias Support

The tool recognizes common aliases and abbreviations:
```bash
npm start "JS vs Python"         # JavaScript vs Python
npm start "Postgres vs MySQL"    # PostgreSQL vs MySQL
npm start "GCP vs AWS"          # Google Cloud vs AWS
```

## Interactive Mode

### Starting Interactive Mode

```bash
npm start
```

### Interactive Session Example

```
🔍 Dynamic Comparison Tool
Enter a comparison query (e.g., "Compare React vs Angular" or "REST vs GraphQL")
Type "help" for usage information or "exit" to quit.

> React vs Angular
[Detailed comparison output...]

> help
[Help information...]

> GraphQL vs REST
[Another comparison...]

> exit
Goodbye! 👋
```

### Interactive Commands

- `help` - Show usage information
- `exit` or `quit` - Exit the tool
- Any comparison query - Get immediate results

## Command Line Options

### Available Options

```bash
npm start --help          # Show help information
npm start --version       # Show version number
npm start -h              # Short help flag
npm start -v              # Short version flag
```

### Help Output

```bash
npm start --help
```

Shows comprehensive usage information including:
- Supported query formats
- Example queries
- Available technologies
- Interactive mode instructions

## Troubleshooting

### Common Issues and Solutions

#### 1. "Technology not found" Error

**Problem**: The tool doesn't recognize a technology name.

**Solutions**:
- Check spelling: `Reactjs` → `React`
- Use common names: `Vue.js` → `Vue`
- Try aliases: `Postgres` instead of `PostgreSQL`
- The tool will suggest similar technologies

**Example**:
```bash
npm start "Reactjs vs Angular"
# Error: Unknown technology 'Reactjs'
# Suggestion: Did you mean 'React'?

npm start "React vs Angular"  # ✅ Works
```

#### 2. "Invalid query format" Error

**Problem**: The query format isn't recognized.

**Solutions**:
- Use supported formats (see [Query Formats](#query-formats))
- Include at least 2 technologies
- Avoid special characters

**Example**:
```bash
npm start "React"           # ❌ Only one technology
npm start "React vs"        # ❌ Incomplete query
npm start "React vs Angular" # ✅ Works
```

#### 3. Build Errors

**Problem**: `npm run build` fails.

**Solutions**:
```bash
# Clean and rebuild
npm run clean
npm install
npm run build
```

#### 4. Runtime Errors

**Problem**: Tool crashes during execution.

**Solutions**:
```bash
# Check Node.js version
node --version  # Should be 16+

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### 5. Performance Issues

**Problem**: Tool is slow or uses too much memory.

**Solutions**:
- Use specific technology names instead of broad terms
- Avoid very long queries
- Restart the tool if running in interactive mode for extended periods

#### 6. No Output or Blank Results

**Problem**: Tool runs but shows no output.

**Solutions**:
```bash
# Check if technologies are supported
npm start --help  # See supported technologies list

# Try a known working example
npm start "React vs Angular"

# Check for typos in technology names
```

### Getting Help

If you encounter issues not covered here:

1. **Check the help**: `npm start --help`
2. **Try interactive mode**: `npm start` (easier for testing)
3. **Use simple queries**: Start with basic "X vs Y" format
4. **Check supported technologies**: Refer to the [Supported Technologies](#supported-technologies) section

### Error Messages Guide

| Error Type | Meaning | Solution |
|------------|---------|----------|
| `Unknown technology` | Technology not in knowledge base | Check spelling, try aliases |
| `Invalid query format` | Query pattern not recognized | Use supported formats |
| `Insufficient data` | Not enough technologies to compare | Include at least 2 technologies |
| `Processing error` | Internal error occurred | Try simpler query, restart tool |

## Architecture

The tool is built with a modular architecture:

### Core Components

- **QueryParser**: Extracts comparison subjects from natural language input
- **KnowledgeBase**: Stores and retrieves technology information
- **ComparisonEngine**: Generates structured comparisons and recommendations
- **OutputFormatter**: Presents results in user-friendly format
- **CLI**: Handles command-line interface and user interaction

### Data Flow

```
User Input → QueryParser → KnowledgeBase → ComparisonEngine → OutputFormatter → Display
```

### Technology Stack

- **TypeScript**: Type-safe JavaScript development
- **Node.js**: Runtime environment
- **Jest**: Testing framework
- **Modular Design**: Clean separation of concerns

## Development

### Setup Development Environment

```bash
# Clone and install
git clone https://github.com/your-repo/dynamic-comparison-tool.git
cd dynamic-comparison-tool
npm install

# Development mode (with auto-reload)
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

### Project Structure

```
src/
├── cli/              # Command-line interface
├── parser/           # Query parsing logic
├── knowledge/        # Technology knowledge base
├── comparison/       # Comparison engine
├── output/           # Output formatting
├── types/            # TypeScript type definitions
└── index.ts          # Main entry point
```

### Adding New Technologies

1. Edit the appropriate knowledge base file in `src/knowledge/data/`
2. Add the technology entry with required fields
3. Include aliases and common variations
4. Test with various query formats

### Running Tests

```bash
# Run all tests
npm test

# Run specific test suites
npm test -- --testPathPattern=parser
npm test -- --testPathPattern=knowledge
npm test -- --testPathPattern=comparison
```

## Contributing

We welcome contributions! Please see our contributing guidelines for details on:

- Code style and standards
- Testing requirements
- Pull request process
- Issue reporting

### Quick Contribution Guide

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

- **Documentation**: This README and inline code comments
- **Issues**: GitHub Issues for bug reports and feature requests
- **Discussions**: GitHub Discussions for questions and community support