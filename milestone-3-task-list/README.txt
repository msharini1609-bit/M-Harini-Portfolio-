EDBYTES MILESTONE 3 — A SMALL TASK LIST
Student: Harini M
Internship: Full Stack Development

FILES
- index.html: task list page and form
- style.css: responsive styling
- app.js: add, delete, localStorage save/load, and rendering

HOW TO RUN
1. Keep all three files in this folder.
2. Open index.html in a modern browser.
3. Enter a task and select Add task.
4. Refresh the page; saved tasks should still appear.
5. Select Delete beside a task to remove it.

REQUIRED CHECKS
- Add trims input and adds nonblank task text.
- Each task has its own Delete button.
- save() stores the task array in localStorage; load() restores it.
- Tasks are loaded when the page starts.

TEST NOTE — verify in your own browser
- Ordinary case: add "Review HTML notes"; it should appear and remain after refresh.
- Boundary case: submit an empty or whitespace-only value; a validation message should appear and no task should be added.
- Delete check: delete the sample task and refresh to confirm it stays deleted.
- Learning: localStorage preserves small browser-side data between reloads, but is local to that browser/device.

Capture your own browser evidence for the ordinary, boundary and refresh checks before submitting to EdBytes.