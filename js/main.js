// Main JavaScript for Psychology Site

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Progress circle animation
    const progressCircles = document.querySelectorAll('.progress-circle');
    progressCircles.forEach(circle => {
        const progress = circle.getAttribute('data-progress') || 0;
        const bar = circle.querySelector('.progress-bar');
        if (bar) {
            const circumference = 2 * Math.PI * 45;
            const offset = circumference - (progress / 100) * circumference;
            bar.style.strokeDashoffset = offset;
        }
    });

    // Training progress bars
    const progressFills = document.querySelectorAll('.progress-fill[data-progress]');
    progressFills.forEach(fill => {
        const progress = fill.getAttribute('data-progress');
        fill.style.width = progress + '%';
    });

    // Quiz functionality
    initQuiz();

    // True/False functionality
    initTrueFalse();

    // Matching functionality
    initMatching();

    // Fill in the blanks functionality
    initFillBlanks();

    // Scenario functionality
    initScenario();

    // Training start buttons
    initTrainingButtons();

    // Practical work submission
    initPracticalButtons();
});

// Quiz functionality
function initQuiz() {
    let currentQuestion = 1;
    const totalQuestions = 10;
    let answers = {};

    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const finishBtn = document.getElementById('finish-btn');

    if (!nextBtn) return;

    nextBtn.addEventListener('click', function() {
        // Save answer
        const currentQ = document.querySelector(`.quiz-question[data-question="${currentQuestion}"]`);
        const selected = currentQ.querySelector('input[type="radio"]:checked');

        if (!selected) {
            alert('Жауап таңдаңыз!');
            return;
        }

        answers[currentQuestion] = selected.value;

        // Hide current question
        currentQ.style.display = 'none';

        // Show next question
        currentQuestion++;
        const nextQ = document.querySelector(`.quiz-question[data-question="${currentQuestion}"]`);

        if (nextQ) {
            nextQ.style.display = 'block';
            prevBtn.style.display = 'inline-block';

            if (currentQuestion === totalQuestions) {
                nextBtn.style.display = 'none';
                finishBtn.style.display = 'inline-block';
            }
        }
    });

    prevBtn.addEventListener('click', function() {
        const currentQ = document.querySelector(`.quiz-question[data-question="${currentQuestion}"]`);
        currentQ.style.display = 'none';

        currentQuestion--;
        const prevQ = document.querySelector(`.quiz-question[data-question="${currentQuestion}"]`);
        prevQ.style.display = 'block';

        if (currentQuestion === 1) {
            prevBtn.style.display = 'none';
        }

        nextBtn.style.display = 'inline-block';
        finishBtn.style.display = 'none';
    });

    finishBtn.addEventListener('click', function() {
        // Save last answer
        const currentQ = document.querySelector(`.quiz-question[data-question="${currentQuestion}"]`);
        const selected = currentQ.querySelector('input[type="radio"]:checked');

        if (!selected) {
            alert('Жауап таңдаңыз!');
            return;
        }

        answers[currentQuestion] = selected.value;

        // Calculate results
        const result = calculateQuizResults(answers);

        // Show results
        currentQ.style.display = 'none';
        document.querySelector('.quiz-results').style.display = 'block';
        document.querySelector('.quiz-navigation').style.display = 'none';

        document.getElementById('result-icon').textContent = result.icon;
        document.getElementById('result-title').textContent = result.title;
        document.getElementById('result-description').textContent = result.description;

        const adviceList = document.getElementById('result-advice');
        adviceList.innerHTML = '';
        result.advice.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            adviceList.appendChild(li);
        });

        // Save progress
        saveProgress('quiz1', 'completed');
    });
}

function calculateQuizResults(answers) {
    const counts = { a: 0, b: 0, c: 0, d: 0 };
    Object.values(answers).forEach(answer => {
        counts[answer]++;
    });

    const max = Math.max(counts.a, counts.b, counts.c, counts.d);

    if (counts.a === max) {
        return {
            icon: '😔',
            title: 'Пассивті қарым-қатынас стилі',
            description: 'Сен көбінесе басқалардың пікіріне сәйкес келесің, өз қалауыңды айтудан қашасың. Бұл сенің мүмкіндіктеріңді шектейді.',
            advice: [
                'Өз пікіріңді айтуды үйрену керек',
                '"Мен" хабарларын қолдануды практикала',
                'Кішкентай қадамдардан баста',
                'Өзіңді қабылдауды дамыт'
            ]
        };
    } else if (counts.b === max) {
        return {
            icon: '😠',
            title: 'Агрессивті қарым-қатынас стилі',
            description: 'Сен өз пікіріңді күшпен қабылдатуға тырысып, басқалардың сезімін ескермейсің. Бұл қарым-қатынасты бұзады.',
            advice: [
                'Басқаларды тыңдауды үйрену керек',
                'Эмпатия дағдыларын дамыт',
                'Конфликтті шешу техникаларын үйрен',
                'Бітімгершілікке тырысу керек'
            ]
        };
    } else if (counts.c === max) {
        return {
            icon: '😊',
            title: 'Бітімгершіл қарым-қатынас стилі',
            description: 'Сен өз пікіріңді анық айтасың, бірақ басқаларды да құрметтейсің. Бұл ең тиімді стиль!',
            advice: [
                'Осы стиліңді сақта',
                'Басқаларға көмектесуге тырысу',
                'Конфликттерді конструктивті шешу',
                'Өз дағдыларыңды дамытуды жалғастыр'
            ]
        };
    } else {
        return {
            icon: '😐',
            title: 'Бейтарап қарым-қатынас стилі',
            description: 'Сен қарым-қатынастан аулақ болуға тырысып, көбінесе үндемейсің. Бұл сені оқшаулауға әкелуі мүмкін.',
            advice: [
                'Басқалармен қарым-қатынас жасауды үйрен',
                'Өз сезімдеріңді бөлісуге тырысу',
                'Топтық іс-шараларға қатысу',
                'Әлеуметтік дағдыларды дамыт'
            ]
        };
    }
}

// True/False functionality
function initTrueFalse() {
    let currentTF = 1;
    const totalTF = 10;
    let tfScore = 0;

    const tfNextBtn = document.getElementById('tf-next-btn');
    if (!tfNextBtn) return;

    const tfButtons = document.querySelectorAll('.tf-btn');
    tfButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const question = this.closest('.tf-question');
            const feedback = question.querySelector('.tf-feedback');
            const correct = this.getAttribute('data-answer') === 'true';

            if (this.classList.contains('tf-true')) {
                if (correct) {
                    feedback.textContent = '✅ Дұрыс! Бұл ақиқат.';
                    feedback.className = 'tf-feedback correct';
                    tfScore++;
                } else {
                    feedback.textContent = '❌ Қате! Бұл жалған.';
                    feedback.className = 'tf-feedback incorrect';
                }
            } else {
                if (!correct) {
                    feedback.textContent = '✅ Дұрыс! Бұл жалған.';
                    feedback.className = 'tf-feedback correct';
                    tfScore++;
                } else {
                    feedback.textContent = '❌ Қате! Бұл ақиқат.';
                    feedback.className = 'tf-feedback incorrect';
                }
            }

            // Disable buttons
            question.querySelectorAll('.tf-btn').forEach(b => b.disabled = true);

            // Update button text
            if (currentTF === totalTF) {
                tfNextBtn.textContent = 'Нәтижені көру';
            }
        });
    });

    tfNextBtn.addEventListener('click', function() {
        const currentQ = document.querySelector(`.tf-question[data-tf="${currentTF}"]`);

        if (currentTF === totalTF) {
            // Show results
            currentQ.style.display = 'none';
            document.querySelector('.tf-results').style.display = 'block';
            document.getElementById('tf-correct').textContent = tfScore;

            let message = '';
            if (tfScore >= 8) {
                message = '🎉 Керемет! Сен қарым-қатынас мәдениетін жақсы білесің!';
            } else if (tfScore >= 5) {
                message = '👍 Жақсы! Бірақ тағы да үйрену керек.';
            } else {
                message = '📚 Қайтадан оқып, үйрену керек.';
            }
            document.getElementById('tf-message').textContent = message;

            this.style.display = 'none';
            saveProgress('truefalse', 'completed');
            return;
        }

        currentQ.style.display = 'none';
        currentTF++;
        const nextQ = document.querySelector(`.tf-question[data-tf="${currentTF}"]`);
        nextQ.style.display = 'block';
    });
}

// Matching functionality
function initMatching() {
    let selectedTerm = null;
    let matchedCount = 0;
    const totalMatches = 8;

    const matchingItems = document.querySelectorAll('.matching-item');

    matchingItems.forEach(item => {
        item.addEventListener('click', function() {
            if (this.classList.contains('matched')) return;

            const matchId = this.getAttribute('data-match');

            if (!selectedTerm) {
                // Select term
                if (this.closest('.terms-column')) {
                    selectedTerm = this;
                    this.classList.add('selected');
                }
            } else {
                // Select definition
                if (this.closest('.defs-column')) {
                    const termId = selectedTerm.getAttribute('data-match');
                    const defId = this.getAttribute('data-match');

                    if (termId === defId) {
                        // Correct match
                        selectedTerm.classList.remove('selected');
                        selectedTerm.classList.add('matched');
                        this.classList.add('matched');
                        matchedCount++;

                        document.getElementById('matching-correct').textContent = matchedCount;

                        if (matchedCount === totalMatches) {
                            document.getElementById('matching-message').textContent = '🎉 Құттықтаймыз! Барлығын дұрыс сәйкестендірдіңіз!';
                            saveProgress('matching', 'completed');
                        }
                    } else {
                        // Wrong match
                        selectedTerm.classList.remove('selected');
                        selectedTerm.classList.add('wrong');
                        this.classList.add('wrong');

                        setTimeout(() => {
                            selectedTerm.classList.remove('wrong');
                            this.classList.remove('wrong');
                        }, 1000);
                    }

                    selectedTerm = null;
                } else {
                    // Change selection
                    selectedTerm.classList.remove('selected');
                    selectedTerm = this;
                    this.classList.add('selected');
                }
            }
        });
    });
}

// Fill in the blanks functionality
function initFillBlanks() {
    const checkBtn = document.getElementById('check-fb');
    if (!checkBtn) return;

    checkBtn.addEventListener('click', function() {
        const inputs = document.querySelectorAll('.fb-input');
        let correct = 0;
        let total = 0;

        inputs.forEach(input => {
            const answer = input.getAttribute('data-answer').toLowerCase();
            const userAnswer = input.value.trim().toLowerCase();

            total++;

            if (userAnswer === answer) {
                input.classList.add('correct');
                input.classList.remove('incorrect');
                correct++;
            } else {
                input.classList.add('incorrect');
                input.classList.remove('correct');
            }
        });

        const results = document.getElementById('fb-results');
        results.style.display = 'block';

        if (correct === total) {
            results.textContent = `🎉 Керемет! Барлық ${total} жауап дұрыс!`;
            results.style.background = 'rgba(76, 175, 80, 0.1)';
            results.style.color = 'var(--primary)';
            saveProgress('fillblanks', 'completed');
        } else {
            results.textContent = `Сен ${correct}/${total} дұрыс тапсырдың. Қайтадан көріп шық!`;
            results.style.background = 'rgba(255, 152, 0, 0.1)';
            results.style.color = 'var(--secondary)';
        }
    });
}

// Scenario functionality
function initScenario() {
    let currentScenario = 1;
    const totalScenarios = 3;

    const scenarioNextBtn = document.getElementById('scenario-next');
    if (!scenarioNextBtn) return;

    const scenarioOptions = document.querySelectorAll('.scenario-option');
    scenarioOptions.forEach(option => {
        option.addEventListener('click', function() {
            const isCorrect = this.getAttribute('data-correct') === 'true';

            // Remove selected from siblings
            this.parentElement.querySelectorAll('.scenario-option').forEach(opt => {
                opt.classList.remove('selected', 'correct', 'incorrect');
            });

            // Add appropriate class
            this.classList.add('selected');
            if (isCorrect) {
                this.classList.add('correct');
            } else {
                this.classList.add('incorrect');
            }
        });
    });

    scenarioNextBtn.addEventListener('click', function() {
        const currentCard = document.querySelector(`.scenario-card[data-scenario="${currentScenario}"]`);

        if (currentScenario === totalScenarios) {
            this.textContent = 'Аяқталды!';
            this.disabled = true;
            saveProgress('scenario', 'completed');
            return;
        }

        currentCard.style.display = 'none';
        currentScenario++;
        const nextCard = document.querySelector(`.scenario-card[data-scenario="${currentScenario}"]`);
        nextCard.style.display = 'block';

        if (currentScenario === totalScenarios) {
            this.textContent = 'Аяқтау';
        }
    });
}

// Training buttons
function initTrainingButtons() {
    const trainingButtons = document.querySelectorAll('.start-training');

    trainingButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const trainingId = this.getAttribute('data-training');
            alert(`Тренинг ${trainingId} басталды! Бұл бөлімде тренинг материалдары болар еді.`);

            // Update progress
            const progressBar = this.parentElement.querySelector('.progress-fill');
            const progressText = this.parentElement.querySelector('.progress-text');

            if (progressBar && progressText) {
                progressBar.setAttribute('data-progress', '100');
                progressBar.style.width = '100%';
                progressText.textContent = progressText.textContent.replace('0/', '1/');
            }

            saveProgress(`training${trainingId}`, 'started');
        });
    });
}

// Practical buttons
function initPracticalButtons() {
    const submitButtons = document.querySelectorAll('.submit-work');

    submitButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const workId = this.getAttribute('data-work');
            const statusElement = document.getElementById(`status-work${workId}`);

            if (statusElement) {
                statusElement.textContent = 'Тексеруде';
                statusElement.style.color = 'var(--secondary)';

                setTimeout(() => {
                    statusElement.textContent = 'Аяқталды';
                    statusElement.style.color = 'var(--primary)';
                }, 2000);
            }

            saveProgress(`work${workId}`, 'completed');
        });
    });
}

// Progress saving (localStorage)
function saveProgress(key, value) {
    let progress = JSON.parse(localStorage.getItem('psychologyProgress') || '{}');
    progress[key] = value;
    localStorage.setItem('psychologyProgress', JSON.stringify(progress));

    updateOverallProgress();
}

function updateOverallProgress() {
    const progress = JSON.parse(localStorage.getItem('psychologyProgress') || '{}');
    const totalTasks = 25; // Total number of tasks
    const completedTasks = Object.keys(progress).length;
    const percentage = Math.round((completedTasks / totalTasks) * 100);

    // Update progress circle
    const progressCircle = document.querySelector('.progress-circle[data-progress]');
    if (progressCircle) {
        progressCircle.setAttribute('data-progress', percentage);
        const bar = progressCircle.querySelector('.progress-bar');
        if (bar) {
            const circumference = 2 * Math.PI * 45;
            const offset = circumference - (percentage / 100) * circumference;
            bar.style.strokeDashoffset = offset;
        }

        const percentText = progressCircle.querySelector('.progress-percent');
        if (percentText) {
            percentText.textContent = percentage + '%';
        }
    }

    // Update stats
    const completedTrainings = Object.keys(progress).filter(k => k.startsWith('training')).length;
    const completedWorks = Object.keys(progress).filter(k => k.startsWith('work')).length;
    const completedInteractive = Object.keys(progress).filter(k => ['quiz1', 'truefalse', 'matching', 'fillblanks', 'scenario'].includes(k)).length;

    const trainingsElement = document.getElementById('completed-trainings');
    if (trainingsElement) trainingsElement.textContent = `${completedTrainings}/5`;

    const tasksElement = document.getElementById('completed-tasks');
    if (tasksElement) tasksElement.textContent = `${completedTasks}/${totalTasks}`;

    const badgesElement = document.getElementById('earned-badges');
    if (badgesElement) badgesElement.textContent = `${Math.floor(completedTasks / 2.5)}/10`;

    // Update badges
    updateBadges(progress);
}

function updateBadges(progress) {
    const badgeMap = {
        'training1': 'starter',
        'training2': 'listener',
        'training3': 'peacemaker',
        'training4': 'friend',
        'training5': 'social'
    };

    Object.entries(badgeMap).forEach(([key, badgeId]) => {
        if (progress[key]) {
            const badge = document.querySelector(`[data-badge="${badgeId}"]`);
            if (badge) {
                badge.classList.remove('locked');
                badge.classList.add('unlocked');
            }
        }
    });

    // Check for master badge
    const allTrainings = ['training1', 'training2', 'training3', 'training4', 'training5'];
    if (allTrainings.every(t => progress[t])) {
        const masterBadge = document.querySelector('[data-badge="master"]');
        if (masterBadge) {
            masterBadge.classList.remove('locked');
            masterBadge.classList.add('unlocked');
        }
    }

    // Check for thinker badge
    if (progress['quiz1']) {
        const thinkerBadge = document.querySelector('[data-badge="thinker"]');
        if (thinkerBadge) {
            thinkerBadge.classList.remove('locked');
            thinkerBadge.classList.add('unlocked');
        }
    }

    // Check for explorer badge
    const allWorks = ['work1', 'work2', 'work3', 'work4', 'work5'];
    if (allWorks.every(w => progress[w])) {
        const explorerBadge = document.querySelector('[data-badge="explorer"]');
        if (explorerBadge) {
            explorerBadge.classList.remove('locked');
            explorerBadge.classList.add('unlocked');
        }
    }

    // Check for champion badge
    const allBadges = document.querySelectorAll('.badge-item.unlocked');
    if (allBadges.length >= 9) {
        const championBadge = document.querySelector('[data-badge="champion"]');
        if (championBadge) {
            championBadge.classList.remove('locked');
            championBadge.classList.add('unlocked');
        }
    }
}

// Initialize progress on page load
function initProgress() {
    updateOverallProgress();
}

// Call initProgress when DOM is loaded
document.addEventListener('DOMContentLoaded', initProgress);
