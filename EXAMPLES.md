# Usage Examples

This document provides comprehensive examples of all supported query formats and use cases for the Dynamic Comparison Tool.

## Table of Contents

- [Basic Query Formats](#basic-query-formats)
- [Real-World Scenarios](#real-world-scenarios)
- [Interactive Mode Examples](#interactive-mode-examples)
- [Error Handling Examples](#error-handling-examples)
- [Advanced Usage](#advanced-usage)

## Basic Query Formats

### 1. Formal "Compare" Format

The most explicit format using the "Compare" keyword:

```bash
npm start "Compare React vs Angular"
npm start "Compare REST API vs SOAP"
npm start "Compare AWS vs Google Cloud vs Azure"
npm start "Compare MySQL vs PostgreSQL vs MongoDB"
```

**When to use**: When you want to be explicit about your intent to compare technologies.

### 2. Simple "vs" Format

Direct comparison without the "Compare" prefix:

```bash
npm start "React vs Angular"
npm start "GraphQL vs REST"
npm start "Docker vs Kubernetes"
npm start "Python vs JavaScript"
```

**When to use**: For quick, straightforward comparisons.

### 3. Multiple Technology Comparison

Compare more than two technologies at once:

```bash
npm start "React vs Angular vs Vue"
npm start "AWS vs Google Cloud vs Azure"
npm start "MySQL vs PostgreSQL vs MongoDB vs Redis"
npm start "JavaScript vs Python vs Java vs Go"
```

**When to use**: When evaluating multiple options for a project decision.

### 4. Alternative Formats

#### "Or" Format
```bash
npm start "React or Angular"
npm start "REST or GraphQL"
npm start "AWS or Azure"
```

#### "And" Format
```bash
npm start "React and Angular"
npm start "Docker and Kubernetes"
npm start "MySQL and PostgreSQL"
```

#### Comma-Separated
```bash
npm start "React, Angular, Vue"
npm start "AWS, Google Cloud, Azure"
npm start "MySQL, PostgreSQL, MongoDB"
```

#### Space-Separated
```bash
npm start "React Angular"
npm start "REST GraphQL"
npm start "Docker Kubernetes"
```

## Real-World Scenarios

### Frontend Development Decision

**Scenario**: Choosing a frontend framework for a new web application.

```bash
# Compare popular frameworks
npm start "React vs Angular vs Vue"

# Focus on specific aspects
npm start "React vs Vue"  # For simpler comparison

# Include newer options
npm start "React vs Vue vs Svelte"
```

**Expected Output**: Detailed comparison including learning curve, ecosystem, performance, and use case recommendations.

### API Architecture Decision

**Scenario**: Deciding on API architecture for a microservices system.

```bash
# Traditional vs modern approaches
npm start "REST vs GraphQL"

# Include high-performance option
npm start "REST vs GraphQL vs gRPC"

# Compare with older standard
npm start "REST vs SOAP vs GraphQL"
```

### Cloud Provider Selection

**Scenario**: Choosing a cloud provider for enterprise deployment.

```bash
# Big three comparison
npm start "AWS vs Google Cloud vs Azure"

# Include cost-effective option
npm start "AWS vs DigitalOcean"

# Focus on specific providers
npm start "Google Cloud vs Azure"
```

### Database Technology Choice

**Scenario**: Selecting a database for different application types.

```bash
# Relational databases
npm start "MySQL vs PostgreSQL"

# SQL vs NoSQL
npm start "PostgreSQL vs MongoDB"

# Include caching solution
npm start "MySQL vs PostgreSQL vs Redis"

# Full comparison
npm start "MySQL vs PostgreSQL vs MongoDB vs Redis"
```

### Programming Language Evaluation

**Scenario**: Choosing a programming language for a new project.

```bash
# Web development focus
npm start "JavaScript vs Python"

# Enterprise development
npm start "Java vs Python vs Go"

# Full-stack consideration
npm start "JavaScript vs Python vs Java"
```

## Interactive Mode Examples

### Starting Interactive Mode

```bash
npm start
```

### Sample Interactive Session

```
🔍 Dynamic Comparison Tool
Enter a comparison query (e.g., "Compare React vs Angular" or "REST vs GraphQL")
Type "help" for usage information or "exit" to quit.

> React vs Angular
[Detailed comparison output showing pros, cons, trade-offs, and recommendations]

> help
[Help information with supported formats and technologies]

> GraphQL vs REST vs gRPC
[Three-way comparison with comprehensive analysis]

> Vue or Svelte
[Alternative format comparison]

> unknown-tech vs React
❌ Error: Unknown technology 'unknown-tech'
💡 Suggestions: Did you mean one of these?
   • React (Frontend Framework)
   • Angular (Frontend Framework)
   • Vue (Frontend Framework)

> PostgreSQL vs MongoDB
[Database comparison with use case recommendations]

> exit
Goodbye! 👋
```

### Interactive Mode Benefits

- **Immediate feedback**: No need to restart the tool for each query
- **Error recovery**: Easy to correct typos and try again
- **Exploration**: Test different query formats quickly
- **Help access**: Built-in help command for reference



## Error Handling Examples

### Unknown Technology Errors

```bash
# Typo in technology name
npm start "Reactjs vs Angular"
```

**Output**:
```
❌ Error: Unknown technology 'Reactjs'
💡 Did you mean 'React'?

Suggestions:
• React (Frontend Framework)
• Redux (State Management)
```

### Invalid Query Format Errors

```bash
# Only one technology
npm start "React"
```

**Output**:
```
❌ Error: Invalid query format
💡 Please provide at least 2 technologies to compare

Examples:
• "React vs Angular"
• "Compare React vs Angular vs Vue"
• "React, Angular, Vue"
```

### Incomplete Query Errors

```bash
# Incomplete comparison
npm start "React vs"
```

**Output**:
```
❌ Error: Incomplete comparison query
💡 Please specify what to compare React with

Examples:
• "React vs Angular"
• "React vs Vue"
• "React vs Angular vs Vue"
```

## Advanced Usage

### Case Insensitive Queries

All queries work regardless of case:

```bash
npm start "react vs angular"      # ✅ Works
npm start "REACT VS ANGULAR"      # ✅ Works
npm start "React vs Angular"      # ✅ Works
npm start "rEaCt Vs AnGuLaR"      # ✅ Works
```

### Alias Recognition

The tool recognizes common aliases and abbreviations:

```bash
npm start "JS vs Python"          # JavaScript vs Python
npm start "Postgres vs MySQL"     # PostgreSQL vs MySQL
npm start "GCP vs AWS"           # Google Cloud vs AWS
npm start "Vue.js vs React"       # Vue vs React
npm start "Node vs Python"        # Node.js vs Python
```

### Mixed Format Queries

You can mix different separators in a single query:

```bash
npm start "React vs Angular, Vue"     # Works
npm start "AWS, Google Cloud vs Azure" # Works
npm start "React and Angular vs Vue"   # Works
```

### Command Line vs Interactive Mode

#### Command Line Mode
- **Best for**: Single queries, scripting, automation
- **Usage**: `npm start "query"`
- **Output**: Single result, then exits

#### Interactive Mode
- **Best for**: Exploration, multiple queries, learning
- **Usage**: `npm start` (no arguments)
- **Output**: Persistent session with multiple queries

### Performance Considerations

#### Efficient Queries
```bash
# Specific technology names (fast)
npm start "React vs Angular"

# Avoid very long queries
npm start "React vs Angular vs Vue vs Svelte vs Ember vs Backbone"  # Slower
```

#### Memory Usage
- Interactive mode: Keeps knowledge base in memory (efficient for multiple queries)
- Command line mode: Loads fresh each time (efficient for single queries)

### Integration Examples

#### Shell Scripts
```bash
#!/bin/bash
# Compare multiple technology stacks
echo "Frontend Frameworks:"
npm start "React vs Angular vs Vue"

echo -e "\nAPI Technologies:"
npm start "REST vs GraphQL vs gRPC"

echo -e "\nCloud Providers:"
npm start "AWS vs Google Cloud vs Azure"
```

#### CI/CD Integration
```bash
# In a CI pipeline, compare technologies for decision documentation
npm start "Docker vs Podman" > comparison-report.txt
```

## Tips for Best Results

### 1. Use Specific Names
- ✅ "React" instead of "React.js"
- ✅ "PostgreSQL" instead of "Postgres database"
- ✅ "GraphQL" instead of "Graph QL"

### 2. Start Simple
- Begin with 2-technology comparisons
- Add more technologies once you understand the output format
- Use interactive mode for exploration

### 3. Leverage Suggestions
- Pay attention to error message suggestions
- Use the help command to see supported technologies
- Try aliases if the exact name doesn't work

### 4. Understand the Output
- **Pros/Cons**: Objective advantages and disadvantages
- **Trade-offs**: What you gain vs what you lose
- **Recommendations**: Specific use case guidance
- **Decision Factors**: Key criteria for choosing

### 5. Combine with Research
- Use the tool for initial comparison
- Follow up with detailed research on top candidates
- Consider project-specific requirements not covered in the comparison