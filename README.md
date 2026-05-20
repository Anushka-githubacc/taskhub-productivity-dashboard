# 📊 Task Workflow Manager - React Kanban Board

A simple, clean React-based task management system with Kanban board functionality. Perfect for a college mini-project. Built with React and featuring drag-and-drop, workflow stages, deadlines, and subtasks.

## ✨ Features

✅ **Kanban Board** - Organize tasks in 4 workflow stages: Backlog → Active → Testing → Completed  
✅ **Drag & Drop** - Move tasks between stages by dragging  
✅ **Task Management** - Create, edit, and delete tasks  
✅ **Subtasks** - Add checklists to tasks with progress tracking  
✅ **Deadline Tracking** - Set deadlines and see countdown/urgency  
✅ **Task Categories** - Organize by Inbox, Study, or Personal  
✅ **Progress Bars** - Visual progress for subtasks  
✅ **Local Storage** - All data persists in browser  
✅ **Responsive Design** - Works on desktop and mobile  

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+) and npm installed
- A terminal/command prompt

### Installation Steps

1. **Navigate to project directory:**
   ```bash
   cd "e:\webx\todo list"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   - Automatically opens at `http://localhost:3000`
   - If not, manually go to that URL

## 📁 Project Structure

```
e:/webx/todo list/
├── public/
│   └── index.html           # HTML entry point
├── src/
│   ├── components/
│   │   ├── TaskBoard.js     # Main Kanban board
│   │   ├── StageColumn.js   # Column for each stage
│   │   ├── TaskCard.js      # Individual task card
│   │   └── TaskModal.js     # Task edit modal
│   ├── App.js               # Main React component
│   ├── App.css              # Main styles
│   ├── index.js             # React entry point
│   └── index.css            # Global styles
├── package.json             # Dependencies
└── README.md                # This file
```

## 🎮 How to Use

### Adding Tasks
1. Click **"+ Add Task"** button at the bottom of any stage column
2. Enter task title, select category, and set deadline
3. Click **"Save"** to add the task

### Moving Tasks
- **Drag** a task card and **drop** it into another stage column
- Or click the task, edit the "Stage" field, and save

### Editing Tasks
1. Click on any task card to open the modal
2. Edit title, stage, category, or deadline
3. Click **"Save Changes"**

### Adding Subtasks (Checklists)
1. Open a task by clicking on it
2. Scroll to **"Subtasks"** section
3. Type a subtask and click **"Add"**
4. Check/uncheck subtasks to track progress
5. Save changes

### Deleting Tasks
1. Open a task modal
2. Click **"Delete"** button at the bottom
3. Confirm deletion

## 🎨 Workflow Stages Explained

| Stage | Purpose | Emoji |
|-------|---------|-------|
| **Backlog** | Ideas and tasks to plan | 📋 |
| **Active** | Currently working on | 🚀 |
| **Testing** | In review/testing phase | 🧪 |
| **Completed** | Finished tasks | ✅ |

## 💾 Data Storage

All tasks are automatically saved to your browser's **localStorage**. Your data persists even after:
- Closing the browser
- Refreshing the page
- Closing and reopening the app

To clear all data, open browser DevTools → Application → Local Storage → Delete "workflowTasks"

## 📱 Responsive Features

- **Desktop**: Full 4-column Kanban board
- **Tablet**: Scrollable horizontal board
- **Mobile**: Single-column view with horizontal scroll

## 🛠️ Build for Production

To create an optimized production build:

```bash
npm run build
```

This creates a `build/` folder with optimized files ready to deploy.

## 📝 Customization

### Change Workflow Stages
Edit `src/components/TaskBoard.js`, modify the `STAGES` array:
```javascript
const STAGES = [
  { id: 'planning', title: 'Planning', emoji: '📐' },
  { id: 'development', title: 'Development', emoji: '💻' },
  // ... add more stages
];
```

### Change Colors
Edit `src/App.css` - find colors like `#4f46e5` (purple) and replace with your color:
```css
.btn-add {
  background: #YOUR_COLOR_HERE;
}
```

### Add More Categories
Edit `src/components/StageColumn.js` and `src/components/TaskCard.js`:
```javascript
<option value="work">🏢 Work</option>
```

## 🐛 Troubleshooting

### Port 3000 already in use?
```bash
npm start -- --port 3001
```

### Dependencies not installing?
```bash
rm -rf node_modules
npm install
```

### Tasks not saving?
- Clear browser cache
- Check if localStorage is enabled in browser
- Try a different browser

## 📚 Technologies Used

- **React 18** - UI framework
- **React Hooks** - State management
- **CSS3** - Styling & animations
- **HTML5** - Markup
- **LocalStorage API** - Data persistence

## 🎓 Perfect For

✓ College mini-projects  
✓ Learning React basics  
✓ Understanding component structure  
✓ Learning state management  
✓ Portfolio project  
✓ Task management practice  

## 📄 License

Free to use for educational purposes.

---

**Made for college projects. Keep it simple, keep it working!** 🎉
