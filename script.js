
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
let searchQuery = "";
let filterByCategory = { study: false, personal: false, inbox: false };
let focusHours = parseInt(localStorage.getItem("focusHours")) || 0;
let streak = parseInt(localStorage.getItem("streak")) || 0;
let lastCompletedDate = localStorage.getItem("lastCompletedDate") || null;


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function saveFocusAndStreak() {
  localStorage.setItem("focusHours", focusHours);
  localStorage.setItem("streak", streak);
  if (lastCompletedDate) localStorage.setItem("lastCompletedDate", lastCompletedDate);
}

function handleEnter(event) {
  if (event.key === "Enter") addTask();
}

function addTask() {
  const text = document.getElementById("taskInput").value.trim();
  const deadline = document.getElementById("deadlineInput").value;
  const category = document.getElementById("category").value;

  if (text === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push({
    text,
    deadline,
    category,
    completed: false,
    favorite: false,
    createdAt: new Date().toISOString(),
    completedAt: null
  });

  saveTasks();
  renderTasks();

  document.getElementById("taskInput").value = "";
  document.getElementById("deadlineInput").value = "";
}


function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  if (tasks[index].completed) {
    tasks[index].completedAt = new Date().toISOString();
    // Streak logic
    const today = new Date().toISOString().slice(0, 10);
    if (lastCompletedDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      if (lastCompletedDate === yesterday) {
        streak++;
      } else {
        streak = 1;
      }
      lastCompletedDate = today;
      saveFocusAndStreak();
    }
    // Focus hours: +1 per completed task (demo purpose)
    focusHours++;
    saveFocusAndStreak();
  } else {
    tasks[index].completedAt = null;
  }
  saveTasks();
  renderTasks();
}

function toggleFavorite(index, event) {
  event.stopPropagation();
  tasks[index].favorite = !tasks[index].favorite;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  if (confirm("Delete this task?")) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
}

function filterTasks(type) {
  currentFilter = type;
  searchQuery = "";
  document.getElementById("searchInput").value = "";
  updateActiveFilter();
  renderTasks();
}

function updateActiveFilter() {
  document.querySelectorAll(".filter-item").forEach(item => {
    item.classList.remove("active");
  });
  const activeItem = Array.from(document.querySelectorAll(".filter-item")).find(
    item => item.textContent.toLowerCase().includes(currentFilter)
  );
  if (activeItem) activeItem.classList.add("active");
}

function searchTasks() {
  searchQuery = document.getElementById("searchInput").value.toLowerCase();
  document.getElementById("sectionTitle").textContent = "Search Results";
  renderTasks();
}

function applyFilters() {
  filterByCategory.study = document.getElementById("filterStudy").checked;
  filterByCategory.personal = document.getElementById("filterPersonal").checked;
  filterByCategory.inbox = document.getElementById("filterInbox").checked;
  renderTasks();
}

function getCategoryColor(category) {
  const colors = {
    study: "#6366f1",
    personal: "#8b5cf6",
    inbox: "#06b6d4"
  };
  return colors[category] || "#6b7280";
}

function getTimeFormatted(deadline) {
  if (!deadline) return "No deadline";
  const date = new Date(deadline + "T00:00:00");
  return date.toLocaleDateString([], {month: 'short', day: 'numeric'});
}


function renderTasks() {
  const list = document.getElementById("taskList");
  const completedList = document.getElementById("completedTaskList");
  const deadlineList = document.getElementById("deadlineList");
  const emptyState = document.getElementById("emptyStateSection");

  if (list) list.innerHTML = "";
  if (completedList) completedList.innerHTML = "";
  if (deadlineList) deadlineList.innerHTML = "";

  const now = new Date();
  let activeTasks = [];
  let completedTasks = [];

  let hasTasks = false;

  tasks.forEach((task, index) => {
    let show = false;
    let isCompleted = task.completed;
    let matchesSearch = task.text.toLowerCase().includes(searchQuery);
    let matchesCategory = !filterByCategory[task.category] || 
                         (!filterByCategory.study && !filterByCategory.personal && !filterByCategory.inbox);

    if (currentFilter === "all" && matchesSearch && matchesCategory) show = !isCompleted;
    if (currentFilter === "completed" && matchesSearch) show = isCompleted;
    if (currentFilter === "favorite" && task.favorite && matchesSearch) show = true;
    if (currentFilter === "study" && task.category === "study" && matchesSearch) show = !isCompleted;
    if (currentFilter === "personal" && task.category === "personal" && matchesSearch) show = !isCompleted;
    if (currentFilter === "inbox" && task.category === "inbox" && matchesSearch) show = !isCompleted;

    if (currentFilter === "today" && matchesSearch && !isCompleted && task.deadline) {
      const deadline = new Date(task.deadline + "T00:00:00");
      if (deadline.toDateString() === now.toDateString()) show = true;
    }

    if (currentFilter === "week" && matchesSearch && !isCompleted && task.deadline) {
      const deadline = new Date(task.deadline + "T00:00:00");
      const diff = deadline - now;
      if (diff < 7 * 24 * 60 * 60 * 1000 && diff > 0) show = true;
    }

    if (show) {
      hasTasks = true;
      const li = document.createElement("li");
      li.className = `task-item fade-in ${isCompleted ? "completed" : ""}`;
      li.style.borderLeft = `4px solid ${getCategoryColor(task.category)}`;

      const isOverdue = task.deadline && new Date(task.deadline + "T00:00:00") < now && !isCompleted;

      // Priority label (demo: random for now)
      let priority = '';
      if (task.priority) {
        priority = `<span class='priority-badge'>${task.priority}</span>`;
      }

      li.innerHTML = `
        <div class="task-checkbox" onclick="toggleTask(${index})">
          <input type="checkbox" ${isCompleted ? "checked" : ""} />
        </div>
        <div class="task-content">
          <div class="task-text">${task.text}</div>
          <div class="task-meta">
            <span class="category-badge" style="background-color: ${getCategoryColor(task.category)}20; color: ${getCategoryColor(task.category)}">${task.category}</span>
            ${priority}
            ${task.deadline ? `<span class="deadline-badge ${isOverdue ? 'overdue' : ''}">${getTimeFormatted(task.deadline)}</span>` : ''}
          </div>
        </div>
        <div class="task-actions">
          <button class="btn-favorite" onclick="toggleFavorite(${index}, event)" title="Add to favorite">${task.favorite ? '⭐' : '☆'}</button>
          <button class="btn-delete" onclick="deleteTask(${index})" title="Delete">✕</button>
        </div>
      `;

      if (isCompleted) {
        completedTasks.push({element: li, task, index});
      } else {
        activeTasks.push({element: li, task, index});
      }
    }
  });

  if (list) activeTasks.forEach(({element}) => list.appendChild(element));
  if (completedList) completedTasks.forEach(({element}) => completedList.appendChild(element));

  if (document.getElementById("completedSection"))
    document.getElementById("completedSection").style.display = completedTasks.length > 0 ? "block" : "none";

  // Render upcoming deadlines (for schedule section)
  if (deadlineList) {
    tasks
      .filter(t => t.deadline && !t.completed)
      .sort((a, b) => new Date(a.deadline + "T00:00:00") - new Date(b.deadline + "T00:00:00"))
      .slice(0, 5)
      .forEach(task => {
        const d = document.createElement("div");
        d.className = `deadline-item fade-in-up`;
        d.style.borderLeft = `4px solid ${getCategoryColor(task.category)}`;
        const isOverdue = new Date(task.deadline + "T00:00:00") < now;
        d.innerHTML = `
          <div class="deadline-task">${task.text}</div>
          <div class="deadline-time ${isOverdue ? 'overdue' : ''}">${getTimeFormatted(task.deadline)}</div>
        `;
        deadlineList.appendChild(d);
      });
  }

  // Empty state
  if (emptyState) {
    if (!hasTasks && (!completedTasks.length && !activeTasks.length)) {
      emptyState.style.display = "flex";
    } else {
      emptyState.style.display = "none";
    }
  }

  updateStats();
  updateHeroProgress();
  updateStreak();
  updateFocusHours();
}


function updateStats() {
  const activeTasks = tasks.filter(t => !t.completed).length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const doneRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // For new dashboard widgets
  if (document.getElementById("pendingStat"))
    document.getElementById("pendingStat").textContent = activeTasks;
  if (document.getElementById("completedStat"))
    document.getElementById("completedStat").textContent = completedTasks;
  if (document.getElementById("rateStat"))
    document.getElementById("rateStat").textContent = doneRate + "%";
  if (document.getElementById("totalStat"))
    document.getElementById("totalStat").textContent = totalTasks;
}

function updateHeroProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  const bar = document.getElementById("heroProgress");
  if (bar) bar.style.width = percent + "%";
}

function updateStreak() {
  const streakEl = document.getElementById("streakCount");
  if (streakEl) streakEl.textContent = streak + "-day streak";
}

function updateFocusHours() {
  const focusEl = document.getElementById("focusHours");
  if (focusEl) focusEl.textContent = focusHours;
}

// Sidebar navigation (demo: just scrolls to section)
document.querySelectorAll('.sidebar-item').forEach(item => {
  item.addEventListener('click', function() {
    document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
    const section = this.getAttribute('data-section');
    if (section && document.querySelector('.' + section + '-section')) {
      document.querySelector('.' + section + '-section').scrollIntoView({behavior: 'smooth'});
    } else if (section === 'dashboard') {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  });
});

// Fade-in effect for tasks and widgets
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-in, .fade-in-up').forEach(el => {
    el.style.opacity = 1;
    el.style.transform = 'none';
  });
});

renderTasks();