# Project Report Content Guide (apply the official Sai University template)

> This is a drafting guide only. Transfer the content into the prescribed university report format and follow its cover page, font, margins, pagination and certificate requirements.

## Title
Campus Lost and Found Portal

## 1. Abstract
The Campus Lost and Found Portal is a responsive full-stack web application designed to help university students report lost or found belongings, search campus listings and submit recovery claims. It uses HTML, CSS and JavaScript on the client side, Node.js and Express.js for REST APIs, and MongoDB for persistent storage. Authentication and role-based authorization protect user and administrative operations.

## 2. Objectives
- Provide a centralized platform for lost and found reports.
- Allow students to search listings by keyword, category, location and type.
- Enable claim submission and review.
- Provide personal and administrative dashboards.
- Demonstrate full-stack development, database CRUD, authentication and API testing.

## 3. System design
Describe the browser client, Express REST API, authentication middleware and MongoDB data layer. Add your own architecture diagram and screenshots.

## 4. Modules
1. Authentication and user management.
2. Item reporting and image upload.
3. Search, filters and date sorting (additional feature).
4. Claim submission and review.
5. User dashboard.
6. Admin statistics and management APIs.

## 5. Database design
- User: name, email, password hash, role, timestamps.
- Item: title, category, description, location, itemDate, type, status, imageUrl, owner.
- Claim: item, claimant, message, status, reviewer and review time.

## 6. Implementation
Explain the frontend pages, Fetch API, Express routes, middleware, Mongoose schemas, password hashing, JWT authentication, validation and error handling. Include selected code snippets in your own words.

## 7. Testing
Insert screenshots from your own Postman runs. Include at least eight cases with request, expected result, actual HTTP status and outcome. Suggested cases are in `postman/Campus-Lost-Found.postman_collection.json`.

## 8. Screenshots
Add your actual home page, registration/login, report form, search results, dashboard, claims and admin screenshots.

## 9. Deployment
Record the real deployed URL, hosting provider, database provider and deployment configuration. Do not write a fabricated URL.

## 10. Results and conclusion
Summarize what worked, limitations found during testing and possible future improvements.

## 11. References
List official documentation used: Node.js, Express, MongoDB/Mongoose, MDN, Postman and any other sources you actually consulted.

## 12. AI-use disclosure
Follow the university policy. Describe which tools were used, what assistance they provided, what you changed/verified yourself, and ensure this disclosure is accurate.
