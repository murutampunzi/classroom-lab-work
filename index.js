const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Lab 3: built-in middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// In-memory student store (Lab 4)
let students = [];

// Lab 2: GET / showing a welcome heading
app.get('/', (req, res) => {
  res.send('<h1>Welcome to CS80543 Backend Development Lab</h1><p>Express server running.</p>');
});

// Lab 2: GET /about with a paragraph about you
app.get('/about', (req, res) => {
  res.send('<p>I am a student of CS80543 Backend Development. This lab demonstrates basic Express routing, query parameters, route parameters, JSON responses, form handling, and a student system.</p>');
});

// Lab 2: GET /students/:id that shows the id
app.get('/students/:id', (req, res) => {
  res.send(`<p>Student ID: ${req.params.id}</p>`);
});

// Lab 2: GET /search that shows the value of query q
app.get('/search', (req, res) => {
  const q = req.query.q;
  res.send(`<p>Search query: ${q !== undefined ? q : '(none provided)'}</p>`);
});

// Lab 2: GET /api/info that returns JSON with name, registration number and module code
app.get('/api/info', (req, res) => {
  res.json({
    name: 'Student Name',
    registrationNumber: 'REG000000',
    moduleCode: 'CS80543'
  });
});

// Lab 3: GET /contact (send an HTML file with a Bootstrap form: name, email, message)
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Lab 3: POST /contact (validate fields, print data, redirect to /thanks)
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).send('<h1>400 - Bad Request</h1><p>Name, email and message are all required.</p>');
  }
  console.log('Contact form submission:');
  console.log(`  name:    ${name}`);
  console.log(`  email:   ${email}`);
  console.log(`  message: ${message}`);
  res.redirect('/thanks');
});

// Lab 3: GET /thanks showing a thank-you page
app.get('/thanks', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Thank You</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body class="container py-5">
      <div class="card">
        <div class="card-body">
          <h1 class="card-title text-success">Thank You!</h1>
          <p class="card-text">Your message has been received. We will get back to you shortly.</p>
          <a href="/" class="btn btn-primary">Return Home</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Lab 4: GET /register - student registration form page (Bootstrap)
app.get('/register', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Student Registration</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body class="container py-5">
      <div class="card max-w-md mx-auto">
        <div class="card-body">
          <h2 class="card-title mb-4">Student Registration</h2>
          <form action="/register" method="POST">
            <div class="mb-3">
              <label class="form-label">Full Name</label>
              <input type="text" name="name" class="form-control" required>
            </div>
            <div class="mb-3">
              <label class="form-label">Registration Number</label>
              <input type="text" name="registrationNumber" class="form-control" required>
            </div>
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input type="email" name="email" class="form-control" required>
            </div>
            <button type="submit" class="btn btn-primary">Register</button>
            <a href="/" class="btn btn-link">Cancel</a>
          </form>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Lab 4: POST /register - receive the registration form
app.post('/register', (req, res) => {
  const { name, registrationNumber, email } = req.body;
  if (!name || !registrationNumber || !email) {
    return res.status(400).send('<h1>400 - Bad Request</h1><p>All fields are required.</p>');
  }
  const student = {
    id: students.length + 1,
    name,
    registrationNumber,
    email
  };
  students.push(student);
  console.log('New student registered:', student);
  res.redirect('/api/students');
});

// Lab 4: GET /api/students - view the data as JSON
app.get('/api/students', (req, res) => {
  res.json(students);
});

// Lab 2 custom 404 handler at the end
app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1><p>The requested resource does not exist.</p>');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
