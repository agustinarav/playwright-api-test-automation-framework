# Playwright API Test Automation Framework

API test framework for [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html), built with Playwright's API request context and Joi response validation.

## Setup

```bash
npm install
```

## Run the API tests

```bash
npm run test:api
```

To list the discovered tests without running them:

```bash
npm run test:api -- --list
```

## Configuration

The framework defaults to the public Restful Booker API and its documented demo credentials. Override them with `API_BASE_URL`, `API_USERNAME`, and `API_PASSWORD` environment variables when needed. Update, partial update, and delete requests send a Basic authorization header.

## Coverage

The suite includes five basic scenarios, one for each HTTP method: GET a booking by ID, create a booking, fully update a booking, partially update one field, and delete a booking. Shared assertions cover status code, response headers, response time, response bodies, and booking schema validation.
