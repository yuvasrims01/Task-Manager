const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

let tasks = [
    {
        name: "Design Login Page",
        description: "Create wireframe and layout",
        assignedTo: "John",
        dueDate: "2026-02-25",
        status: "TODO"
    },
    {
        name: "API Integration",
        description: "Connect frontend to backend",
        assignedTo: "Sara",
        dueDate: "2026-02-28",
        status: "IN PROGRESS"
    },
    {
        name: "Testing Module",
        description: "Perform unit testing",
        assignedTo: "Mike",
        dueDate: "2026-03-02",
        status: "REVIEW"
    },
    {
        name: "Deploy Project",
        description: "Deploy to production",
        assignedTo: "Anna",
        dueDate: "2026-03-05",
        status: "DONE"
    },
    {
        name: "Create Documentation",
        description: "Prepare project documentation",
        assignedTo: "David",
        dueDate: "2026-03-10",
        status: "TODO"
    }
];

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        taskList.innerHTML += `
            <div class="col-md-4">
                <div class="card shadow-sm h-100">
                    <div class="card-body">
                        <h5 class="card-title">${task.name}</h5>
                        <p class="card-text">${task.description}</p>
                        <p><strong>Assigned To:</strong> ${task.assignedTo}</p>
                        <p><strong>Due Date:</strong> ${task.dueDate}</p>
                        <span class="badge bg-secondary">${task.status}</span>
                    </div>
                </div>
            </div>
        `;
    });
}

function validateForm(name, description, assignedTo, dueDate, status) {
    let isValid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("descriptionError").innerText = "";
    document.getElementById("assignedError").innerText = "";
    document.getElementById("dateError").innerText = "";
    document.getElementById("statusError").innerText = "";

    if (name.trim() === "") {
        document.getElementById("nameError").innerText = "Task Name is required";
        isValid = false;
    }

    if (description.trim() === "") {
        document.getElementById("descriptionError").innerText = "Description is required";
        isValid = false;
    }

    if (assignedTo.trim() === "") {
        document.getElementById("assignedError").innerText = "Assigned To is required";
        isValid = false;
    }

    if (dueDate === "") {
        document.getElementById("dateError").innerText = "Due Date is required";
        isValid = false;
    }

    if (status === "") {
        document.getElementById("statusError").innerText = "Status is required";
        isValid = false;
    }

    return isValid;
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("taskName").value;
    const description = document.getElementById("description").value;
    const assignedTo = document.getElementById("assignedTo").value;
    const dueDate = document.getElementById("dueDate").value;
    const status = document.getElementById("status").value;

    if (validateForm(name, description, assignedTo, dueDate, status)) {

        tasks.push({
            name,
            description,
            assignedTo,
            dueDate,
            status
        });

        renderTasks();
        taskForm.reset();
    }
});

renderTasks();
