
document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements
    const searchInput = document.getElementById("searchInput");
    const taskDueDate = document.getElementById("taskDueDate");
    const taskPriority = document.getElementById("taskPriority");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskList = document.getElementById("taskList");

    const totalTasks = document.getElementById("totalTasks");
    const completedTasks = document.getElementById("completedTasks");
    const pendingTasks = document.getElementById("pendingTasks");

    const filterButtons = document.querySelectorAll(".filter-btn");

    // Load saved tasks
    let tasks = [];

    try {
        tasks = JSON.parse(
            localStorage.getItem("taskTrackerTasks")
        ) || [];
    } catch (error) {
        console.error("Error loading tasks:", error);
    }

    // Support older tasks
    tasks = tasks.map(task => ({
        ...task,
        priority: task.priority || "Medium",
        dueDate: task.dueDate || ""
    }));

    let currentFilter = "all";

    // Get today's date in local time
    function getToday() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    // Save tasks
    function saveTasks() {
        localStorage.setItem(
            "taskTrackerTasks",
            JSON.stringify(tasks)
        );
    }

    // Update dashboard statistics
    function updateStats() {

        const total = tasks.length;

        const completed = tasks.filter(
            task => task.completed
        ).length;

        totalTasks.textContent = total;
        completedTasks.textContent = completed;
        pendingTasks.textContent = total - completed;
    }

    // Display tasks
    function displayTasks() {

        taskList.innerHTML = "";

       
const searchTerm = searchInput.value.trim().toLowerCase();

const filteredTasks = tasks.filter(task => {

    const matchesStatus =
        currentFilter === "completed"
            ? task.completed
            : currentFilter === "pending"
                ? !task.completed
                : true;

    const matchesSearch = task.text
        .toLowerCase()
        .includes(searchTerm);

    return matchesStatus && matchesSearch;
});

        filteredTasks.forEach(task => {

            const li = document.createElement("li");

            // Task name
            const taskName = document.createElement("span");
            taskName.textContent = task.text;

            if (task.completed) {
                taskName.style.textDecoration = "line-through";
                taskName.style.color = "gray";
            }

            // Priority badge
            const priorityBadge = document.createElement("span");

            priorityBadge.textContent = task.priority;
            priorityBadge.className =
                "priority-badge " + task.priority.toLowerCase();

            // Due date
            const dateLabel = document.createElement("span");
            dateLabel.className = "due-date";

            if (task.dueDate) {

                const [year, month, day] = task.dueDate.split("-");

                dateLabel.textContent =
                    `Due: ${day}-${month}-${year}`;

                // Check overdue status
                if (!task.completed && task.dueDate < getToday()) {

                    dateLabel.textContent =
                        `OVERDUE: ${day}-${month}-${year}`;

                    dateLabel.classList.add("overdue");
                }

            } else {
                dateLabel.textContent = "No due date";
            }

// Edit Task Button
const editBtn = document.createElement("button");

editBtn.textContent = "Edit";
editBtn.style.background = "#0d9488";

editBtn.addEventListener("click", function () {

    // Edit task name
    const updatedText = prompt(
        "Enter updated task name:",
        task.text
    );

    if (updatedText === null) {
        return;
    }

    if (updatedText.trim() === "") {
        alert("Task name cannot be empty!");
        return;
    }

    // Edit priority
    const updatedPriority = prompt(
        "Enter priority: High, Medium or Low",
        task.priority
    );

    if (updatedPriority === null) {
        return;
    }

    const validPriority = ["High", "Medium", "Low"];

    const normalizedPriority = validPriority.find(
        p => p.toLowerCase() === updatedPriority.trim().toLowerCase()
    );

    if (!normalizedPriority) {
        alert("Please enter High, Medium or Low.");
        return;
    }

    // Edit due date
    const updatedDate = prompt(
        "Enter due date (YYYY-MM-DD), or leave empty:",
        task.dueDate || ""
    );

    if (updatedDate === null) {
        return;
    }

    if (
        updatedDate.trim() !== "" &&
        !/^\d{4}-\d{2}-\d{2}$/.test(updatedDate.trim())
    ) {
        alert("Please enter the date in YYYY-MM-DD format.");
        return;
    }

    // Update existing task
    task.text = updatedText.trim();
    task.priority = normalizedPriority;
    task.dueDate = updatedDate.trim();

    saveTasks();
    displayTasks();

});

            // Complete / Undo button
            const completeBtn = document.createElement("button");

            completeBtn.textContent = task.completed
                ? "Undo"
                : "Complete";

            completeBtn.addEventListener("click", function () {

                task.completed = !task.completed;

                saveTasks();
                displayTasks();
            });

            // Delete button
            const deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Delete";
            deleteBtn.style.background = "#dc2626";

            deleteBtn.addEventListener("click", function () {

                tasks = tasks.filter(
                    item => item.id !== task.id
                );

                saveTasks();
                displayTasks();
            });
li.appendChild(taskName);
li.appendChild(priorityBadge);
li.appendChild(dateLabel);
li.appendChild(editBtn);
li.appendChild(completeBtn);
li.appendChild(deleteBtn);

            taskList.appendChild(li);
        });

        updateStats();
    }

    // Add a new task
    function addTask() {

        const taskText = taskInput.value.trim();
        const selectedPriority = taskPriority.value;
        const selectedDate = taskDueDate.value;

        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        const newTask = {
            id: Date.now(),
            text: taskText,
            priority: selectedPriority,
            dueDate: selectedDate,
            completed: false
        };

        tasks.push(newTask);

        saveTasks();

        taskInput.value = "";
        taskDueDate.value = "";

        displayTasks();
    }

    // Add task button
    addTaskBtn.addEventListener("click", addTask);

    // Enter key support
    taskInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            addTask();
        }
    });

    // Filter functionality
    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            currentFilter = button.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            displayTasks();
        });
    });

    // Initial display
    saveTasks();
    displayTasks();

});
// Search functionality
searchInput.addEventListener("input", function () {
    displayTasks();
});