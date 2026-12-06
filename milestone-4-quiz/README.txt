EDBYTES MILESTONE 4 — A THREE-QUESTION QUIZ
Student: Harini M
Internship: Full Stack Development

FILES
- index.html: quiz layout and result view
- style.css: responsive design and answer feedback states
- app.js: supplied question array, one-answer-per-question logic, feedback, and final score

HOW TO RUN
1. Keep all three files in the same folder.
2. Open index.html in a modern browser.
3. Select one answer for each question.
4. Read the correct/incorrect feedback and select Next question.
5. After the third answer, review the score out of 3.

REQUIRED CHECKS
1. The supplied three-question array is read by the script.
2. One question and its answer buttons are shown at a time.
3. Each question accepts only one answer; correct/incorrect feedback is shown.
4. The final score is displayed out of 3 after the final answer.

TEST NOTE — run these tests and record actual observations
- Correct-answer run: choose h1, CSS, and 7. Expected score: 3 / 3.
- Mixed-answer run: choose p, CSS, and 7. Expected score: 2 / 3.
- Boundary/failure case: click Next question before choosing an answer. The button should be disabled.
- One thing learned: disabling answer buttons after a selection prevents multiple clicks from changing the score more than once.

Before submitting, perform both runs and capture their result screens. Confirm view-only access in a private browser window.