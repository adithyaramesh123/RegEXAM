# Quick Reference: Tasks & Logout Protection

## 🔐 Logout Protection Verified

Your application **already has strong logout protection**:

### What Happens When You Click Logout:
1. Session is destroyed on backend
2. Frontend redirects to `/login`
3. Session cookie becomes invalid
4. User cannot access protected routes

### Trying to Access Dashboard After Logout:
```
User tries to access /dashboard
    ↓
ProtectedRoute component checks auth
    ↓
getCurrentUser() API call fails (invalid session)
    ↓
User redirected to /login ✓
```

### Code That Protects You:
```javascript
// Backend: Logout destroys session
const logout = async (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: 'Logout failed' });
    res.json({ message: 'Logout successful' });
  });
};

// Frontend: ProtectedRoute redirects unauthorized users
if (!isAuthenticated) {
  return <Navigate to="/login" replace />;
}
```

---

## 📋 Task Management Features

### Create a Task
1. Dashboard → Tasks tab
2. Click "+ New Task"
3. Fill: Title*, Description, Priority, Due Date
4. Click "Create Task"

### Edit a Task
1. Click ✎ button on any task
2. Modify fields
3. Click ✓ to save

### Delete a Task
1. Click 🗑 button
2. Confirm deletion

### Complete a Task
1. Click checkbox next to task
2. Task automatically marked complete

### View Statistics
- See count of active tasks
- See count of completed tasks
- See total tasks

---

## 🛠️ API Endpoints

**All endpoints require authentication (valid session)**

### GET /api/tasks
Retrieve all user's tasks
```
Response: { tasks: [...] }
```

### POST /api/tasks
Create new task
```
Body: {
  title: "Buy groceries",
  description: "Milk, eggs, bread",
  priority: "high",
  dueDate: "2026-02-25"
}
```

### PUT /api/tasks/:taskId
Update task
```
Body: { title, description, priority, dueDate, completed }
```

### DELETE /api/tasks/:taskId
Delete task (no body needed)

### PATCH /api/tasks/:taskId/toggle
Toggle completion status (no body needed)

---

## 🔒 Security Features

✅ **Session-Based Auth**: All tasks tied to user session
✅ **Ownership Checks**: Can only modify own tasks
✅ **Logout Destroys Session**: Invalid session after logout
✅ **Protected Routes**: Cannot access dashboard after logout
✅ **HTTP-Only Cookies**: Session cookies secure from XSS
✅ **401 Errors**: Invalid session returns 401 Unauthorized

---

## 📁 Files Created/Modified

### NEW Files
- `backend/models/Task.js`
- `backend/controllers/taskController.js`
- `backend/routes/taskRoutes.js`
- `frontend/src/Components/Tasks.jsx`
- `frontend/src/Components/Tasks.css`
- `frontend/src/services/taskService.js`

### UPDATED Files
- `backend/server.js` (added task routes)
- `frontend/src/Components/Dashboard.jsx` (added tabs)
- `frontend/src/Components/Dashboard.css` (added tab styles)

---

## 🚀 Start the Application

### Terminal 1: Backend
```powershell
cd c:\testexam\backend
node server.js
```

### Terminal 2: Frontend
```powershell
cd c:\testexam\frontend
npm run dev
```

Open `http://localhost:5173` in browser

---

## ✅ Testing Checklist

- [ ] Register new account
- [ ] Login successfully
- [ ] Create task → appears in list
- [ ] Edit task → changes saved
- [ ] Delete task → removed from list
- [ ] Mark task complete → checkbox works
- [ ] View task stats → counts correct
- [ ] Click Logout → redirected to login
- [ ] Try accessing /dashboard → redirected to login
- [ ] Login again → can access tasks

---

## 🎨 UI Features

**Task List Shows:**
- Checkbox (mark complete)
- Task title
- Task description
- Priority badge (High/Medium/Low with colors)
- Due date
- Edit/Delete buttons

**Task Form:**
- Title input (required, 100 char max)
- Description textarea (optional, 500 char max)
- Priority dropdown
- Due date picker

**Dashboard Tabs:**
- 👤 Profile tab (user info)
- 📋 Tasks tab (task management)

---

## 💡 Key Points

1. **Only logged-in users** can create/manage tasks
2. **Each user sees only their own** tasks
3. **Logout completely invalidates** session
4. **Cannot access dashboard** without valid session
5. **All data** validated on server
6. **Responsive design** works on all devices

---

## 📚 Full Documentation

For detailed information, see:
- `TASK_MANAGEMENT.md` - Complete task system documentation
- `TASK_MANAGEMENT_SUMMARY.md` - Implementation details
- `PROJECT_COMPLETE.md` - Overall project status

