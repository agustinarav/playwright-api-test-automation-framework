# Playwright API Test Automation Framework

## Overview

This project is an API test automation framework built with **Playwright** and **JavaScript**.

It uses the [Restful Booker API](https://restful-booker.herokuapp.com/) to test different API operations and validate their responses.

## Technologies

- **JavaScript** – Programming language.
- **Playwright** – API testing and HTTP requests.
- **Joi** – Response schema validation.
- **Bun** – Package manager and runtime.

## Project Structure

```text
├── business/       # Reusable business operations
├── core/           # API client and configuration
├── schemas/        # Response validation schemas
├── test/           # API test cases
├── playwright.config.js
├── package.json
└── .gitignore
```

## Test Coverage

The framework covers five basic API operations:

| HTTP Method | Operation |
|---|---|
| GET | Retrieve a booking by ID |
| POST | Create a new booking |
| PUT | Update an entire booking |
| PATCH | Update a specific booking field |
| DELETE | Delete a booking |

The tests also include common validations for:

- HTTP status codes.
- Response headers.
- Response time.
- Response body.
- Response schema using Joi.

## Installation

Clone the repository:

```bash
git clone https://github.com/agustinarav/playwright-api-test-automation-framework.git
```

Navigate to the project folder:

```bash
cd playwright-api-test-automation-framework
```

Install dependencies:

```bash
bun install
```

## Running Tests

Run the complete API test suite:

```bash
bun run test:api
```

To list the available tests without executing them:

```bash
bun run test:api -- --list
```

## Configuration

The framework uses the public Restful Booker API by default.

The following environment variables can be used to override the default configuration:

- `API_BASE_URL` – API base URL.
- `API_USERNAME` – API authentication username.
- `API_PASSWORD` – API authentication password.

Update, partial update, and delete requests use Basic Authentication.

