// Tab Management
function showTab(tabName) {
  // Hide all tab contents
  const tabContents = document.querySelectorAll(".tab-content")
  tabContents.forEach((content) => {
    content.classList.remove("active")
  })

  // Remove active class from all tab buttons
  const tabButtons = document.querySelectorAll(".tab-btn")
  tabButtons.forEach((button) => {
    button.classList.remove("active")
  })

  // Show selected tab content
  document.getElementById(tabName).classList.add("active")

  // Add active class to clicked button
  event.target.classList.add("active")
}

// File Upload Handling
function handleFileUpload(input) {
  const files = input.files
  if (files.length > 0) {
    showNotification(`${files.length} file(s) uploaded successfully!`, "success")

    // Simulate adding files to processing queue
    setTimeout(() => {
      updateProcessingQueue(files)
    }, 1000)
  }
}

function updateProcessingQueue(files) {
  const queue = document.querySelector(".document-list")

  Array.from(files).forEach((file, index) => {
    const item = document.createElement("div")
    item.className = "document-item"
    item.innerHTML = `
            <div>
                <strong>${file.name}</strong>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 0%;"></div>
                </div>
                <small style="color: #718096;">Queued for processing...</small>
            </div>
            <button class="btn" style="padding: 8px 15px; font-size: 0.9rem;">
                <i class="fas fa-eye"></i> Preview
            </button>
        `

    queue.appendChild(item)

    // Simulate processing progress
    setTimeout(
      () => {
        simulateProcessing(item)
      },
      (index + 1) * 2000,
    )
  })
}

function simulateProcessing(item) {
  const progressBar = item.querySelector(".progress-fill")
  const statusText = item.querySelector("small")
  let progress = 0

  const interval = setInterval(() => {
    progress += Math.random() * 20
    if (progress >= 100) {
      progress = 100
      clearInterval(interval)
      statusText.textContent = "✓ Processing complete"
      statusText.style.color = "#38a169"

      const button = item.querySelector("button")
      button.innerHTML = '<i class="fas fa-download"></i> Download'
      button.className = "btn btn-secondary"
    } else {
      statusText.textContent = "Processing... Extracting data fields"
    }

    progressBar.style.width = progress + "%"
  }, 1000)
}

// Document Processing Functions
function processDocuments() {
  showNotification("Starting document processing...", "info")

  // Simulate processing start
  setTimeout(() => {
    showNotification("Documents are being processed in the background", "success")
  }, 2000)
}

function showTemplates() {
  showNotification("Opening document templates library...", "info")
}

function exportResults() {
  showNotification("Exporting processing results...", "success")
}

// Data Comparison Functions
function startComparison() {
  showNotification("Starting new document comparison...", "info")

  // Simulate comparison process
  setTimeout(() => {
    showNotification("Comparison analysis complete! Check results below.", "success")
  }, 3000)
}

function loadComparisonTemplate() {
  showNotification("Loading previous comparison template...", "info")
}

// Client Portal Functions
function addNewClient() {
  const clientName = prompt("Enter client company name:")
  if (clientName) {
    showNotification(`New client "${clientName}" added successfully!`, "success")
  }
}

function managePermissions() {
  showNotification("Opening permission management panel...", "info")
}

function viewClientActivity() {
  showNotification("Loading client activity dashboard...", "info")
}

// Task Management Functions
function createNewTask() {
  const taskTitle = prompt("Enter task title:")
  if (taskTitle) {
    showNotification(`New task "${taskTitle}" created!`, "success")

    // Add task to "To Do" column
    const todoColumn = document.querySelector(".task-column")
    const newTask = document.createElement("div")
    newTask.className = "task-item"
    newTask.innerHTML = `
            <h5>${taskTitle}</h5>
            <p style="color: #718096; font-size: 0.9rem; margin: 8px 0;">New task created by user</p>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="task-priority priority-medium">Medium</span>
                <small style="color: #a0aec0;">Due: Next Week</small>
            </div>
        `
    newTask.onclick = () => openTaskModal("new-task")
    todoColumn.appendChild(newTask)
  }
}

function filterTasks() {
  showNotification("Opening task filter options...", "info")
}

function exportTasks() {
  showNotification("Exporting task board data...", "success")
}

function openTaskModal(taskId) {
  const modal = document.getElementById("taskModal")
  const title = document.getElementById("modalTaskTitle")
  const content = document.getElementById("modalTaskContent")

  // Sample task data
  const taskData = {
    task1: {
      title: "Process ABC Logistics Invoice Batch",
      description: "Review and validate 15 invoices from client upload",
      priority: "High",
      assignee: "John Smith",
      dueDate: "Today",
      status: "To Do",
    },
    task4: {
      title: "Data Comparison - Global Freight",
      description: "Comparing PDF vs Excel data formats for accuracy verification",
      priority: "Medium",
      assignee: "Sarah Johnson",
      dueDate: "Tomorrow",
      status: "In Progress",
    },
  }

  const task = taskData[taskId] || {
    title: "Task Details",
    description: "Task information not available",
    priority: "Medium",
    assignee: "Unassigned",
    dueDate: "Not set",
    status: "Unknown",
  }

  title.textContent = task.title
  content.innerHTML = `
        <div style="margin: 20px 0;">
            <p><strong>Description:</strong> ${task.description}</p>
            <p><strong>Priority:</strong> <span class="task-priority priority-${task.priority.toLowerCase()}">${task.priority}</span></p>
            <p><strong>Assignee:</strong> ${task.assignee}</p>
            <p><strong>Due Date:</strong> ${task.dueDate}</p>
            <p><strong>Status:</strong> ${task.status}</p>
        </div>
        <div style="display: flex; gap: 10px; margin-top: 20px;">
            <button class="btn" onclick="updateTaskStatus('${taskId}')">
                <i class="fas fa-edit"></i> Update Status
            </button>
            <button class="btn btn-secondary" onclick="assignTask('${taskId}')">
                <i class="fas fa-user"></i> Reassign
            </button>
            <button class="btn btn-danger" onclick="deleteTask('${taskId}')">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `

  modal.style.display = "block"
}

function closeTaskModal() {
  document.getElementById("taskModal").style.display = "none"
}

function updateTaskStatus(taskId) {
  showNotification("Task status updated!", "success")
  closeTaskModal()
}

function assignTask(taskId) {
  const assignee = prompt("Enter assignee name:")
  if (assignee) {
    showNotification(`Task assigned to ${assignee}`, "success")
    closeTaskModal()
  }
}

function deleteTask(taskId) {
  if (confirm("Are you sure you want to delete this task?")) {
    showNotification("Task deleted successfully", "success")
    closeTaskModal()
  }
}

// Integration Functions
function addIntegration() {
  showNotification("Opening integration marketplace...", "info")
}

function testConnections() {
  showNotification("Testing all integration connections...", "info")

  setTimeout(() => {
    showNotification("Connection test completed! 5/6 integrations are healthy.", "success")
  }, 3000)
}

function viewApiDocs() {
  showNotification("Opening API documentation...", "info")
}

// Utility Functions
function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div")
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 20px;
        border-radius: 6px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 320px;
        box-shadow: 0 10px 15px rgba(0,0,0,0.1);
        font-size: 0.875rem;
    `

  switch (type) {
    case "success":
      notification.style.background = "#16a34a"
      break
    case "error":
      notification.style.background = "#dc2626"
      break
    case "warning":
      notification.style.background = "#d97706"
      break
    default:
      notification.style.background = "#3b82f6"
  }

  notification.textContent = message
  document.body.appendChild(notification)

  // Remove notification after 4 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 4000)
}

// Add CSS animations
const style = document.createElement("style")
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)

// Close modal when clicking outside
window.onclick = (event) => {
  const modal = document.getElementById("taskModal")
  if (event.target === modal) {
    closeTaskModal()
  }
}

// Initialize dashboard with some sample data updates
document.addEventListener("DOMContentLoaded", () => {
  // Simulate real-time updates
  setInterval(() => {
    const statNumbers = document.querySelectorAll(".stat-number")
    statNumbers.forEach((stat) => {
      if (stat.textContent.includes(",")) {
        const currentNum = Number.parseInt(stat.textContent.replace(",", ""))
        const newNum = currentNum + Math.floor(Math.random() * 3)
        stat.textContent = newNum.toLocaleString()
      }
    })
  }, 30000) // Update every 30 seconds

  // Show welcome message
  setTimeout(() => {
    showNotification("Welcome to Seagull Logistics Platform!", "success")
  }, 1000)
})

// Drag and drop functionality for file uploads
document.addEventListener("DOMContentLoaded", () => {
  const uploadArea = document.querySelector(".upload-area")

  if (uploadArea) {
    uploadArea.addEventListener("dragover", function (e) {
      e.preventDefault()
      this.style.background = "#f1f5f9"
      this.style.borderColor = "#3b82f6"
    })

    uploadArea.addEventListener("dragleave", function (e) {
      e.preventDefault()
      this.style.background = "#f8fafc"
      this.style.borderColor = "#cbd5e1"
    })

    uploadArea.addEventListener("drop", function (e) {
      e.preventDefault()
      this.style.background = "#f8fafc"
      this.style.borderColor = "#cbd5e1"

      const files = e.dataTransfer.files
      if (files.length > 0) {
        handleFileUpload({ files: files })
      }
    })
  }
})
