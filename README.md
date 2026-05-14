# SauceDemo UI Automation Testing

This project contains UI Automation Test Scripts for the SauceDemo website using Playwright.

## Website Under Test

[SauceDemo](https://www.saucedemo.com/?utm_source=chatgpt.com)

---

# Technologies Used

* Playwright
* JavaScript
* Node.js
* HTML Reporter
* Allure Reporter

---

# Project Structure

```bash id="u9kjlwm"
ProjectWeek02/
│
├── tests/
│   ├── q1.spec.js
│   ├── q2.spec.js
│   └── q3.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
│
├── playwright-report/
├── allure-results/
├── allure-report/
│
└── README.md
```

---

# Test Scenarios

## Q1 | Locked Out User Validation

* Login using `locked_out_user`
* Verify the error message appears correctly

---

## Q2 | Standard User Checkout Flow

* Login using `standard_user`
* Reset App State
* Add three products to cart
* Navigate to checkout
* Verify product names and total price
* Complete purchase
* Verify successful order message
* Reset App State again
* Logout successfully

---

## Q3 | Performance Glitch User Checkout Flow

* Login using `performance_glitch_user`
* Reset App State
* Sort products from Z to A
* Add first product to cart
* Navigate to checkout
* Verify product name and total price
* Complete purchase
* Verify successful order message
* Reset App State again
* Logout successfully

---

# Installation

Clone the repository:

```bash id="kxjlwm"
git clone <YOUR_GITHUB_REPOSITORY_LINK>
```

Go to project directory:

```bash id="pwjlwm"
cd ProjectWeek02
```

Install dependencies:

```bash id="jjlwmu"
npm install
```

Install Playwright browsers:

```bash id="njlwmx"
npx playwright install
```

---

# Run Tests

## Run All Tests

```bash id="5jlwm9"
npx playwright test
```

---

## Run Individual Tests

### Q1

```bash id="jlwmi9"
npx playwright test tests/q1.spec.js
```

### Q2

```bash id="jlwmm8"
npx playwright test tests/q2.spec.js
```

### Q3

```bash id="jlwmh7"
npx playwright test tests/q3.spec.js
```

---

# Run Tests in Headed Mode

```bash id="2jlwmq"
npx playwright test --headed
```

---

# Generate HTML Report

```bash id="3jlwmt"
npx playwright show-report
```

---

# Generate Allure Report

Generate Allure report:

```bash id="xjlwm7"
npx allure generate allure-results --clean -o allure-report
```

Open Allure report:

```bash id="fjlwm2"
npx allure open allure-report
```

---

# Reporter Configuration

This project uses:

* HTML Reporter
* Allure Reporter

Configured inside:

```bash id="gjlwmr"
playwright.config.js
```

---

# Browser Support

* Chromium
* Firefox
* WebKit

---

# Author

Ayshi
