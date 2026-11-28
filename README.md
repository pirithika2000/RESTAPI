# REST API using Express.js and MongoDB

## Project Overview

This project demonstrates the development of a REST API using Node.js, Express.js and MongoDB with Mongoose.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/persons` | Retrieve all persons |
| POST | `/insertMany` | Insert multiple employees |
| GET | `/femalesOver30` | Find female employees aged 30 or above |
| GET | `/countPersons` | Count employee records |
| PUT | `/updateManyPersons` | Update multiple employees |
| DELETE | `/deleteManyPersons` | Delete multiple employees |

## Installation

1. Clone this repository.
2. Run `npm install`.
3. Create a `.env` file and add your MongoDB connection string as `MONGO_URI`.
4. Run `node index.js`.
5. Open `http://localhost:3000`.

## Security

The `.env` file is excluded from Git using `.gitignore`. Never upload database credentials.

## Author

Pirithika
