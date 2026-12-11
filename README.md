# Employee Manager CLI

A command-line Employee Management System built using Node.js.

## Features

- Add new employees.
- View all employees.
- Delete employees using their ID.
- Store employee information in JSON files.
- Generate unique employee IDs.
- Validate employee details.
- Use asynchronous file operations with async/await.

## Technologies Used

- Node.js
- JavaScript
- File System (fs/promises)
- Path Module
- JSON

## Project Structure

```text
EmployeeManager/
├── emp.js
├── employees.json
├── idCounter.json
├── README.md
└── .gitignore
```

Note: `employees.json` and `idCounter.json` are automatically created by the application.

## How to Run

Make sure Node.js is installed.

### Add an Employee

```bash
node emp.js add --name "Ananya Rao" --role Developer --salary 55000
```

### List All Employees

```bash
node emp.js list
```

### Delete an Employee

```bash
node emp.js delete 1
```

Replace `1` with the employee ID you want to delete.

## Learning Outcomes

- Understanding Node.js fundamentals.
- Working with command-line arguments.
- Using asynchronous JavaScript.
- Reading and writing JSON files.
- Handling errors and validating inputs.

## Author

B. Srinidhi Vigneshwari