function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const period = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');

    document.getElementById("RealTimeCLock").textContent =
        `${formattedHours}:${formattedMinutes}:${formattedSeconds} ${period}`;
}

updateClock();
setInterval(updateClock, 1000);

const projectTitle = document.getElementById('projectTitle');
const projectIdeasRender = document.getElementById('projectIdeasRender');
const submit = document.getElementById('submit')

submit.addEventListener('click', ()=>{
    if(projectTitle.value == ''){
        window.alert('empty value')
    }
    projectIdeasRender.innerHTML = `<h3>${projectTitle.value}</h3>`
});

projectTitle.addEventListener('keydown',(event)=>{
    if(event.key === 'Enter'){
        if(projectTitle.value == ''){
        window.alert('empty value')
        }
        projectIdeasRender.innerHTML = `<h3>${projectTitle.value}</h3>`
    }
});


const pomodoroSettings = document.getElementById('pomodoroSettings');
const PomodoroWork = document.getElementById('PomodoroWork');
const PomodoroBreak = document.getElementById('PomodoroBreak');
const submitPOM = document.getElementById('submitPOM');
const pomodoroEL = document.getElementById('pomodoroEL');

// Timer settings
let workTime = 25;
let breakTime = 5;

let timeLeft = workTime * 60;
let timer = null;
let isRunning = false;
let currentMode = 'work';

// Create timer interface
pomodoroEL.innerHTML = `
    <div id="pomodoroApp">
        <div id="pomodoroStatus">WORK SESSION</div>

        <div id="timerDisplay">25:00</div>

        <div id="timerProgress">
            <div id="timerProgressBar"></div>
        </div>

        <div id="timerButtons">
            <button id="startTimer">Start</button>
            <button id="pauseTimer">Pause</button>
            <button id="resetTimer">Reset</button>
        </div>

        <p id="timerMessage">Time to focus!</p>
    </div>
`;

// Get elements
const timerDisplay = document.getElementById('timerDisplay');
const timerStatus = document.getElementById('pomodoroStatus');
const timerMessage = document.getElementById('timerMessage');
const progressBar = document.getElementById('timerProgressBar');

const startTimer = document.getElementById('startTimer');
const pauseTimer = document.getElementById('pauseTimer');
const resetTimer = document.getElementById('resetTimer');

// Add styles using JavaScript
const style = document.createElement('style');

style.textContent = `
    #pomodoroApp {
        margin-top: 25px;
        padding: 20px;
        background: #fafaf7;
        border: 1px solid #d5d5cd;
        text-align: center;
        font-family: Arial, sans-serif;
    }

    #pomodoroStatus {
        font-size: 13px;
        font-weight: bold;
        color: #63765b;
        margin-bottom: 15px;
        letter-spacing: 1px;
    }

    #timerDisplay {
        font-size: 55px;
        font-weight: bold;
        color: #30332e;
        margin: 15px 0;
        font-variant-numeric: tabular-nums;
    }

    #timerProgress {
        height: 7px;
        background: #e2e2dc;
        margin: 20px 0;
        overflow: hidden;
    }

    #timerProgressBar {
        height: 100%;
        width: 100%;
        background: #63765b;
        transition: width 0.3s;
    }

    #timerButtons {
        display: flex;
        justify-content: center;
        gap: 8px;
        flex-wrap: wrap;
    }

    #timerButtons button {
        padding: 10px 17px;
        border: 1px solid #ccc;
        background: white;
        cursor: pointer;
        font-size: 13px;
        border-radius: 3px;
    }

    #timerButtons #startTimer {
        background: #63765b;
        color: white;
        border-color: #63765b;
    }

    #timerButtons button:hover {
        opacity: 0.8;
    }

    #timerMessage {
        margin-top: 18px;
        font-size: 13px;
        color: #777;
    }

    #pomodoroApp.break-mode #pomodoroStatus {
        color: #4779b8;
    }

    #pomodoroApp.break-mode #timerProgressBar {
        background: #4779b8;
    }

    #pomodoroSettings button {
        cursor: pointer;
    }
`;

document.head.appendChild(style);

// Display time
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    const totalTime = (currentMode === 'work' ? workTime : breakTime) * 60;

    const progress = (timeLeft / totalTime) * 100;

    progressBar.style.width = `${progress}%`;
}

// Start timer
function startPomodoro() {
    if (isRunning) return;

    isRunning = true;

    timerMessage.textContent = 'Stay focused. You got this!';

    // Use timestamps to avoid countdown drifting
    let endTime = Date.now() + timeLeft * 1000;

    timer = setInterval(() => {
        timeLeft = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );

        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timer);
            isRunning = false;

            playSound();
            switchMode();
        }

    }, 250);
}

// Pause timer
function pausePomodoro() {
    if (!isRunning) return;

    clearInterval(timer);
    isRunning = false;

    timerMessage.textContent = 'Timer paused.';
}

// Reset timer
function resetPomodoro() {
    clearInterval(timer);
    isRunning = false;

    timeLeft = (currentMode === 'work' ? workTime : breakTime) * 60;

    timerMessage.textContent = 'Timer reset. Ready when you are!';

    updateDisplay();
}

// Switch between work and break
function switchMode() {
    if (currentMode === 'work') {
        currentMode = 'break';
        timeLeft = breakTime * 60;

        timerStatus.textContent = 'BREAK TIME';
        timerMessage.textContent = 'Good work! Take a little rest.';

        document.getElementById('pomodoroApp')
            .classList.add('break-mode');

    } else {
        currentMode = 'work';
        timeLeft = workTime * 60;

        timerStatus.textContent = 'WORK SESSION';
        timerMessage.textContent = 'Break is over. Back to work!';

        document.getElementById('pomodoroApp')
            .classList.remove('break-mode');
    }

    updateDisplay();

    // Automatically start the next session
    startPomodoro();
}

// Notification sound
function playSound() {
    try {
        const audio = new AudioContext();
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.frequency.value = 600;
        gain.gain.value = 0.15;

        oscillator.start();

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audio.currentTime + 1
        );

        oscillator.stop(audio.currentTime + 1);

    } catch (error) {
        console.log('Audio notification unavailable.');
    }
}

// Save settings
submitPOM.addEventListener('click', () => {
    const newWork = Number(PomodoroWork.value);
    const newBreak = Number(PomodoroBreak.value);

    if (
        !Number.isInteger(newWork) ||
        !Number.isInteger(newBreak) ||
        newWork < 1 ||
        newBreak < 1 ||
        newWork > 180 ||
        newBreak > 60
    ) {
        alert('Enter valid times. Work: 1–180, Break: 1–60 minutes.');
        return;
    }

    workTime = newWork;
    breakTime = newBreak;

    resetPomodoro();

    timerMessage.textContent = 'Settings saved!';
});

// Button events
startTimer.addEventListener('click', startPomodoro);
pauseTimer.addEventListener('click', pausePomodoro);
resetTimer.addEventListener('click', resetPomodoro);

// Initial display
updateDisplay();


const todoListInput = document.getElementById('todoListInput');
const items = document.getElementById('items');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {
    items.innerHTML = '';

    const ol = document.createElement('ol');

    tasks.forEach((task, index) => {

        const li = document.createElement('li');

        const taskText = document.createElement('span');
        taskText.textContent = task.text;

        // Completed task
        if (task.completed) {
            taskText.style.textDecoration = 'line-through';
            taskText.style.color = '#999';
        }

        // Complete button
        const completeBtn = document.createElement('button');
        completeBtn.textContent = task.completed ? 'Undo' : 'Done';

        completeBtn.addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            renderTasks();
        });

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';

        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1);

            saveTasks();
            renderTasks();
        });

        li.style.display = 'flex';
        li.style.justifyContent = 'space-between';
        li.style.alignItems = 'center';
        li.style.gap = '10px';

        li.appendChild(taskText);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        ol.appendChild(li);
    });

    items.appendChild(ol);
}

// Add new task
function addTask() {
    const taskValue = todoListInput.value.trim();

    if (taskValue === '') {
        alert('Please enter a task!');
        return;
    }

    const newTask = {
        text: taskValue,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    todoListInput.value = '';
}

// Listen for Enter
todoListInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Initial render
renderTasks();
