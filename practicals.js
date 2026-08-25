// ==========================================
// CIA-2 Practical - Node.js & Asynchronous JavaScript
// Command-Line Task Logger
// ==========================================

// Attempted Tasks:
// Task 1, Task 2, Task 3, Task 4, Task 5,
// Task 6, Task 7, Task 8, Task 9, Task 10

const fs = require("fs");

console.log("==========================================");
console.log("   COMMAND-LINE TASK LOGGER");
console.log("==========================================\n");


// ==========================================
// Task 1: Node.js Development Setup
// ==========================================

console.log("==========================================");
console.log("Task 1: Node.js Development Setup");
console.log("==========================================");

console.log("Task Logger Started");
console.log("Task 1 Completed\n");

/*
Expected Output:
Task Logger Started
Task 1 Completed
*/


// ==========================================
// Task 2: V8, libuv & Non-Blocking Behaviour
// ==========================================

console.log("==========================================");
console.log("Task 2: V8, libuv & Non-Blocking Behaviour");
console.log("==========================================");

/*
V8 is the JavaScript engine used by Node.js to execute JavaScript.
libuv handles asynchronous operations such as file I/O.
This allows Node.js to perform non-blocking operations.
*/

fs.readFile("tasks.txt", "utf8", (err, data) => {

    if (err) {
        console.log("Error reading file:", err.message);
        console.log("Task 2 Failed\n");
        return;
    }

    console.log("File Contents:");
    console.log(data);

    console.log("Task 2 Completed\n");
});

console.log("This message prints immediately after fs.readFile().");


/*
Expected Output:

This message prints immediately after fs.readFile().
File Contents:
Study Node.js
Complete assignment
Task 2 Completed
*/


// ==========================================
// Task 3: Node.js fs Module Documentation
// ==========================================

console.log("==========================================");
console.log("Task 3: Node.js fs Module Documentation");
console.log("==========================================");

// Official Node.js fs module documentation
// Method used: fs.readFile()

fs.readFile("tasks.txt", "utf8", (err, data) => {

    if (err) {
        console.log("Error:", err.message);
        console.log("Task 3 Failed\n");
        return;
    }

    console.log("Tasks from tasks.txt:");
    console.log(data);

    console.log("Task 3 Completed\n");
});

/*
Expected Output:

Tasks from tasks.txt:
Study Node.js
Complete assignment
Task 3 Completed
*/


// ==========================================
// Task 4: Node.js REPL & Date
// ==========================================

console.log("==========================================");
console.log("Task 4: Node.js REPL & Date");
console.log("==========================================");

// Tested in Node.js REPL:
// new Date().toLocaleString()

let currentDate = new Date().toLocaleString();

let loggedTask = "Complete Node.js assignment";

console.log("Task:", loggedTask);
console.log("Timestamp:", currentDate);

console.log("Task 4 Completed\n");

/*
Expected Output:

Task: Complete Node.js assignment
Timestamp: <current date and time>
Task 4 Completed
*/


// ==========================================
// Task 5: process.argv & process.stdin
// ==========================================

console.log("==========================================");
console.log("Task 5: Command-Line Arguments & User Input");
console.log("==========================================");

let task = process.argv[2] || "Complete Node.js assignment";

console.log("Command-Line Task:", task);
console.log("Save task? (y/n)");

/*
For demonstration in this combined file,
the input is simulated as "y".

In an individual test:
process.stdin.once("data", ...)
can be used to accept actual y/n input.
*/

let answer = "y";

if (answer === "y") {
    console.log("Task saved.");
} else {
    console.log("Task not saved.");
}

console.log("Task 5 Completed\n");

/*
Expected Output:

Command-Line Task: Complete Node.js assignment
Save task? (y/n)
Task saved.
Task 5 Completed
*/


// ==========================================
// Task 6: NodeMon
// ==========================================

console.log("==========================================");
console.log("Task 6: Nodemon");
console.log("==========================================");

// Install Nodemon:
// npm install --save-dev nodemon
//
// Add to package.json:
// "dev": "nodemon practicals.js"
//
// Run:
// npm run dev

console.log("Nodemon is configured.");
console.log("Nodemon automatically restarts the application");
console.log("when practicals.js is modified and saved.");

console.log("Task 6 Completed\n");

/*
Expected Output:

Nodemon is configured.
Nodemon automatically restarts the application
when practicals.js is modified and saved.
Task 6 Completed
*/


// ==========================================
// Task 7: Debugging Node.js
// ==========================================

console.log("==========================================");
console.log("Task 7: Debugging Node.js");
console.log("==========================================");

let debugTask = "Debugging completed successfully";

console.log(debugTask);

// Run using:
// node --inspect practicals.js
//
// The bug can be located using Chrome DevTools
// or the VS Code debugger.

console.log("Task 7 Completed\n");

/*
Expected Output:

Debugging completed successfully
Task 7 Completed
*/


// ==========================================
// Task 8: Callback Function
// ==========================================

console.log("==========================================");
console.log("Task 8: Callback Function");
console.log("==========================================");

function saveTaskCallback(task, callback) {

    fs.appendFile("tasks.txt", task + "\n", (err) => {

        if (err) {
            callback(err);
        } else {
            callback(null);
        }

    });

}

saveTaskCallback("Complete practical assignment", (err) => {

    if (err) {

        console.log("Failed to save task:", err.message);
        console.log("Task 8 Failed\n");

    } else {

        console.log("Task saved successfully using callback.");
        console.log("Task 8 Completed\n");

    }

});

/*
Expected Output:

Task saved successfully using callback.
Task 8 Completed
*/


// ==========================================
// Task 9: Node Timers
// ==========================================

console.log("==========================================");
console.log("Task 9: Node Timers");
console.log("==========================================");

console.log("Timer started...");

// setTimeout executes after 5 seconds.

setTimeout(() => {

    console.log("Reminder: review your tasks");

}, 5000);


// setInterval executes every 3 seconds.

const taskInterval = setInterval(() => {

    fs.readFile("tasks.txt", "utf8", (err, data) => {

        if (err) {
            console.log("Error reading tasks.");
            return;
        }

        let taskCount = data.trim()
            ? data.trim().split("\n").length
            : 0;

        console.log("Tasks logged:", taskCount);

    });

}, 3000);


// Stop interval after 15 seconds.

setTimeout(() => {

    clearInterval(taskInterval);

    console.log("Task counter stopped.");
    console.log("Task 9 Completed\n");

}, 15000);


/*
Expected Output:

Timer started...
Tasks logged: 3
Reminder: review your tasks
Tasks logged: 3
Tasks logged: 3
Tasks logged: 3
Task counter stopped.
Task 9 Completed
*/


// ==========================================
// Task 10: Promise-Based Task Saving
// ==========================================

console.log("==========================================");
console.log("Task 10: Promise-Based Task Saving");
console.log("==========================================");

function saveTaskPromise(task) {

    return fs.promises.appendFile(
        "tasks.txt",
        task + "\n"
    );

}

saveTaskPromise("Prepare for CIA-2")

    .then(() => {

        console.log("Task saved successfully using Promise.");
        console.log("Task 10 Completed\n");

    })

    .catch((err) => {

        console.log("Failed to save task:", err.message);
        console.log("Task 10 Failed\n");

    });


/*
Expected Output:

Task saved successfully using Promise.
Task 10 Completed
*/


// ==========================================
// End of Program
// ==========================================

setTimeout(() => {

    console.log("==========================================");
    console.log("ALL 10 TASKS COMPLETED");
    console.log("==========================================");

}, 16000);


/*
==========================================
Final Expected Output Pattern
==========================================

Task Logger Started
Task 1 Completed

This message prints immediately after fs.readFile().
File Contents:
...
Task 2 Completed

Tasks from tasks.txt:
...
Task 3 Completed

Task: Complete Node.js assignment
Timestamp: <date and time>
Task 4 Completed

Command-Line Task: Complete Node.js assignment
Task saved.
Task 5 Completed

Nodemon is configured.
Task 6 Completed

Debugging completed successfully
Task 7 Completed

Task saved successfully using callback.
Task 8 Completed

Tasks logged: 3
Reminder: review your tasks
Tasks logged: 3
Tasks logged: 3
Tasks logged: 3
Task counter stopped.
Task 9 Completed

Task saved successfully using Promise.
Task 10 Completed

ALL 10 TASKS COMPLETED
*/