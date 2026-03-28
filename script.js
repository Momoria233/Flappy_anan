const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// 应用配置
function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = GAME_CONFIG.canvas.width * dpr;
    canvas.height = GAME_CONFIG.canvas.height * dpr;
    
    canvas.style.width = GAME_CONFIG.canvas.width + 'px';
    canvas.style.height = GAME_CONFIG.canvas.height + 'px';
    
    ctx.scale(dpr, dpr);
    
    // Set container size to match canvas
    const container = document.getElementById('game-container');
    container.style.width = GAME_CONFIG.canvas.width + 'px';
    container.style.height = GAME_CONFIG.canvas.height + 'px';
    
    if (typeof bg !== 'undefined' && bg) {
        bg.w = GAME_CONFIG.canvas.width;
        bg.h = GAME_CONFIG.canvas.height;
    }
    if (typeof ground !== 'undefined' && ground) {
        ground.w = GAME_CONFIG.canvas.width;
        ground.y = GAME_CONFIG.canvas.height - ground.h;
    }
}

window.addEventListener('resize', resizeCanvas);

// Game state
let frames = 0;
let score = 0;
let bestScore = 0;
let currentState = -1; // -1: main menu, 0: get ready, 1: playing, 2: game over
let currentUser = "";
let lastTime = 0;
let pipeSpawnTimer = 0;
let speedMultiplier = GAME_CONFIG.difficulty.initialMultiplier;

// Leaderboard and Data Management
function getLeaderboard() {
    const data = localStorage.getItem('flappyLeaderboard');
    return data ? JSON.parse(data) : [];
}

function saveToLeaderboard(username, score) {
    let leaderboard = getLeaderboard();
    const existingUserIndex = leaderboard.findIndex(u => u.name === username);
    
    if (existingUserIndex >= 0) {
        if (score > leaderboard[existingUserIndex].score) {
            leaderboard[existingUserIndex].score = score;
        }
    } else {
        leaderboard.push({ name: username, score: score });
    }
    
    // Sort descending and keep top 5
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 5);
    
    localStorage.setItem('flappyLeaderboard', JSON.stringify(leaderboard));
}

function renderLeaderboard() {
    const leaderboardList = document.getElementById('leaderboard-list');
    const liveLeaderboardList = document.getElementById('live-leaderboard-list');
    const leaderboard = getLeaderboard();
    
    const renderList = (listElement) => {
        if (!listElement) return;
        listElement.innerHTML = '';
        if (leaderboard.length === 0) {
            listElement.innerHTML = '<li>No records yet</li>';
            return;
        }
        leaderboard.forEach((user, index) => {
            const li = document.createElement('li');
            li.innerHTML = `<span>#${index + 1} ${user.name}</span> <span>${user.score}</span>`;
            listElement.appendChild(li);
        });
    };
    
    renderList(leaderboardList);
    renderList(liveLeaderboardList);
}

function getUserBestScore(username) {
    const leaderboard = getLeaderboard();
    const user = leaderboard.find(u => u.name === username);
    return user ? user.score : 0;
}

// Load Images
const resources = {
    ...GAME_RESOURCES.images,
    ...Object.fromEntries(Array.from({length: GAME_RESOURCES.numbers.count}, (_, i) => [i.toString(), `${GAME_RESOURCES.numbers.prefix}${i}${GAME_RESOURCES.numbers.suffix}`]))
};

GAME_RESOURCES.birds.forEach((style, index) => {
    resources[`bird_${index}_open`] = style.open;
    resources[`bird_${index}_blink`] = style.blink;
});

const images = {};
let loadedImages = 0;
// Note: totalImages should be calculated after adding bird styles
let totalImages = Object.keys(resources).length;

let currentBirdIndex = 0;

function init() {
    console.log("Starting init...");
    resizeCanvas();
    for (let key in resources) {
        images[key] = new Image();
        images[key].src = resources[key];
        images[key].onload = () => {
            loadedImages++;
            console.log(`Loaded ${key}: ${loadedImages}/${totalImages}`);
            if (loadedImages === totalImages) {
                console.log("All images loaded. Starting loop.");
                lastTime = performance.now();
                requestAnimationFrame(loop);
            }
        };
        images[key].onerror = (e) => {
            console.error(`Failed to load image: ${key}`, e);
            // 即使加载失败也增加计数，防止游戏卡死无法启动
            loadedImages++;
            console.log(`Failed but skipped ${key}: ${loadedImages}/${totalImages}`);
            if (loadedImages === totalImages) {
                console.log("Image loading finished (with errors). Starting loop.");
                lastTime = performance.now();
                requestAnimationFrame(loop);
            }
        };
    }
}

// Game Objects
let bg = {
    x: 0,
    y: 0,
    w: GAME_CONFIG.canvas.width,
    h: GAME_CONFIG.canvas.height,
    draw() {
        ctx.drawImage(images.bg, this.x, this.y, this.w, this.h);
        ctx.drawImage(images.bg, this.x + this.w, this.y, this.w, this.h);
    },
    update(dt) {
        if (currentState === 1) {
            this.x = (this.x - GAME_CONFIG.bg.speed * speedMultiplier * dt) % this.w;
        }
    }
};

let ground = {
    x: 0,
    y: GAME_CONFIG.canvas.height - GAME_CONFIG.ground.height, // 提取魔数
    w: GAME_CONFIG.canvas.width,
    h: GAME_CONFIG.ground.height,
    draw() {
        ctx.drawImage(images.ground, this.x, this.y, this.w, this.h);
        ctx.drawImage(images.ground, this.x + this.w, this.y, this.w, this.h);
    },
    update(dt) {
        if (currentState === 1) {
            this.x = (this.x - GAME_CONFIG.ground.speed * speedMultiplier * dt) % this.w; // moving ground seamlessly
        }
    }
};

const bird = {
    x: GAME_CONFIG.bird.startX,
    y: GAME_CONFIG.canvas.height / 2,
    w: GAME_CONFIG.bird.width,
    h: GAME_CONFIG.bird.height,
    gravity: GAME_CONFIG.bird.gravity,
    jump: GAME_CONFIG.bird.jump,
    speed: 0,
    rotation: 0,
    lastFlapTime: 0,
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        // Task 3: 跳跃闭眼状态切换
        const birdImage = (performance.now() - this.lastFlapTime < 100) 
            ? images[`bird_${currentBirdIndex}_blink`] 
            : images[`bird_${currentBirdIndex}_open`];
        ctx.drawImage(birdImage, -this.w / 2, -this.h / 2, this.w, this.h);
        ctx.restore();
    },
    update(dt) {
        if (currentState === 0) {
            this.y = GAME_CONFIG.canvas.height / 2 + Math.cos(performance.now() / 200) * 5;
            this.rotation = 0;
        } else if (currentState === 1 || currentState === 2) {
            this.speed += this.gravity * dt;
            if (this.speed > GAME_CONFIG.bird.maxFallSpeed) {
                this.speed = GAME_CONFIG.bird.maxFallSpeed;
            }
            this.y += this.speed * dt;

            // 根据速度计算旋转角度 (Task 3)
            if (this.speed < 0) {
                this.rotation = GAME_CONFIG.bird.rotation.minAngle * Math.PI / 180; // 向上跳跃时仰角固定
            } else {
                // 向下掉落时随速度增加俯角，平滑过渡
                let progress = this.speed / GAME_CONFIG.bird.maxFallSpeed;
                let angle = GAME_CONFIG.bird.rotation.minAngle + (GAME_CONFIG.bird.rotation.maxAngle - GAME_CONFIG.bird.rotation.minAngle) * progress;
                if (angle > GAME_CONFIG.bird.rotation.maxAngle) angle = GAME_CONFIG.bird.rotation.maxAngle;
                this.rotation = angle * Math.PI / 180;
            }

            // Ground collision (Task 2: 使用内边距 AABB)
            const groundY = GAME_CONFIG.canvas.height - GAME_CONFIG.ground.height;
            const birdBottom = this.y + this.h / 2 - GAME_CONFIG.bird.hitboxPadY;
            
            if (birdBottom >= groundY) {
                this.y = groundY - this.h / 2 + GAME_CONFIG.bird.hitboxPadY;
                if (currentState === 1) {
                    currentState = 2;
                    showScoreboard();
                    updateBirdSelectionVisibility();
                }
            }
            
            // Ceiling collision
            const birdTop = this.y - this.h / 2 + GAME_CONFIG.bird.hitboxPadY;
            if (birdTop <= 0) {
                this.y = this.h / 2 - GAME_CONFIG.bird.hitboxPadY;
                this.speed = 0;
            }
        }
    },
    flap() {
        this.speed = -this.jump;
        this.lastFlapTime = performance.now();
    }
};

const pipes = {
    items: [],
    w: GAME_CONFIG.pipe.width,
    gap: GAME_CONFIG.pipe.gap,
    dx: GAME_CONFIG.pipe.dx,
    draw() {
        // pipe height should be large enough to cover the screen
        const pipeHeight = GAME_CONFIG.canvas.height;
        for (let i = 0; i < this.items.length; i++) {
            let p = this.items[i];
            let topY = p.y;
            let bottomY = p.y + pipeHeight + this.gap;
            ctx.drawImage(images.pipe_top, p.x, topY, this.w, pipeHeight);
            ctx.drawImage(images.pipe_bottom, p.x, bottomY, this.w, pipeHeight);
        }
    },
    update(dt) {
        if (currentState !== 1) return;

        pipeSpawnTimer += dt;
        if (pipeSpawnTimer >= GAME_CONFIG.pipe.spawnInterval / speedMultiplier) {
            pipeSpawnTimer = 0;
            const pipeHeight = GAME_CONFIG.canvas.height;
            // 提取魔数 minHeight (Task 4.2)
            const maxPos = GAME_CONFIG.canvas.height - GAME_CONFIG.ground.height - this.gap - GAME_CONFIG.pipe.minHeight;
            const minPos = GAME_CONFIG.pipe.minHeight;
            const yPos = Math.random() * (maxPos - minPos) + minPos;
            
            this.items.push({
                x: GAME_CONFIG.canvas.width,
                y: yPos - pipeHeight,
                passed: false
            });
        }

        const pipeHeight = GAME_CONFIG.canvas.height;
        for (let i = 0; i < this.items.length; i++) {
            let p = this.items[i];
            p.x -= this.dx * speedMultiplier * dt;

            // Collision Detection (Task 2: 纯AABB碰撞，加入hitboxPad)
            const birdLeft = bird.x - bird.w / 2 + GAME_CONFIG.bird.hitboxPadX;
            const birdRight = bird.x + bird.w / 2 - GAME_CONFIG.bird.hitboxPadX;
            const birdTop = bird.y - bird.h / 2 + GAME_CONFIG.bird.hitboxPadY;
            const birdBottom = bird.y + bird.h / 2 - GAME_CONFIG.bird.hitboxPadY;

            const pipeLeft = p.x;
            const pipeRight = p.x + this.w;
            const topPipeBottom = p.y + pipeHeight;
            const bottomPipeTop = p.y + pipeHeight + this.gap;

            if (birdRight > pipeLeft && birdLeft < pipeRight &&
                (birdTop < topPipeBottom || birdBottom > bottomPipeTop)) {
                if (currentState !== 2) {
                    currentState = 2;
                    showScoreboard();
                    updateBirdSelectionVisibility();
                }
            }

            // Score update: 确保通过后只计分一次 (Task 4.3)
            if (p.x + this.w < birdLeft && !p.passed) {
                score++;
                p.passed = true;
                speedMultiplier += GAME_CONFIG.difficulty.multiplierStep;
                speedMultiplier = Math.min(speedMultiplier, GAME_CONFIG.difficulty.maxMultiplier);
            }

            if (p.x + this.w <= 0) {
                this.items.shift();
                i--;
            }
        }
    },
    reset() {
        this.items = [];
        pipeSpawnTimer = 0;
    }
};

const ui = {
    drawReady() {
        if (currentState === 0) {
            ctx.drawImage(images.start, GAME_CONFIG.canvas.width / 2 - 100, GAME_CONFIG.canvas.height / 2 - 100, 200, 100);
        }
    },
    drawGameOver() {
        if (currentState === 2) {
            ctx.drawImage(images.gameover, GAME_CONFIG.canvas.width / 2 - 100, GAME_CONFIG.canvas.height / 2 - 150, 200, 100);
        }
    },
    drawScore() {
        if (currentState === 1 || currentState === 2) {
            // Hide in-game score when game is over and scoreboard is shown
            if (currentState === 2) return;
            
            const scoreStr = score.toString();
            const width = GAME_CONFIG.ui.scoreWidth;
            const margin = GAME_CONFIG.ui.scoreMargin;
            const height = GAME_CONFIG.ui.scoreHeight;
            const totalWidth = scoreStr.length * width + (scoreStr.length - 1) * margin;
            let startX = GAME_CONFIG.canvas.width / 2 - totalWidth / 2;

            for (let i = 0; i < scoreStr.length; i++) {
                ctx.drawImage(images[scoreStr[i]], startX, 50, width, height);
                startX += width + margin;
            }
        }
    }
};

// UI Elements
const scoreboardUI = document.getElementById('scoreboard');
const currentScoreUI = document.getElementById('current-score');
const bestScoreUI = document.getElementById('best-score');
const restartBtn = document.getElementById('restart-btn');
const scoreboardQuitBtn = document.getElementById('scoreboard-quit-btn');
const displayUsernameUI = document.getElementById('display-username');
const quitGameBtn = document.getElementById('quit-game-btn');

const mainMenu = document.getElementById('main-menu');
const gameWrapper = document.getElementById('game-wrapper');
const usernameInput = document.getElementById('username-input');
const startGameBtn = document.getElementById('start-game-btn');
const loginError = document.getElementById('login-error');

const birdSelectionUI = document.getElementById('bird-selection');

function updateBirdSelectionVisibility() {
    if (currentState === 1) {
        birdSelectionUI.classList.add('hidden');
    } else {
        birdSelectionUI.classList.remove('hidden');
    }
}

function showScoreboard() {
    saveToLeaderboard(currentUser, score);
    renderLeaderboard(); // Update live leaderboard
    bestScore = getUserBestScore(currentUser);
    
    currentScoreUI.innerText = score;
    bestScoreUI.innerText = bestScore;
    
    restartBtn.innerText = "PLAY AGAIN";
    
    scoreboardUI.classList.remove('hidden');
}

function hideScoreboard() {
    scoreboardUI.classList.add('hidden');
}

// Event Listeners for Main Menu
startGameBtn.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    if (username.length === 0) {
        loginError.classList.remove('hidden');
        return;
    }
    
    loginError.classList.add('hidden');
    localStorage.setItem('flappyLastUser', username);
    currentUser = username;
    bestScore = getUserBestScore(currentUser);
    
    displayUsernameUI.innerText = currentUser;
    
    mainMenu.classList.add('hidden');
    gameWrapper.classList.remove('hidden');
    renderLeaderboard();
    
    // Reset and start game
    bird.y = GAME_CONFIG.canvas.height / 2;
    bird.speed = 0;
    bird.rotation = 0;
    pipes.reset();
    score = 0;
    speedMultiplier = GAME_CONFIG.difficulty.initialMultiplier;
    currentState = 0;
    updateBirdSelectionVisibility();
});

restartBtn.addEventListener('click', (e) => {
    if (e) e.stopPropagation();
    bird.speed = 0;
    bird.rotation = 0;
    bird.y = GAME_CONFIG.canvas.height / 2;
    pipes.reset();
    score = 0;
    speedMultiplier = GAME_CONFIG.difficulty.initialMultiplier;
    currentState = 0;
    hideScoreboard();
    updateBirdSelectionVisibility();
});

const handleQuit = (e) => {
    if (e) e.stopPropagation();
    if (currentState === 1 || currentState === 0) {
        saveToLeaderboard(currentUser, score);
    }
    hideScoreboard();
    gameWrapper.classList.add('hidden');
    mainMenu.classList.remove('hidden');
    renderLeaderboard();
    currentState = -1;
    updateBirdSelectionVisibility();
};

quitGameBtn.addEventListener('click', handleQuit);
if (scoreboardQuitBtn) {
    scoreboardQuitBtn.addEventListener('click', handleQuit);
}

// Control
function handleAction() {
    if (currentState === 2) {
        // 确保死亡后点击能顺畅触发重新开始 (Task 4.1)
        restartBtn.click();
        return;
    }
    if (currentState === -1) {
        return; // 主菜单不响应点击跳跃
    }
    
    console.log(`Action triggered. Current state: ${currentState}`);
    switch (currentState) {
        case 0:
            currentState = 1;
            updateBirdSelectionVisibility();
            bird.flap();
            break;
        case 1:
            bird.flap();
            break;
    }
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        handleAction();
    }
});

canvas.addEventListener('mousedown', () => {
    handleAction();
});

canvas.addEventListener('touchstart', (e) => {
    e.preventDefault(); // 防止双击缩放或其他默认行为
    handleAction();
}, { passive: false });

// Game Loop
function draw() {
    ctx.fillStyle = "#1a233a";
    ctx.fillRect(0, 0, GAME_CONFIG.canvas.width, GAME_CONFIG.canvas.height);
    
    bg.draw();
    pipes.draw();
    ground.draw();
    bird.draw();
    ui.drawReady();
    ui.drawGameOver();
    ui.drawScore();
}

function update(dt) {
    bird.update(dt);
    bg.update(dt);
    ground.update(dt);
    pipes.update(dt);
}

function loop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = (timestamp - lastTime) / 1000; // 转换为秒
    lastTime = timestamp;

    // 防止因为切换标签页导致的dt过大
    if (dt < 0.1) {
        update(dt);
    }
    
    draw();
    frames++;
    requestAnimationFrame(loop);
}

// Start
function initBirdSelectionUI() {
    const container = document.getElementById('bird-options-container');
    if (!container) return;
    
    container.innerHTML = '';
    GAME_RESOURCES.birds.forEach((birdStyle, index) => {
        const img = document.createElement('img');
        img.src = birdStyle.avatar || birdStyle.open; // Fallback to open if avatar is missing
        img.className = `bird-option ${index === currentBirdIndex ? 'selected' : ''}`;
        img.dataset.index = index;
        img.alt = birdStyle.name;
        
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            currentBirdIndex = index;
            document.querySelectorAll('.bird-option').forEach(el => el.classList.remove('selected'));
            img.classList.add('selected');
        });
        
        container.appendChild(img);
    });
}

renderLeaderboard();
initBirdSelectionUI();
const lastUser = localStorage.getItem('flappyLastUser');
if (lastUser) {
    usernameInput.value = lastUser;
}
init();
if (typeof updateBirdSelectionVisibility === 'function') {
    updateBirdSelectionVisibility();
}