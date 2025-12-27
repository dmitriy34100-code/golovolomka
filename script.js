let currentLevel = 1;
let answer = 0;

const equationEl = document.getElementById('equation');
const inputEl = document.getElementById('user-input');
const feedbackEl = document.getElementById('feedback');
const progressBar = document.getElementById('progress-bar');
const levelVal = document.getElementById('level-val');
const checkBtn = document.getElementById('check-btn');

function generateLevel(lvl) {
    let a, b, op;
    
    if (lvl <= 4) { // Уровни 1-4: Простое сложение/вычитание
        a = Math.floor(Math.random() * 10) + lvl;
        b = Math.floor(Math.random() * 10) + lvl;
        op = Math.random() > 0.5 ? '+' : '-';
        answer = op === '+' ? a + b : a - b;
    } 
    else if (lvl <= 8) { // Уровни 5-8: Умножение до 10
        a = Math.floor(Math.random() * 10) + 2;
        b = Math.floor(Math.random() * 5) + 2;
        op = '×';
        answer = a * b;
    }
    else if (lvl <= 12) { // Уровни 9-12: Деление и скобки
        answer = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 10) + 1;
        a = answer * b;
        op = '÷';
    }
    else if (lvl <= 16) { // Уровни 13-16: Возведение в квадрат
        a = Math.floor(Math.random() * 12) + 2;
        equationEl.innerHTML = `${a}²`;
        answer = a * a;
        return;
    }
    else { // Уровни 17-20: Сложные уравнения (x + a = b)
        a = Math.floor(Math.random() * 50) + 10;
        b = Math.floor(Math.random() * 50) + 10;
        equationEl.innerHTML = `x + ${a} = ${a + b}`;
        answer = b;
        return;
    }

    equationEl.innerText = `${a} ${op} ${b}`;
}

function checkAnswer() {
    const userVal = parseInt(inputEl.value);
    
    if (userVal === answer) {
        currentLevel++;
        if (currentLevel <= 20) {
            updateUI();
            showFeedback("ВЕРНО! ⚡", "#22c55e");
            generateLevel(currentLevel);
        } else {
            showWinScreen();
        }
    } else {
        showFeedback("НЕВЕРНО, ПОПРОБУЙ ЕЩЕ ❌", "#ef4444");
        document.querySelector('.game-card').classList.add('shake');
        setTimeout(() => document.querySelector('.game-card').classList.remove('shake'), 400);
    }
    inputEl.value = "";
    inputEl.focus();
}

function updateUI() {
    levelVal.innerText = currentLevel;
    progressBar.style.width = `${(currentLevel / 20) * 100}%`;
}

function showFeedback(text, color) {
    feedbackEl.innerText = text;
    feedbackEl.style.color = color;
}

function showWinScreen() {
    document.getElementById('game-main').innerHTML = `
        <div class="win-screen">
            <h2>ПОБЕДА! 🎉</h2>
            <p>Вы покорили математический Олимп 2025 года!</p>
            <button onclick="location.reload()">НАЧАТЬ ЗАНОВО</button>
        </div>
    `;
}

// Слушатель Enter
inputEl.addEventListener('keypress', (e) => { if (e.key === 'Enter') checkAnswer(); });
checkBtn.addEventListener('click', checkAnswer);

// Старт игры
generateLevel(currentLevel);
