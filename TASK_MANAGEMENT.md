# Task Management Module Documentation

## Overview
The Task Management Module is a complete task tracking system integrated into your authentication application. It allows logged-in users to create, read, update, and delete their personal tasks with features like priority levels, due dates, and completion status tracking.

## Features

### ✨ Key Features
- **Create Tasks**: Add new tasks with title, description, priority, and due date
- **Read Tasks**: View all your tasks in an organized list
- **Update Tasks**: Edit task details including title, description, priority, and due date
- **Delete Tasks**: Remove tasks you no longer need
- **Toggle Completion**: Mark tasks as complete or incomplete with a single click
- **Priority Levels**: Set task priority (Low, Medium, High) with color-coded badges
- **Due Dates**: Set deadlines for tasks with date picker
- **Task Statistics**: View active, completed, and total task counts
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Protected Access**: Only authenticated users can create and manage tasks

## Backend Architecture

### Database Model (Task.js)
```javascript
{
  userId: ObjectId (required, references User),
  title: String (required, 1-100 chars),
  description: String (optional, 0-500 chars),
  completed: Boolean (default: false),
  priority: String (enum: 'low', 'medium', 'high', default: 'medium'),
  dueDate: Date (optional),
  tags: Array (optional),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### API Endpoints

#### 1. Get All Tasks
```
GET /api/tasks
Authentication: Required (express-session)
Response: { tasks: Task[] }
```

#### 2. Create Task
```
POST /api/tasks
Authentication: Required
Body: {
  title: String (required),
  description: String (optional),
  priority: 'low' | 'medium' | 'high' (optional, default: 'medium'),
  dueDate: Date (optional),
  tags: String[] (optional)
}
Response: { message: String, task: Task }
```

#### 3. Update Task
```
PUT /api/tasks/:taskId
Authentication: Required
Body: {
  title: String (optional),
  description: String (optional),
  priority: String (optional),
  dueDate: Date (optional),
  tags: String[] (optional),
  completed: Boolean (optional)
}
Response: { message: String, task: Task }
Authorization: Only task owner can update
```

#### 4. Delete Task
```
DELETE /api/tasks/:taskId
Authentication: Required
Response: { message: String }
Authorization: Only task owner can delete
```

#### 5. Toggle Task Completion
```
PATCH /api/tasks/:taskId/toggle
Authentication: Required
Response: { message: String, task: Task }
Authorization: Only task owner can toggle
```

### Security Implementation
- **Authentication Middleware**: All task endpoints require `requireAuth` middleware
- **Ownership Verification**: Users can only modify their own tasks
- **Session-Based**: Uses express-session for authentication state
- **Error Handling**: Proper HTTP status codes and error messages

## Frontend Architecture

### Task Service (src/services/taskService.js)
Provides Axios-based API communication with automatic credential handling:
- `getTasks()`: Fetch all tasks
- `createTask(taskData)`: Create new task
- `updateTask(taskId, taskData)`: Update existing task
- `deleteTask(taskId)`: Remove task
- `toggleTaskCompletion(taskId)`: Toggle completion status

### Task Component (src/Components/Tasks.jsx)
React component with full CRUD functionality:
- **State Management**: Uses React hooks (useState, useEffect)
- **Features**:
  - Fetch and display tasks on component mount
  - Create task form with validation
  - Inline task editing
  - Completion toggle checkbox
  - Delete confirmation dialog
  - Task statistics display
  - Error handling and user feedback
  - Loading states

### Dashboard Integration
Tasks are integrated into Dashboard with tabbed interface:
- **Profile Tab**: User information
- **Tasks Tab**: Task management interface
- Both tabs accessible only after authentication

## UI/UX Features

### Task Form
- Task title input (required, max 100 chars with counter)
- Description textarea (optional, max 500 chars with counter)
- Priority dropdown (Low, Medium, High)
- Due date picker
- Create button with validation

### Task List
- **Task Item Display**:
  - Checkbox for completion toggle
  - Task title with strikethrough when completed
  - Description preview
  - Priority badge with color coding
  - Due date display
  - Edit and delete action buttons

- **Color Scheme**:
  - High Priority: Red (#e74c3c)
  - Medium Priority: Orange (#f39c12)
  - Low Priority: Blue (#3498db)

- **Interactive Elements**:
  - Hover effects on task items
  - Smooth transitions and animations
  - Responsive button sizing
  - Mobile-optimized controls

### Task Statistics
Bottom of task list shows:
- Number of active tasks
- Number of completed tasks
- Total task count

## Protected Routes & Logout Security

### Logout Implementation
When user clicks "Logout":
1. Session is destroyed on backend (`req.session.destroy()`)
2. Frontend is notified of successful logout
3. User is redirected to `/login`
4. All credentials are cleared from axios instance

### Route Protection After Logout
1. **ProtectedRoute Component** checks authentication on mount:
   ```javascript
   const checkAuth = async () => {
     try {
       await authService.getCurrentUser();
       setIsAuthenticated(true);
     } catch (error) {
       setIsAuthenticated(false);
     }
   };
   ```

2. **If Not Authenticated**:
   - User is immediately redirected to `/login` using `<Navigate to="/login" replace />`
   - Cannot access `/dashboard` or any protected routes
   - Session cookie is invalid after logout

3. **API Protection**:
   - All task endpoints require valid session (checked by `requireAuth` middleware)
   - Invalid sessions return 401 Unauthorized
   - Frontend redirects to login on 401 errors

4. **Session Destruction**:
   - Backend removes session from store (or memory)
   - Session cookie becomes invalid
   - User must log in again to create new session

## Usage Flow

### Creating a Task
1. Login to your account
2. Navigate to Dashboard → Tasks tab
3. Click "+ New Task"
4. Fill in task details
5. Click "Create Task"
6. Task appears in your task list

### Managing Tasks
1. **Complete a Task**: Click checkbox next to task
2. **Edit a Task**: Click ✎ button, modify details, click ✓ to save
3. **Delete a Task**: Click 🗑 button, confirm deletion
4. **View Statistics**: Check bottom of page for task stats

### Logging Out Safely
1. Click "Logout" button in navbar or dashboard
2. You're redirected to login page
3. If you try to access `/dashboard` directly:
   - ProtectedRoute checks your auth status
   - You're redirected to `/login`
   - Cannot access any protected features

## Error Handling

### Frontend Errors
- **Validation Errors**: Displayed as red error messages
- **API Errors**: Caught and displayed to user
- **Network Errors**: Handled gracefully with user feedback

### Backend Errors
- **400 Bad Request**: Validation failures (missing title, etc.)
- **401 Unauthorized**: Not authenticated or session expired
- **403 Forbidden**: Attempting to modify another user's task
- **404 Not Found**: Task doesn't exist
- **500 Internal Server Error**: Server errors with descriptive messages

## Responsive Design

### Desktop (> 768px)
- Full task list with all columns visible
- Multi-column form layout
- Full-size buttons and controls

### Tablet (768px - 480px)
- Stacked form layout
- Optimized touch targets
- Mobile-friendly spacing

### Mobile (< 480px)
- Single column layout
- Compact buttons and typography
- Hamburger menu consideration
- Touch-optimized controls

## Files Modified/Created

### Backend
- `models/Task.js` - Task data model
- `controllers/taskController.js` - Task business logic
- `routes/taskRoutes.js` - API route definitions
- `server.js` - Updated to include task routes

### Frontend
- `src/Components/Tasks.jsx` - Task component
- `src/Components/Tasks.css` - Task styling
- `src/services/taskService.js` - API service layer
- `src/Components/Dashboard.jsx` - Updated with tabs
- `src/Components/Dashboard.css` - Updated with tab styling

## Testing Checklist

- [ ] Create a task successfully
- [ ] View all created tasks
- [ ] Edit a task and verify changes
- [ ] Delete a task
- [ ] Toggle task completion
- [ ] Logout and verify redirect to login
- [ ] Try accessing /dashboard after logout - should redirect to login
- [ ] Task statistics update correctly
- [ ] Form validation works (required fields)
- [ ] Character counters work
- [ ] Responsive design on mobile devices

## Future Enhancements

Possible additions to the task management system:
- Task filtering (by priority, completion status, date range)
- Task search functionality
- Task categories/folders
- Task sharing with other users
- Task comments and notes
- Recurring tasks
- Task reminders/notifications
- Task export (CSV, PDF)
- Task analytics and charts
- Bulk actions (delete multiple, mark complete)

## Security Notes

1. **Session Management**: Tasks are linked to `req.session.userId`
2. **Ownership Verification**: All update/delete operations check ownership
3. **Input Validation**: Server-side validation on all inputs
4. **CORS Enabled**: Proper cross-origin handling
5. **Credentials**: Axios uses `withCredentials: true` for session cookies
6. **Protected Routes**: Client-side and server-side protection

