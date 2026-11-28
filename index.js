
require('dotenv').config();

const express = require('express');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Import MongoDB functions from Week4lab.js
const {
    insertOne,
    insertMany,
    findAll,
    countDocuments,
    findFemalesOver30,
    deleteManyPersons,
    updateManyPersons
} = require('./Week4lab');
const { error } = require('console');


// =====================================
// 1. BASIC EXPRESS ROUTES
// =====================================

app.get('/', (req, res) => {
    res.send('Hello! This is my first Express application.');
});

app.get('/about', (req, res) => {
    res.send('This is a basic Express application');
});

app.get('/users/:userId/books/:bookId', (req, res) => {
    res.send(req.params);
});


// =====================================
// 2. STUDENT JSON ROUTES
// =====================================

app.get('/GetStudents', (req, res) => {

    fs.readFile(path.join(__dirname, 'Students.json'), 'utf8', (err, data) => {

        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }

        try {
            res.status(200).json({
                status: true,
                statusCode: 200,
                requestedAt: new Date().toISOString(),
                requestUrl: req.originalUrl,
                requestMethod: req.method,
                studentData: JSON.parse(data)
            });

        } catch (error) {
            res.status(500).json({
                status: false,
                message: 'Invalid Students.json file'
            });
        }
    });
});


app.get('/GetStudent/:id', (req, res) => {

    fs.readFile(path.join(__dirname, 'Students.json'), 'utf8', (err, data) => {

        if (err) {
            return res.status(500).json({
                status: false,
                message: 'Error reading Students.json'
            });
        }

        try {
            const students = JSON.parse(data);
            const student = students['Student' + req.params.id];

            if (student) {
                res.status(200).json(student);

            } else {
                res.status(404).json({
                    status: false,
                    statusCode: 404,
                    message: 'Student Not Found',
                    requestedAt: new Date().toISOString(),
                    requestUrl: req.originalUrl,
                    requestMethod: req.method
                });
            }

        } catch (error) {
            res.status(500).json({
                status: false,
                message: 'Invalid Students.json file'
            });
        }
    });
});


// =====================================
// 3. STUDENT HTML FORM
// =====================================

app.get('/studentinfo', (req, res) => {
    res.sendFile(path.join(__dirname, 'StudentInfo.html'));
});

app.post('/submit-data', (req, res) => {

    const name = req.body.firstName + ' ' + req.body.lastName;
    const age = req.body.myAge;
    const Gender = 'Gender: ' + req.body.gender;
    const qual = 'Qualification: ' + req.body.Qual;

    res.status(200).json({
        status: true,
        message: 'Form Details',
        data: {
            name: name,
            age: age,
            gender: Gender,
            qualification: qual
        }
    });
});


// =====================================
// 4. EMPLOYEE HTML FORM
// =====================================

app.get('/Showform', (req, res) => {
    res.sendFile(path.join(__dirname, 'Personform.html'));
});


// =====================================
// 5. INSERT ONE EMPLOYEE
// POST /insertOne
// =====================================

app.post('/insertOne', async (req, res) => {

    try {

        const result = await insertOne(
            req.body.name,
            req.body.age,
            req.body.gender,
            req.body.salary
        );

        res.status(201).json({
            status: true,
            message: 'Person inserted successfully',
            data: result
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});


// =====================================
// 6. FIND ALL EMPLOYEES
// GET /persons
// =====================================


app.get('/persons', async (req, res) => {
    try {
        const persons = await findAll();

        res.status(200).json(persons);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: 'Error retrieving persons',
            error: err.message
        });
    }
});



// =====================================
// 7. INSERT MANY EMPLOYEES
// POST /insertMany
// =====================================

app.post('/insertMany', async (req, res) => {

    try {

        const employees = req.body.employees;

        if (!Array.isArray(employees) || employees.length === 0) {
            return res.status(400).json({
                status: false,
                message: 'Please provide an employees array'
            });
        }

        const result = await insertMany(employees);

        res.status(201).json({
            status: true,
            message: 'Multiple employees inserted successfully',
            data: result
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});


// =====================================
// 8. FIND FEMALES OVER 30
// GET /femalesOver30
// =====================================

app.get('/femalesOver30', async (req, res) => {

    try {

        const result = await findFemalesOver30();

        res.status(200).json({
            status: true,
            message: 'Female employees aged 30 or above',
            data: result
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});


// =====================================
// 9. COUNT EMPLOYEES
// GET /countPersons
// =====================================

app.get('/countPersons', async (req, res) => {

    try {

        const result = await countDocuments();

        res.status(200).json({
            status: true,
            message: 'Total employee records',
            count: result
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});


// =====================================
// 10. UPDATE MANY EMPLOYEES
// PUT /updateManyPersons
// =====================================

app.put('/updateManyPersons', async (req, res) => {

    try {

        const { filter, update } = req.body;

        if (
            !filter || typeof filter !== 'object' ||
            Array.isArray(filter) || Object.keys(filter).length === 0 ||
            !update || typeof update !== 'object' ||
            Array.isArray(update) || Object.keys(update).length === 0
        ) {
            return res.status(400).json({
                status: false,
                message: 'Please provide a non-empty filter and update object'
            });
        }

        const result = await updateManyPersons(filter, update);

        res.status(200).json({
            status: true,
            message: 'Employees updated successfully',
            data: result
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});


// =====================================
// 11. DELETE MANY EMPLOYEES
// DELETE /deleteManyPersons
// =====================================

app.delete('/deleteManyPersons', async (req, res) => {

    try {

        const filter = req.body.filter;

        if (
            !filter || typeof filter !== 'object' ||
            Array.isArray(filter) || Object.keys(filter).length === 0
        ) {
            return res.status(400).json({
                status: false,
                message: 'Please provide a non-empty filter'
            });
        }

        const result = await deleteManyPersons(filter);

        res.status(200).json({
            status: true,
            message: 'Employees deleted successfully',
            data: result
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});


// =====================================
// 12. CONNECT TO MONGODB AND START SERVER
// =====================================

async function startServer() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log('Connected to MongoDB');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (err) {

        console.error('MongoDB connection failed:', err.message);

        process.exit(1);
    }
}

startServer();
