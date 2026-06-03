// Training Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initTrainingNavigation();
    initLessonCompletion();
    initWordCloud();
    initEmotionMatch();
    initBreathingExercise();
    initEmotionSolution();
    initValueAction();
    initPositiveGame();
    initSmartCheck();
    initStressStrategy();
    initDragAndDrop();
});

// Training Navigation
function initTrainingNavigation() {
    const navItems = document.querySelectorAll('.lesson-nav-item');
    const lessonContents = document.querySelectorAll('.lesson-content');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const lessonNum = this.getAttribute('data-lesson');

            // Update nav active state
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding lesson
            lessonContents.forEach(content => {
                content.classList.remove('active');
                if (content.getAttribute('data-lesson') === lessonNum) {
                    content.classList.add('active');
                }
            });

            // Scroll to top
            document.querySelector('.training-main').scrollTop = 0;
        });
    });

    // Next/Prev buttons
    const nextButtons = document.querySelectorAll('.btn-next');
    const prevButtons = document.querySelectorAll('.btn-prev');

    nextButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lessonNum = this.getAttribute('data-lesson');
            const navItem = document.querySelector(`.lesson-nav-item[data-lesson="${lessonNum}"]`);
            if (navItem) {
                navItem.click();
            }
        });
    });

    prevButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lessonNum = this.getAttribute('data-lesson');
            const navItem = document.querySelector(`.lesson-nav-item[data-lesson="${lessonNum}"]`);
            if (navItem) {
                navItem.click();
            }
        });
    });
}

// Lesson Completion
function initLessonCompletion() {
    const completeButtons = document.querySelectorAll('.btn-complete');

    completeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lessonNum = this.getAttribute('data-lesson');
            const navItem = document.querySelector(`.lesson-nav-item[data-lesson="${lessonNum}"]`);

            // Mark as completed
            if (navItem) {
                navItem.classList.remove('active');
                navItem.classList.add('completed');
                navItem.querySelector('.nav-status').textContent = '✅';
            }

            // Update progress
            updateTrainingProgress();

            // Save to localStorage
            saveTrainingProgress('training1', lessonNum);

            // Visual feedback
            this.textContent = '✓ Аяқталды!';
            this.style.background = 'var(--primary-light)';

            // If it's the last lesson, show completion message
            if (lessonNum === '8') {
                setTimeout(() => {
                    alert('🎉 Құттықтаймыз! Сен "Өзіңді тану" тренингін аяқтадың!');
                }, 500);
            }
        });
    });
}

function updateTrainingProgress() {
    const completedLessons = document.querySelectorAll('.lesson-nav-item.completed').length;
    const totalLessons = document.querySelectorAll('.lesson-nav-item').length;
    const percentage = Math.round((completedLessons / totalLessons) * 100);

    // Update sidebar progress
    const sidebarProgress = document.getElementById('sidebar-progress');
    const sidebarPercent = document.getElementById('sidebar-percent');

    if (sidebarProgress) {
        const circumference = 2 * Math.PI * 45;
        const offset = circumference - (percentage / 100) * circumference;
        sidebarProgress.style.strokeDashoffset = offset;
    }

    if (sidebarPercent) {
        sidebarPercent.textContent = percentage + '%';
    }
}

function saveTrainingProgress(trainingId, lessonNum) {
    let progress = JSON.parse(localStorage.getItem('trainingProgress') || '{}');
    if (!progress[trainingId]) {
        progress[trainingId] = [];
    }
    if (!progress[trainingId].includes(lessonNum)) {
        progress[trainingId].push(lessonNum);
    }
    localStorage.setItem('trainingProgress', JSON.stringify(progress));

    // Also update overall progress
    if (typeof updateOverallProgress === 'function') {
        updateOverallProgress();
    }
}

// Word Cloud
function initWordCloud() {
    const wordClouds = document.querySelectorAll('.word-cloud');

    wordClouds.forEach(cloud => {
        const words = cloud.querySelectorAll('.cloud-word');
        const resultSpan = cloud.parentElement.querySelector('.cloud-result span');
        let selectedCount = 0;

        words.forEach(word => {
            word.addEventListener('click', function() {
                const isSelected = this.getAttribute('data-selected') === 'true';

                if (isSelected) {
                    this.setAttribute('data-selected', 'false');
                    this.classList.remove('selected');
                    selectedCount--;
                } else {
                    this.setAttribute('data-selected', 'true');
                    this.classList.add('selected');
                    selectedCount++;
                }

                if (resultSpan) {
                    resultSpan.textContent = selectedCount;
                }
            });
        });
    });
}

// Emotion Match Game
function initEmotionMatch() {
    const games = document.querySelectorAll('.emotion-match-game');

    games.forEach(game => {
        const rows = game.querySelectorAll('.match-row');
        const scoreElement = game.parentElement.querySelector('.match-score');
        let correctCount = 0;
        const totalCount = rows.length;

        rows.forEach(row => {
            const buttons = row.querySelectorAll('.match-btn');

            buttons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const isCorrect = this.getAttribute('data-correct') === 'true';

                    // Disable all buttons in this row
                    buttons.forEach(b => {
                        b.disabled = true;
                        if (b === this) {
                            if (isCorrect) {
                                b.classList.add('correct');
                            } else {
                                b.classList.add('incorrect');
                            }
                        } else if (b.getAttribute('data-correct') === 'true') {
                            b.classList.add('correct');
                        }
                    });

                    if (isCorrect) {
                        correctCount++;
                    }

                    if (scoreElement) {
                        scoreElement.textContent = `Дұрыс: ${correctCount}/${totalCount}`;
                    }
                });
            });
        });
    });
}

// Breathing Exercise
function initBreathingExercise() {
    const startBtn = document.getElementById('start-breath');
    const breathCircle = document.getElementById('breath-circle');
    const breathText = breathCircle.querySelector('.breath-text');
    const breathInstruction = document.getElementById('breath-instruction');

    if (!startBtn) return;

    let isRunning = false;
    let breathInterval;

    startBtn.addEventListener('click', function() {
        if (isRunning) {
            // Stop
            clearInterval(breathInterval);
            isRunning = false;
            startBtn.textContent = 'Бастау';
            breathCircle.classList.remove('inhale', 'hold', 'exhale');
            breathText.textContent = 'Дайындал';
            breathInstruction.textContent = '"Бастау" батырмасын басып, тыныс алу жаттығуын баста';
            return;
        }

        isRunning = true;
        startBtn.textContent = 'Тоқтату';

        let phase = 0; // 0: inhale, 1: hold, 2: exhale

        function breathe() {
            if (phase === 0) {
                breathCircle.classList.remove('hold', 'exhale');
                breathCircle.classList.add('inhale');
                breathText.textContent = 'Ішке ал (4 сек)';
                breathInstruction.textContent = 'Мұрын арқылы 4 секунд ішке тыныс ал...';
                phase = 1;
                setTimeout(breathe, 4000);
            } else if (phase === 1) {
                breathCircle.classList.remove('inhale', 'exhale');
                breathCircle.classList.add('hold');
                breathText.textContent = 'Ұста (7 сек)';
                breathInstruction.textContent = '7 секунд тынысыңды ұста...';
                phase = 2;
                setTimeout(breathe, 7000);
            } else {
                breathCircle.classList.remove('inhale', 'hold');
                breathCircle.classList.add('exhale');
                breathText.textContent = 'Сыртқа шығар (8 сек)';
                breathInstruction.textContent = '8 секунд сыртқа шығар...';
                phase = 0;
                setTimeout(breathe, 8000);
            }
        }

        breathe();
    });
}

// Emotion Solution Game
function initEmotionSolution() {
    const games = document.querySelectorAll('.emotion-solution-game');

    games.forEach(game => {
        const items = game.querySelectorAll('.es-item');
        const scoreElement = game.parentElement.querySelector('.es-score');
        let correctCount = 0;
        const totalCount = items.length;

        items.forEach(item => {
            const buttons = item.querySelectorAll('.es-btn');

            buttons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const isCorrect = this.getAttribute('data-correct') === 'true';

                    buttons.forEach(b => {
                        b.disabled = true;
                        if (b === this) {
                            if (isCorrect) {
                                b.classList.add('correct');
                            } else {
                                b.classList.add('incorrect');
                            }
                        } else if (b.getAttribute('data-correct') === 'true') {
                            b.classList.add('correct');
                        }
                    });

                    if (isCorrect) {
                        correctCount++;
                    }

                    if (scoreElement) {
                        scoreElement.textContent = `Дұрыс: ${correctCount}/${totalCount}`;
                    }
                });
            });
        });
    });
}

// Value Action Game
function initValueAction() {
    const games = document.querySelectorAll('.value-action-game');

    games.forEach(game => {
        const items = game.querySelectorAll('.va-item');
        const scoreElement = game.parentElement.querySelector('.va-score');
        let correctCount = 0;
        const totalCount = items.length;

        items.forEach(item => {
            const buttons = item.querySelectorAll('.va-btn');

            buttons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const isCorrect = this.getAttribute('data-correct') === 'true';

                    buttons.forEach(b => {
                        b.disabled = true;
                        if (b === this) {
                            if (isCorrect) {
                                b.classList.add('correct');
                            } else {
                                b.classList.add('incorrect');
                            }
                        } else if (b.getAttribute('data-correct') === 'true') {
                            b.classList.add('correct');
                        }
                    });

                    if (isCorrect) {
                        correctCount++;
                    }

                    if (scoreElement) {
                        scoreElement.textContent = `Дұрыс: ${correctCount}/${totalCount}`;
                    }
                });
            });
        });
    });
}

// Positive Game
function initPositiveGame() {
    const games = document.querySelectorAll('.positive-game');

    games.forEach(game => {
        const items = game.querySelectorAll('.pos-item');
        const scoreElement = game.parentElement.querySelector('.pos-score');
        let correctCount = 0;
        const totalCount = items.length;

        items.forEach(item => {
            const buttons = item.querySelectorAll('.pos-btn');

            buttons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const isCorrect = this.getAttribute('data-correct') === 'true';

                    buttons.forEach(b => {
                        b.disabled = true;
                        if (b === this) {
                            if (isCorrect) {
                                b.classList.add('correct');
                            } else {
                                b.classList.add('incorrect');
                            }
                        } else if (b.getAttribute('data-correct') === 'true') {
                            b.classList.add('correct');
                        }
                    });

                    if (isCorrect) {
                        correctCount++;
                    }

                    if (scoreElement) {
                        scoreElement.textContent = `Дұрыс: ${correctCount}/${totalCount}`;
                    }
                });
            });
        });
    });
}

// SMART Check Game
function initSmartCheck() {
    const checkBtn = document.getElementById('check-smart');
    if (!checkBtn) return;

    checkBtn.addEventListener('click', function() {
        const items = document.querySelectorAll('.sc-item');
        let totalCorrect = 0;
        let totalChecked = 0;

        items.forEach(item => {
            const checkboxes = item.querySelectorAll('input[type="checkbox"]');
            const feedback = item.querySelector('.sc-feedback');
            let itemCorrect = 0;
            let itemTotal = 0;

            checkboxes.forEach(cb => {
                const isCorrect = cb.getAttribute('data-correct') === 'true';
                const isChecked = cb.checked;

                if (isCorrect) itemTotal++;
                if (isChecked && isCorrect) {
                    itemCorrect++;
                    totalCorrect++;
                }
                if (isChecked) totalChecked++;
            });

            if (feedback) {
                feedback.classList.add('show');
                if (itemCorrect === itemTotal && itemCorrect > 0) {
                    feedback.textContent = '✅ Дұрыс! Барлық критерийлер дұрыс белгіленген.';
                    feedback.className = 'sc-feedback show correct';
                } else {
                    feedback.textContent = `❌ ${itemTotal-itemCorrect} критерий дұрыс емес. Қайта қара.`;
                    feedback.className = 'sc-feedback show incorrect';
                }
            }
        });

        const scoreElement = document.getElementById('sc-score');
        if (scoreElement) {
            scoreElement.textContent = `Дұрыс белгіленген: ${totalCorrect}`;
        }
    });
}

// Stress Strategy Game
function initStressStrategy() {
    const games = document.querySelectorAll('.stress-strategy-game');

    games.forEach(game => {
        const items = game.querySelectorAll('.ss-item');
        const scoreElement = game.parentElement.querySelector('.ss-score');
        let correctCount = 0;
        const totalCount = items.length;

        items.forEach(item => {
            const buttons = item.querySelectorAll('.ss-btn');

            buttons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const isCorrect = this.getAttribute('data-correct') === 'true';

                    buttons.forEach(b => {
                        b.disabled = true;
                        if (b === this) {
                            if (isCorrect) {
                                b.classList.add('correct');
                            } else {
                                b.classList.add('incorrect');
                            }
                        } else if (b.getAttribute('data-correct') === 'true') {
                            b.classList.add('correct');
                        }
                    });

                    if (isCorrect) {
                        correctCount++;
                    }

                    if (scoreElement) {
                        scoreElement.textContent = `Дұрыс: ${correctCount}/${totalCount}`;
                    }
                });
            });
        });
    });
}

// Drag and Drop for Ranking
function initDragAndDrop() {
    const rankingLists = document.querySelectorAll('.ranking-list');

    rankingLists.forEach(list => {
        let draggedItem = null;

        const items = list.querySelectorAll('.rank-item');

        items.forEach(item => {
            item.addEventListener('dragstart', function(e) {
                draggedItem = this;
                this.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
            });

            item.addEventListener('dragend', function() {
                this.classList.remove('dragging');
                draggedItem = null;
                updateRankNumbers(list);
            });

            item.addEventListener('dragover', function(e) {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';

                if (this !== draggedItem) {
                    const rect = this.getBoundingClientRect();
                    const midpoint = rect.top + rect.height / 2;

                    if (e.clientY < midpoint) {
                        list.insertBefore(draggedItem, this);
                    } else {
                        list.insertBefore(draggedItem, this.nextSibling);
                    }
                }
            });
        });
    });
}

function updateRankNumbers(list) {
    const items = list.querySelectorAll('.rank-item');
    items.forEach((item, index) => {
        const numElement = item.querySelector('.rank-num');
        if (numElement) {
            numElement.textContent = index + 1;
        }
    });
}

// Load saved progress on page load
function loadTrainingProgress() {
    const progress = JSON.parse(localStorage.getItem('trainingProgress') || '{}');
    const training1Progress = progress['training1'] || [];

    training1Progress.forEach(lessonNum => {
        const navItem = document.querySelector(`.lesson-nav-item[data-lesson="${lessonNum}"]`);
        if (navItem) {
            navItem.classList.add('completed');
            navItem.querySelector('.nav-status').textContent = '✅';
        }
    });

    updateTrainingProgress();
}

// Call load progress when DOM is loaded
document.addEventListener('DOMContentLoaded', loadTrainingProgress);
