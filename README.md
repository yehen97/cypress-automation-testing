# Cypress Automation Framework (Cucumber + JavaScript)

## Overview
This project implements a maintainable **test automation framework** using:

- **Cypress**
- **Cucumber (BDD)**
- **JavaScript**
- **Page Object Model (POM)**

The framework is designed to be **scalable, reusable, and easy to maintain** for Magento 2 frontend and light admin flows.

---

## Project Structure

```
cypress-project
│
├── cypress
│   ├── e2e
│   │   ├── features
│   │   │   ├── registration-login.feature
│   │   │   ├── product-cart.feature
│   │   │   └── admin.feature
│   │   └── step_definitions
│   │       ├── userSteps.js
│   │       ├── productCartSteps.js
│   │       └── adminSteps.js
│   ├── pages
│   │   ├── HomePage.js
│   │   ├── LoginPage.js
│   │   ├── ProductPage.js
│   │   ├── CartPage.js
│   │   └── AdminPage.js
│   └── fixtures
│       └── testData.json
├── cypress.config.js
├── package.json
└── README.md
```

---

## Prerequisites

Install the following before running the project:

- Node.js (v18+)
- npm
- Git

Check installation:

```bash
node -v
npm -v
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/yehen97/cypress-automation-testing.git
```

Navigate to the project folder:

```bash
cd cypress-project
```

Install dependencies:

```bash
npm install
```

---

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Specific Feature

```bash
npx cucumber-js cypress/e2e/features/registration-login.feature
```

### Run Tests in Cypress GUI

```bash
npx cypress open
```

---
