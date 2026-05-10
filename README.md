# Playwright CLI - Codemify Store Testing

A Playwright test suite for automated testing of the Codemify Store demo application.

## 🛒 About

This project contains end-to-end tests for the [Codemify Store](https://codemify-demo-app.vercel.app/demo-app) - a demo e-commerce application. The tests validate the critical user workflow including login, product browsing, cart management, and checkout processes.

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**

## 🚀 Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

4. **Optional**: Install Playwright CLI globally for enhanced development tools:
   ```bash
   npm install -g @playwright/cli@latest
   playwright-cli --help
   playwright-cli install --skills
   ```

### Playwright CLI Tool Features

The Playwright CLI provides additional capabilities beyond the standard Playwright test runner:

- **Interactive Browser Control**: Open and navigate websites directly
- **Test Code Generation**: Record user interactions and generate test code
- **Workflow Analysis**: Identify critical user paths for testing
- **Development Assistance**: Enhanced debugging and exploration tools

**Example CLI Workflow:**
```bash
# Navigate to the demo app
playwright-cli open https://codemify-demo-app.vercel.app/demo-app

# Explore and analyze the critical user workflow
# Prompt: Explore the website and identify the most critical user workflow and then generate a playwright test for it
```

## 🧪 Running Tests

### Basic Test Execution

```bash
# Run all tests
npx playwright test

# Run specific test file
npx playwright test tests/codemify-flow.spec.ts

# Run tests in headed mode (visible browser)
npx playwright test --headed

# Run tests in slow motion (1 second delay between actions)
npx playwright test --slowMo=1000

# Run tests with detailed output
npx playwright test --reporter=list
```

### Playwright CLI Commands & Options

#### Core Commands

```bash
# Run tests
npx playwright test [options] [test-file]

# Install browsers
npx playwright install [browser]

# Generate test code
npx playwright codegen [url]

# Show test report
npx playwright show-report

# Update Playwright
npx playwright install-deps
```

#### Test Execution Options

```bash
# Browser selection
--browser=chromium|firefox|webkit|all
--project=chromium

# Execution modes
--headed          # Show browser window
--debug           # Interactive debugging mode
--trace=on        # Enable tracing for all tests
--video=on        # Record video for all tests

# Timing & Performance
--slowMo=1000     # Add delay between actions (ms)
--timeout=30000   # Test timeout (ms)
--workers=4       # Number of parallel workers

# Filtering & Selection
--grep="pattern"  # Run tests matching pattern
--grep-invert="pattern"  # Exclude tests matching pattern
--tag="@smoke"    # Run tests with specific tag
--shard="1/3"     # Run specific shard (for parallel CI)

# Output & Reporting
--reporter=line|list|html|json|junit
--output=results/ # Output directory for artifacts
--quiet           # Suppress console output
```

#### Advanced CLI Features

```bash
# Run tests with specific configuration
npx playwright test --config=playwright.config.ts

# Run tests in specific browser
npx playwright test --browser=firefox

# Run tests with custom reporter
npx playwright test --reporter=json --reporter=line

# Run tests with environment variables
NODE_ENV=production npx playwright test

# Run tests with custom base URL
npx playwright test --baseURL=https://staging.example.com

# Dry run (validate test files without execution)
npx playwright test --dry-run
```

#### Code Generation & Inspection

```bash
# Generate test code by recording actions
npx playwright codegen https://example.com

# Generate test with specific browser
npx playwright codegen --browser=firefox https://example.com

# Inspect page selectors interactively
npx playwright test --debug tests/codemify-flow.spec.ts

# Open Playwright Inspector
npx playwright test --headed --debug
```

#### Browser Management

```bash
# Install all browsers
npx playwright install

# Install specific browser
npx playwright install chromium

# Install system dependencies (Linux)
npx playwright install-deps

# Check browser installation
npx playwright --version
```

### CLI Best Practices & Tips

#### Development Workflow

```bash
# Quick development cycle
npm run test:headed    # Run with visible browser
npm run test:debug     # Interactive debugging
npm run codegen        # Record new test actions

# CI/CD optimization
npx playwright test --workers=1 --reporter=junit
npx playwright test --shard="1/4" --shard="2/4"  # Parallel shards

# Cross-browser testing
npx playwright test --browser=all
npx playwright test --project=chromium --project=firefox
```

#### Debugging Techniques

```bash
# Step-by-step debugging
npx playwright test --debug --grep="login"

# Pause on failure
npx playwright test --debug-on-fail

# Inspect network requests
npx playwright test --headed --debug

# Generate HAR files for network analysis
npx playwright test --save-har=network.har
```

#### Performance & Optimization

```bash
# Parallel execution
npx playwright test --workers=4

# Sharding for large test suites
npx playwright test --shard="1/3" --shard="2/3" --shard="3/3"

# Minimal output for CI
npx playwright test --quiet --reporter=json

# Skip browser download in CI
npx playwright test --browser=chromium (after pre-installing)
```

#### Common CLI Patterns

```bash
# Smoke tests only
npx playwright test --grep="@smoke"

# Exclude slow tests
npx playwright test --grep-invert="@slow"

# Run tests for specific feature
npx playwright test --grep="checkout"

# Environment-specific tests
NODE_ENV=staging npx playwright test
BASE_URL=https://staging.example.com npx playwright test
```

### Playwright CLI Tool Setup

For enhanced CLI capabilities, you can install the Playwright CLI globally:

```bash
# Install Playwright CLI globally
npm install -g @playwright/cli@latest

# Check available commands
playwright-cli --help

# Install CLI skills (if available)
playwright-cli install --skills
```

#### Using Playwright CLI for Test Development

The Playwright CLI provides additional tools for test development and exploration:

```bash
# Navigate to a website for testing
playwright-cli open https://codemify-demo-app.vercel.app/demo-app

# Interactive website exploration and test generation
# Prompt: Navigate to https://codemify-demo-app.vercel.app/demo-app using the playwright CLI
# Prompt: Explore the website and identify the most critical user workflow and then generate a playwright test for it
```

#### Using Playwright CLI for Test Development

The Playwright CLI provides additional tools for test development and exploration:

```bash
# Navigate to a website for testing
playwright-cli open https://codemify-demo-app.vercel.app/demo-app

# Interactive website exploration and test generation
# Prompt: Navigate to https://codemify-demo-app.vercel.app/demo-app using the playwright CLI
# Prompt: Explore the website and identify the most critical user workflow and then generate a playwright test for it
```

The CLI tool helps with:
- **Website Navigation**: Open pages directly in browser for testing
- **Interactive Exploration**: Discover UI elements and workflows
- **Test Generation**: Automatically create test code from user interactions
- **Workflow Analysis**: Identify critical user paths for comprehensive testing

#### Test Development Workflow

This project was created using the following CLI-driven workflow:

1. **Initial Setup**: Used Playwright CLI to initialize the project
2. **Website Exploration**: Navigated to the Codemify demo app
3. **Workflow Analysis**: Identified the critical user journey (login → browse → cart → checkout)
4. **Test Generation**: Created automated tests covering the complete user workflow
5. **Validation**: Ran tests across multiple browsers to ensure reliability

### NPM Scripts (Convenience Commands)

This project includes pre-configured npm scripts for common CLI operations:

```bash
# Basic testing
npm run test              # Run all tests
npm run test:headed       # Run with visible browser
npm run test:debug        # Interactive debugging
npm run test:slow         # Run with slow motion
npm run test:report       # Show test report

# Browser-specific testing
npm run test:all-browsers # Test across all browsers
npm run test:chromium     # Test in Chromium only
npm run test:firefox      # Test in Firefox only
npm run test:webkit       # Test in WebKit only

# Advanced features
npm run test:ui           # Run with Playwright UI mode
npm run test:trace        # Run with tracing enabled
npm run test:video        # Run with video recording
npm run test:smoke        # Run smoke tests only

# Development tools
npm run codegen           # Generate test code (Chromium)
npm run codegen:chromium  # Generate test code (Chromium)
npm run codegen:firefox   # Generate test code (Firefox)

# Setup & maintenance
npm run install:browsers  # Install Playwright browsers
npm run install:deps      # Install system dependencies
```

### Test Results & Reports

```bash
# View HTML test report
npx playwright show-report

# Generate and view test results
npx playwright test --reporter=html
```

### Debugging Tests

```bash
# Run tests in debug mode
npx playwright test --debug

# Run specific test in debug mode
npx playwright test tests/codemify-flow.spec.ts --debug

# Run with browser developer tools
npx playwright test --headed --debug
```

## 📁 Project Structure

```
├── tests/
│   ├── codemify-flow.spec.ts    # Main test suite for Codemify Store
│   └── example.spec.ts          # Playwright example tests
├── playwright.config.ts         # Playwright configuration
├── package.json                 # Project dependencies and scripts
└── README.md                    # This file
```

## 🧪 Test Suite Overview

### Codemify Store Critical User Workflow

**File:** `tests/codemify-flow.spec.ts`

**Test Cases:**
- **Login Flow**: Validates user authentication with valid credentials
- **Product Browsing**: Confirms product catalog is displayed after login
- **Add to Cart**: Tests adding products to shopping cart
- **Cart Management**: Verifies cart badge updates and cart contents
- **Cart Navigation**: Tests navigation to cart page

**Test Data:**
- **URL**: `https://codemify-demo-app.vercel.app/demo-app`
- **Username**: `standard_user`
- **Password**: `my_secret_code`

## ⚙️ Configuration

### Playwright Config (`playwright.config.ts`)

Key settings:
- **Test Directory**: `./tests`
- **Parallel Execution**: Enabled for faster test runs
- **Browsers**: Chromium (Chrome), Firefox, WebKit (Safari) - configurable
- **Slow Motion**: 1000ms delay between actions (configurable)
- **Tracing**: Enabled on test retries
- **Retries**: 2 on CI, 0 locally

### Browser Configuration

Currently configured for:
- **Chromium** (Desktop Chrome) - Active
- **Firefox** - Commented out
- **WebKit** (Safari) - Commented out

To enable additional browsers, uncomment the respective project in `playwright.config.ts`.

## 📊 Test Execution Modes

### Headed vs Headless
- **Headless** (default): Runs in background, faster
- **Headed** (`--headed`): Shows browser window, useful for debugging

### Slow Motion
- **Normal**: Instant actions
- **Slow** (`--slowMo=1000`): 1-second delays between actions
- **Debug**: Step-by-step execution with breakpoints

## 🐛 Troubleshooting

### Common Issues

1. **Browser Installation**
   ```bash
   npx playwright install --force
   ```

2. **Test Timeouts**
   - Increase timeout in config or test file
   - Check network connectivity to test site

3. **Selector Issues**
   - Use Playwright Inspector: `npx playwright test --debug`
   - Update selectors if website changes

### Debug Commands

```bash
# Record new test
npx playwright codegen https://codemify-demo-app.vercel.app/demo-app

# Inspect page selectors
npx playwright test --debug tests/codemify-flow.spec.ts
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Run tests: `npx playwright test`
5. Submit a pull request

## 📝 Adding New Tests

1. Create new test file in `tests/` directory
2. Follow naming convention: `*.spec.ts`
3. Use descriptive test names and comments
4. Include proper assertions and error handling

Example:
```typescript
import { test, expect } from '@playwright/test';

test('new test case', async ({ page }) => {
  // Test implementation
});
```

## 📄 License

This project is licensed under the ISC License.

## 🔗 Resources

- [Playwright Documentation](https://playwright.dev/)
- [Codemify Demo App](https://codemify-demo-app.vercel.app/demo-app)
- [Playwright Test Runner](https://playwright.dev/docs/test-runner)
- [Playwright Configuration](https://playwright.dev/docs/test-configuration)