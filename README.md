# Mandatory II
## Backend setup

From the project root:  

`cd backend`  
`npm install`  

copy .env.example to .env

```text  
PORT=8080
SESSION_KEY=replace_with_generated_secret
NODE_ENV=development
DEV_ADMIN_EMAIL=admin@example.com
DEV_ADMIN_PASSWORD=replace_with_admin_password
FRONTEND_ORIGIN=http://localhost:5173
```
  
Generate a random session secret using:  
`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
  
Use the generated value as SESSION_KEY
  
The administrator password must contain at least eight characters and must not exceed bcrypt's 72-byte limit.
 
Initialize the database:  
`npm run update-database`

Start the backend:  
`npm start`

The backend runs at http://localhost:8080

## Frontend setup

Open a second terminal from the project root:  
`cd client`  
`npm install`  
`npm run dev`  
  
Open http://localhost:5173 in browser


## Email

A welcome email is sent when a user successfully registers.

Emails are simulated.
The email preview URL is printed in the backend terminal.

## Postman

When testing POST requests using Postman, include:  
`Origin: http://localhost:5173`
