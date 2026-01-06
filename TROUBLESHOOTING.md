# Troubleshooting Guide

This guide helps you resolve common issues when using the Dynamic Comparison Tool.

## Table of Contents

- [Installation Issues](#installation-issues)
- [Runtime Errors](#runtime-errors)
- [Query Problems](#query-problems)
- [Performance Issues](#performance-issues)
- [Output Problems](#output-problems)
- [Development Issues](#development-issues)
- [Getting Help](#getting-help)

## Installation Issues

### Node.js Version Problems

**Problem**: Tool fails to install or run due to Node.js version.

**Symptoms**:
```bash
npm install
# Error: Unsupported Node.js version
```

**Solution**:
```bash
# Check your Node.js version
node --version

# Should be 16.0 or higher
# If not, install a newer version:
# - Visit https://nodejs.org
# - Or use a version manager like nvm
```

### Dependency Installation Failures

**Problem**: `npm install` fails with dependency errors.

**Symptoms**:
```bash
npm install
# Error: Cannot resolve dependency tree
# Error: ERESOLVE unable to resolve dependency tree
```

**Solutions**:
```bash
# Solution 1: Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# Solution 2: Use legacy peer deps
npm install --legacy-peer-deps

# Solution 3: Update npm
npm install -g npm@latest
npm install
```

### Build Failures

**Problem**: `npm run build` fails with TypeScript errors.

**Symptoms**:
```bash
npm run build
# Error: TypeScript compilation failed
# Error: Cannot find module '@types/node'
```

**Solutions**:
```bash
# Solution 1: Reinstall TypeScript dependencies
npm install --save-dev typescript @types/node ts-node

# Solution 2: Clean build
npm run clean
npm run build

# Solution 3: Check TypeScript version
npx tsc --version  # Should be 5.0+
```

## Runtime Errors

### "Command not found" Error

**Problem**: `npm start` command not recognized.

**Symptoms**:
```bash
npm start
# Error: npm: command not found
# Error: script not found
```

**Solutions**:
```bash
# Solution 1: Ensure you're in the project directory
cd dynamic-comparison-tool
npm start

# Solution 2: Check if npm is installed
npm --version

# Solution 3: Use alternative commands
node dist/index.js "React vs Angular"
npx ts-node src/index.ts "React vs Angular"
```

### Module Import Errors

**Problem**: Tool crashes with module import errors.

**Symptoms**:
```bash
npm start "React vs Angular"
# Error: Cannot find module './parser/QueryParser'
# Error: Module not found
```

**Solutions**:
```bash
# Solution 1: Rebuild the project
npm run clean
npm run build
npm start "React vs Angular"

# Solution 2: Check file structure
ls -la src/
# Ensure all required files exist

# Solution 3: Use development mode
npm run dev "React vs Angular"
```

### Memory Errors

**Problem**: Tool crashes with out-of-memory errors.

**Symptoms**:
```bash
npm start "React vs Angular"
# Error: JavaScript heap out of memory
# Error: FATAL ERROR: Ineffective mark-compacts near heap limit
```

**Solutions**:
```bash
# Solution 1: Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=4096"
npm start "React vs Angular"

# Solution 2: Use simpler queries
npm start "React vs Angular"  # Instead of many technologies

# Solution 3: Restart in interactive mode
npm start
> React vs Angular
> exit
npm start  # Fresh memory
```

## Query Problems

### "Unknown Technology" Errors

**Problem**: Tool doesn't recognize technology names.

**Symptoms**:
```bash
npm start "Reactjs vs Angular"
# Error: Unknown technology 'Reactjs'
```

**Solutions**:
```bash
# Solution 1: Use correct names
npm start "React vs Angular"  # Not "Reactjs"

# Solution 2: Try common aliases
npm start "Vue vs React"      # Not "Vue.js"
npm start "Postgres vs MySQL" # Not "PostgreSQL"

# Solution 3: Check supported technologies
npm start --help
# Look at the "SUPPORTED TECHNOLOGIES" section

# Solution 4: Use suggestions from error messages
# The tool often suggests correct names
```

### "Invalid Query Format" Errors

**Problem**: Query format not recognized.

**Symptoms**:
```bash
npm start "React"
# Error: Invalid query format

npm start "What is better React or Angular"
# Error: Invalid query format
```

**Solutions**:
```bash
# Solution 1: Use supported formats
npm start "React vs Angular"           # ✅ Works
npm start "Compare React vs Angular"   # ✅ Works
npm start "React, Angular"             # ✅ Works

# Solution 2: Avoid natural language
npm start "React vs Angular"           # ✅ Works
# Not: "What is better React or Angular"

# Solution 3: Include at least 2 technologies
npm start "React vs Angular"           # ✅ Works
# Not: "React"
```

### Incomplete Query Errors

**Problem**: Query is missing information.

**Symptoms**:
```bash
npm start "React vs"
# Error: Incomplete comparison query

npm start "vs Angular"
# Error: Invalid query format
```

**Solutions**:
```bash
# Solution 1: Complete the comparison
npm start "React vs Angular"  # ✅ Complete

# Solution 2: Check for typos
npm start "React vs Angular"  # Not "React vs"

# Solution 3: Use interactive mode for easier correction
npm start
> React vs Angular  # Easier to correct typos
```

## Performance Issues

### Slow Response Times

**Problem**: Tool takes too long to respond.

**Symptoms**:
- Queries take more than 5 seconds
- Tool seems to hang
- No output for extended periods

**Solutions**:
```bash
# Solution 1: Use specific technology names
npm start "React vs Angular"  # Fast
# Not: "frontend framework comparison"

# Solution 2: Limit number of technologies
npm start "React vs Angular vs Vue"  # Reasonable
# Not: "React vs Angular vs Vue vs Svelte vs Ember vs Backbone"

# Solution 3: Restart the tool
# Kill the process and start fresh
npm start "React vs Angular"

# Solution 4: Check system resources
# Ensure sufficient memory and CPU available
```

### High Memory Usage

**Problem**: Tool uses excessive memory.

**Symptoms**:
- System becomes slow
- Other applications crash
- Memory usage over 500MB

**Solutions**:
```bash
# Solution 1: Use command-line mode instead of interactive
npm start "React vs Angular"  # Single query, then exits

# Solution 2: Restart interactive mode periodically
npm start
> React vs Angular
> exit
npm start  # Fresh start

# Solution 3: Close other applications
# Free up system memory before running the tool
```

## Output Problems

### No Output Displayed

**Problem**: Tool runs but shows no results.

**Symptoms**:
```bash
npm start "React vs Angular"
# [No output, returns to prompt]
```

**Solutions**:
```bash
# Solution 1: Check if build is current
npm run build
npm start "React vs Angular"

# Solution 2: Try a known working query
npm start --version  # Should show version
npm start --help     # Should show help

# Solution 3: Use development mode
npm run dev "React vs Angular"

# Solution 4: Check for silent errors
npm start "React vs Angular" 2>&1 | tee output.log
# Check output.log for hidden errors
```

### Malformed Output

**Problem**: Output is garbled or incorrectly formatted.

**Symptoms**:
- Missing sections in comparison
- Broken formatting
- Incomplete information

**Solutions**:
```bash
# Solution 1: Update terminal/console
# Ensure your terminal supports Unicode and colors

# Solution 2: Try different query formats
npm start "React vs Angular"
npm start "Compare React vs Angular"

# Solution 3: Check terminal width
# Ensure terminal is wide enough for formatted output
# Resize terminal window if needed

# Solution 4: Use plain text mode
# If available, disable colors/formatting
```

### Error Messages Not Helpful

**Problem**: Error messages are unclear or missing.

**Symptoms**:
- Generic "Error occurred" messages
- No suggestions provided
- Unclear what went wrong

**Solutions**:
```bash
# Solution 1: Use interactive mode
npm start
> React vs Angular  # Often provides better error context

# Solution 2: Try simpler queries first
npm start "React vs Angular"  # Basic test
# Then try more complex queries

# Solution 3: Check help information
npm start --help  # Review supported formats

# Solution 4: Enable verbose logging (if available)
DEBUG=* npm start "React vs Angular"
```

## Development Issues

### Test Failures

**Problem**: Tests fail when running `npm test`.

**Symptoms**:
```bash
npm test
# FAIL src/parser/QueryParser.test.ts
# Test suite failed to run
```

**Solutions**:
```bash
# Solution 1: Install test dependencies
npm install --save-dev jest @types/jest ts-jest

# Solution 2: Run specific test files
npm test -- --testPathPattern=QueryParser

# Solution 3: Update test configuration
# Check jest.config.js is properly configured

# Solution 4: Clear test cache
npm test -- --clearCache
npm test
```

### TypeScript Compilation Errors

**Problem**: TypeScript errors during development.

**Symptoms**:
```bash
npm run dev
# Error: Cannot find name 'TechnologyEntry'
# Error: Property 'xyz' does not exist on type
```

**Solutions**:
```bash
# Solution 1: Check type definitions
# Ensure all types are properly imported

# Solution 2: Update TypeScript configuration
# Check tsconfig.json settings

# Solution 3: Install missing type packages
npm install --save-dev @types/node

# Solution 4: Restart TypeScript service
# In VS Code: Ctrl+Shift+P > "TypeScript: Restart TS Server"
```

### Hot Reload Issues

**Problem**: Changes not reflected during development.

**Symptoms**:
- Code changes don't take effect
- Need to restart manually
- Stale output

**Solutions**:
```bash
# Solution 1: Use development mode
npm run dev  # Instead of npm start

# Solution 2: Manual restart
# Kill the process and restart
npm run dev

# Solution 3: Clear build cache
npm run clean
npm run build
npm run dev
```

## Getting Help

### Self-Diagnosis Steps

1. **Check the basics**:
   ```bash
   node --version  # 16.0+?
   npm --version   # Latest?
   npm start --version  # Tool working?
   ```

2. **Try a simple test**:
   ```bash
   npm start "React vs Angular"
   ```

3. **Check help information**:
   ```bash
   npm start --help
   ```

4. **Use interactive mode**:
   ```bash
   npm start
   > help
   > React vs Angular
   > exit
   ```

### Common Solutions Checklist

- [ ] Node.js version 16.0 or higher
- [ ] All dependencies installed (`npm install`)
- [ ] Project built successfully (`npm run build`)
- [ ] Using supported query formats
- [ ] Technology names spelled correctly
- [ ] At least 2 technologies in comparison
- [ ] Terminal supports Unicode/colors
- [ ] Sufficient system memory available

### When to Seek Help

Seek additional help if:
- Basic troubleshooting steps don't work
- Error persists across different queries
- System-specific issues occur
- Performance problems continue

### How to Report Issues

When reporting issues, include:

1. **System information**:
   ```bash
   node --version
   npm --version
   uname -a  # On Unix systems
   ```

2. **Exact command used**:
   ```bash
   npm start "React vs Angular"
   ```

3. **Complete error message**:
   ```
   [Copy the full error output]
   ```

4. **Steps to reproduce**:
   - What you did
   - What you expected
   - What actually happened

5. **Environment details**:
   - Operating system
   - Terminal/console used
   - Any special configuration

### Additional Resources

- **Documentation**: README.md and EXAMPLES.md
- **Help command**: `npm start --help`
- **Interactive help**: `npm start` then type `help`
- **Source code**: Check the src/ directory for implementation details

### Emergency Recovery

If the tool is completely broken:

```bash
# Nuclear option: Complete reinstall
rm -rf node_modules package-lock.json dist
npm install
npm run build
npm start "React vs Angular"
```

This should resolve most persistent issues by starting fresh.