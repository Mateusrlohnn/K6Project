## k6 Performance Testing Project

This project showcases performance and load testing using k6 with a public REST API.
It was built as a QA portfolio project, focusing on realistic scenarios, data-driven testing,
and performance validation.

## Technologies Used
- k6
- JavaScript (ES6)
- CSV and JSON
- Git and GitHub

## Test Scenarios
- User Registration: load test simulating concurrent user creation via /user/register/
- Login (Data-Driven): authentication testing using users stored in a CSV file via /auth/token/login/
- Search and Listing: performance testing for listing and fetching resources via /public/crocodiles

All scenarios validate status codes, response time (P95), and error rates using k6 thresholds.

## Project Structure

```text
K6PROJECT/
├── data/
│   ├── crocodiles.json      # Sample API data
│   └── usuarios.csv         # Users used for login tests
│
├── scenarios/
│   ├── login.users.js       # Login load test using CSV users
│   └── search.crocodiles.js # Search and listing performance tests
│
├── setup/
│   └── register.users.js   # User registration script
│
├── .gitignore
└── README.md
