
const fs = require("fs/promises");
const path = require("path");

const args = process.argv.slice(2);

const filePath = path.join(__dirname, "employees.json");
const counterPath = path.join(__dirname, "idCounter.json");

async function loadEmployees() {
    try {
        const data = await fs.readFile(filePath, "utf8");
        const employees = JSON.parse(data);

        if (!Array.isArray(employees)) {
            throw new Error("Invalid employee data format.");
        }

        return employees;
    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }
        throw error;
    }
}

async function saveEmployees(employees) {
    const data = JSON.stringify(employees, null, 2);
    await fs.writeFile(filePath, data);
}

async function getNextId(employees) {
    try {
        const data = await fs.readFile(counterPath, "utf8");
        const counter = JSON.parse(data);

        if (!Number.isInteger(counter.nextId) || counter.nextId < 1) {
            throw new Error("Invalid ID counter file.");
        }

        const maxId = employees.length === 0
            ? 0
            : Math.max(...employees.map(employee => employee.id));

        return Math.max(counter.nextId, maxId + 1);

    } catch (error) {
        if (error.code !== "ENOENT") {
            throw error;
        }

        return employees.length === 0
            ? 1
            : Math.max(...employees.map(employee => employee.id)) + 1;
    }
}

async function addEmployee() {
    const nameIndex = args.indexOf("--name");
    const roleIndex = args.indexOf("--role");
    const salaryIndex = args.indexOf("--salary");

    const name = args[nameIndex + 1];
    const role = args[roleIndex + 1];
    const salaryInput = args[salaryIndex + 1];
    const salary = Number(salaryInput);

    if (
        !name ||
        !role ||
        salaryInput === undefined ||
        !Number.isFinite(salary) ||
        salary <= 0
    ) {
        console.log("Error: Please provide valid name, role, and salary.");
        process.exitCode = 1;
        return;
    }

    const employees = await loadEmployees();

    const nextId = await getNextId(employees);

    const newEmployee = {
        id: nextId,
        name: name,
        role: role,
        salary: salary
    };

    await fs.writeFile(
        counterPath,
        JSON.stringify({ nextId: nextId + 1 }, null, 2)
    );

    employees.push(newEmployee);

    await saveEmployees(employees);

    console.log("Employee added successfully!");
    console.log(newEmployee);
}

async function listEmployees() {
    const employees = await loadEmployees();

    if (employees.length === 0) {
        console.log("No employees found.");
        return;
    }

    console.log("\nEmployee List");
    console.log("-------------------------");

    employees.forEach(employee => {
        console.log(`ID: ${employee.id}`);
        console.log(`Name: ${employee.name}`);
        console.log(`Role: ${employee.role}`);
        console.log(`Salary: ₹${employee.salary}`);
        console.log("-------------------------");
    });
}

async function deleteEmployee() {
    const id = Number(args[1]);

    if (!Number.isInteger(id) || id <= 0) {
        console.log("Please provide a valid employee ID.");
        process.exitCode = 1;
        return;
    }

    const employees = await loadEmployees();

    const index = employees.findIndex(employee => employee.id === id);

    if (index === -1) {
        console.log("Employee not found.");
        return;
    }

    employees.splice(index, 1);

    await saveEmployees(employees);

    console.log("Employee deleted successfully!");
}

async function main() {
    const command = args[0];

    if (command === "add") {
        await addEmployee();
    } else if (command === "list") {
        await listEmployees();
    } else if (command === "delete") {
        await deleteEmployee();
    } else {
        console.log("Invalid command.");
        console.log("Available commands: add, list, delete");
        process.exitCode = 1;
    }
}

main().catch(error => {
    console.error("Error:", error.message);
    process.exitCode = 1;
});
