# Task Management API

A simple CRUD API built with Node.js, Express.js, and SQLite.

## Technologies Used

- Node.js
- Express.js
- SQLite
- better-sqlite3
- Swagger UI

## Database

This project uses SQLite to store tasks permanently.

SQLite was chosen because it is lightweight and does not require a separate database server.

The database file is:

tasks.db

The database is automatically created when the application starts if it does not already exist.

The `tasks` table contains:

- id
- title
- done

## How to Run the Project

Install the dependencies:

npm install

Start the server:

npm start

The server runs on:

http://localhost:3000

## API Documentation

Swagger UI is available at:

http://localhost:3000/api-docs

## Example SQL Query

One of the SQL queries used during testing was:

SELECT * FROM tasks;

This query returns all tasks stored in the database.

## Database Screenshot

The database was opened using DB Browser for SQLite.

The screenshot shows the `tasks` table and its stored records.

## Features

- Get all tasks
- Get task by ID
- Create a task
- Update a task
- Delete a task
- SQLite database persistence
- Swagger API documentation

## Database Screenshot

The database was opened using DB Browser for SQLite.

Screenshots of the SQL queries and database results are available here:

[View Database Screenshots](database.screenshort/)