class DrunkWizardGame {
    constructor() {
        // Game state
        this.gameState = 'menu';
        this.currentRound = 1;
        this.maxRounds = 5;
        this.score = 0;

        // Player stats
        this.playerHealth = 100;
        this.playerMana = 100;
        this.playerMaxHealth = 100;
        this.playerMaxMana = 100;

        // Enemy stats
        this.enemyHealth = 100;
        this.enemyMaxHealth = 100;
        this.enemyCastProgress = 0;
        this.enemyCastTime = 3000;

        // Game systems
        this.spellSystem = new SpellSystem();
        this.effects = new DrunkEffects();
        this.achievementSystem = new AchievementSystem();
        this.achievementUI = new AchievementUI();
        this.gameModeManager = new GameModeManager();
        this.dailyChallengeManager = new DailyChallengeManager();
        this.leaderboardManager = new LeaderboardManager();
        this.settingsManager = new SettingsManager();
        this.canvas = null;
        this.canvasEffects = null;

        // UI Manager
        this.uiManager = new UIManager(this);

        // Timing
        this.roundStartTime = 0;
        this.enemyCastTimer = null;
        this.gameLoopId = null;

        // Tracking
        this.gameStartTime = 0;
        this.spellsCastCount = 0;
        this.totalAccuracy = 0;
        this.maxDamageDealt = 0;
        this.totalManaUsed = 0;
        this.perfectSpellsCount = 0;
        this.easterEggTriggered = null;
        this.noDamageTaken = true;

        this.elements = {};
        this.init();
    }

    init() {
        this.setupCanvas();
        this.cacheElements();
        this.bindEvents();
        this.showStartScreen();
    }

    setupCanvas() {
        this.canvas = document.getElementById('game-canvas');
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.ctx = this.canvas.getContext('2d');
        this.canvasEffects = new CanvasEffects(this.canvas, this.ctx);

        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
            this.canvasEffects.resize();
        });
    }

    cacheElements() {
        this.elements = {
            startScreen: document.getElementById('start-screen'),
            achievementsScreen: document.getElementById('achievements-screen'),
            leaderboardScreen: document.getElementById('leaderboard-screen'),
            settingsScreen: document.getElementById('settings-screen'),
            gameOver: document.getElementById('game-over'),
            startBtn: document.getElementById('start-btn'),
            restartBtn: document.getElementById('restart-btn'),
            achievementsBtn: document.getElementById('achievements-btn'),
            leaderboardBtn: document.getElementById('leaderboard-btn'),
            settingsBtn: document.getElementById('settings-btn'),
            closeAchievements: document.getElementById('close-achievements'),
            closeLeaderboard: document.getElementById('close-leaderboard'),
            closeSettings: document.getElementById('close-settings'),
            playerHealth: document.getElementById('player-health'),
            playerMana: document.getElementById('player-mana'),
            enemyHealth: document.getElementById('enemy-health'),
            enemyProgress: document.getElementById('enemy-progress'),
            roundCounter: document.getElementById('round-counter'),
            playerLevel: document.getElementById('player-level'),
            playerTitle: document.getElementById('player-title'),
            completionProgress: document.getElementById('completion-progress'),
            completionText: document.getElementById('completion-text'),
            gamesWon: document.getElementById('games-won'),
            winRate: document.getElementById('win-rate'),
            bestScore: document.getElementById('best-score'),
            challengeName: document.getElementById('challenge-name'),
            challengeDesc: document.getElementById('challenge-desc'),
            challengeReward: document.getElementById('challenge-reward'),
            modeButtons: document.getElementById('mode-buttons'),
            targetSpell: document.getElementById('target-spell'),
            spellInput: document.getElementById('spell-input'),
            keyMap: document.getElementById('key-map'),
            currentAttempt: document.getElementById('current-attempt'),
            accuracyDisplay: document.getElementById('accuracy-display'),
            spellCastMsg: document.getElementById('spell-cast-msg'),
            roundResult: document.getElementById('round-result'),
            finalResult: document.getElementById('final-result'),
            finalMessage: document.getElementById('final-message'),
            achievementsList: document.getElementById('achievements-list'),
            leaderboardContent: document.getElementById('leaderboard-content')
        };
    }

    bindEvents() {
        this.elements.startBtn.addEventListener('click', () => this.startGame());
        this.elements.restartBtn.addEventListener('click', () => this.restartGame());
        this.elements.achievementsBtn.addEventListener('click', () => this.showAchievements());
        this.elements.leaderboardBtn.addEventListener('click', () => this.showLeaderboard());
        this.elements.settingsBtn.addEventListener('click', () => this.showSettings());
        this.elements.closeAchievements.addEventListener('click', () => this.hideModal('achievementsScreen'));
        this.elements.closeLeaderboard.addEventListener('click', () => this.hideModal('leaderboardScreen'));
        this.elements.closeSettings.addEventListener('click', () => this.hideModal('settingsScreen'));
        this.elements.spellInput.addEventListener('input', (e) => this.handleSpellInput(e));
        this.elements.spellInput.addEventListener('keydown', (e) => this.handleKeyDown(e));
        this.bindSettingsEvents();

        document.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    showStartScreen() {
        this.elements.startScreen.classList.remove('hidden');
        this.elements.gameOver.classList.add('hidden');
        this.gameState = 'menu';

        this.uiManager.updatePlayerInfo();
        this.uiManager.createModeSelection();

        const newModeUnlocks = this.gameModeManager.checkUnlocks(this.achievementSystem);
        if (newModeUnlocks.length > 0) {
            newModeUnlocks.forEach(mode => {
                this.effects.showFloatingText(
                    `New Mode Unlocked: ${mode.name}`,
                    window.innerWidth / 2,
                    window.innerHeight / 2,
                    '#ffd700'
                );
            });
        }
    }

    startGame() {
        this.elements.startScreen.classList.add('hidden');
        this.gameState = 'playing';
        
        // Reset game state
        this.currentRound = 1;
        this.playerHealth = this.playerMaxHealth;
        this.playerMana = this.playerMaxMana;
        this.enemyHealth = this.enemyMaxHealth;
        this.score = 0;
        this.effects.drunkLevel = 0;
        this.effects.updateDrunkEffects();
        
        this.startRound();
        this.startGameLoop();
    }

    startRound() {
        this.roundStartTime = Date.now();
        this.enemyCastProgress = 0;
        
        // Generate new spell and key mapping
        const isComboRound = this.currentRound >= 3;
        let spellInfo;
        
        if (isComboRound && Math.random() < 0.4) {
            spellInfo = this.spellSystem.generateComboSpell();
            this.elements.targetSpell.textContent = spellInfo.spell;
            this.elements.targetSpell.style.color = '#ffd700';
        } else {
            const spell = this.spellSystem.generateSpell();
            this.elements.targetSpell.textContent = spell;
            this.elements.targetSpell.style.color = '#ff6b6b';
        }
        
        // Generate new key scrambling
        this.spellSystem.generateKeyMapping();
        this.updateKeyMapDisplay();
        
        // Update UI
        this.elements.roundCounter.textContent = `Round ${this.currentRound}/${this.maxRounds}`;
        this.elements.spellInput.value = '';
        this.elements.spellInput.focus();
        this.elements.currentAttempt.textContent = '';
        this.elements.accuracyDisplay.textContent = '';
        
        // Start enemy casting
        this.startEnemyCast();
        
        // Add spell effect
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        this.canvasEffects.addSpellEffect(centerX, centerY, 'cast');
        
        this.effects.playSpellCastSound();
    }

    startEnemyCast() {
        const adjustedCastTime = this.enemyCastTime - (this.currentRound - 1) * 300;
        const castTime = Math.max(1500, adjustedCastTime);
        
        const startTime = Date.now();
        
        this.enemyCastTimer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            this.enemyCastProgress = Math.min((elapsed / castTime) * 100, 100);
            
            this.elements.enemyProgress.style.width = `${this.enemyCastProgress}%`;
            
            if (this.enemyCastProgress >= 100) {
                this.enemyWinsRound();
            }
        }, 16);
    }

    handleKeyDown(e) {
        if (this.gameState !== 'playing') return;
        
        // Handle special keys
        if (e.key === 'Enter') {
            e.preventDefault();
            this.attemptSpellCast();
        } else if (e.key === 'Escape') {
            this.elements.spellInput.value = '';
            this.updateTypingFeedback();
        }
    }

    handleSpellInput(e) {
        if (this.gameState !== 'playing') return;
        
        let inputValue = '';
        const originalValue = e.target.value;
        
        // Apply key scrambling to input
        for (let char of originalValue) {
            if (char === ' ') {
                inputValue += ' ';
            } else {
                inputValue += this.spellSystem.translateKey(char);
            }
        }
        
        // Check for easter eggs
        const easterEgg = this.spellSystem.checkEasterEgg(originalValue);
        if (easterEgg) {
            this.triggerEasterEgg(easterEgg);
            e.target.value = '';
            return;
        }
        
        // Update display with scrambled text
        e.target.value = inputValue;
        this.updateTypingFeedback();
        
        // Check if spell is complete
        const spellCheck = this.spellSystem.checkSpell(inputValue);
        if (spellCheck.isCorrect) {
            this.playerWinsRound(spellCheck.accuracy);
        }
    }

    updateTypingFeedback() {
        const typed = this.elements.spellInput.value.toLowerCase();
        const target = this.spellSystem.currentSpell.toLowerCase();
        
        const feedback = this.spellSystem.generateTypingFeedback(typed, target);
        
        // Update visual feedback
        let feedbackHTML = '';
        feedback.forEach(item => {
            const className = item.className || '';
            feedbackHTML += `<span class="${className}">${item.char}</span>`;
        });
        
        this.elements.currentAttempt.innerHTML = feedbackHTML;
        
        // Update accuracy
        const accuracy = this.spellSystem.calculateAccuracy(typed, target);
        this.elements.accuracyDisplay.textContent = `Accuracy: ${Math.round(accuracy)}%`;
    }

    attemptSpellCast() {
        const typed = this.elements.spellInput.value.toLowerCase();
        const spellCheck = this.spellSystem.checkSpell(typed);
        
        if (spellCheck.isCorrect) {
            this.playerWinsRound(spellCheck.accuracy);
        } else {
            // Partial cast - lose some mana and health
            this.playerMana = Math.max(0, this.playerMana - 15);
            this.playerHealth = Math.max(0, this.playerHealth - 5);
            this.updatePlayerStats();
            
            this.effects.playFailSound();
            this.effects.screenShake(0.5, 300);
            
            this.showMessage('Spell Failed!', '#ff4444', 1000);
        }
    }

    playerWinsRound(accuracy) {
        clearInterval(this.enemyCastTimer);
        
        const timeBonus = Math.max(0, (100 - this.enemyCastProgress) / 100);
        const spellPower = this.spellSystem.getSpellPower(accuracy, timeBonus);
        const manaCost = this.spellSystem.getManaCost(spellPower);
        
        // Apply spell effects
        this.enemyHealth = Math.max(0, this.enemyHealth - spellPower);
        this.playerMana = Math.max(0, this.playerMana - manaCost);
        
        // Add score
        this.score += Math.round(spellPower * (accuracy / 100) * (1 + timeBonus));
        
        this.updateStats();
        
        // Visual effects
        this.effects.playSuccessSound();
        this.canvasEffects.addSpellEffect(
            this.canvas.width * 0.8, 
            this.canvas.height * 0.3, 
            'hit'
        );
        this.effects.flashScreen('#44ff44', 0.2, 150);
        
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        this.effects.showFloatingText(`-${spellPower} DMG`, centerX + 100, centerY - 50, '#ff4444');
        
        if (accuracy >= 90) {
            this.effects.showFloatingText('PERFECT!', centerX, centerY - 100, '#ffd700');
        }
        
        this.showMessage('Spell Cast!', '#44ff44', 1000);
        
        setTimeout(() => this.checkRoundEnd(), 1000);
    }

    enemyWinsRound() {
        clearInterval(this.enemyCastTimer);
        
        const enemyDamage = 15 + Math.random() * 10;
        this.playerHealth = Math.max(0, this.playerHealth - enemyDamage);
        
        this.updatePlayerStats();
        
        // Visual effects
        this.effects.playDamageSound();
        this.canvasEffects.addSpellEffect(
            this.canvas.width * 0.2, 
            this.canvas.height * 0.3, 
            'hit'
        );
        this.effects.flashScreen('#ff4444', 0.3, 200);
        this.effects.screenShake(1, 400);
        
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        this.effects.showFloatingText(`-${Math.round(enemyDamage)} DMG`, centerX - 100, centerY - 50, '#ff4444');
        
        this.showMessage('Enemy Casts First!', '#ff4444', 1500);
        
        setTimeout(() => this.checkRoundEnd(), 1500);
    }

    checkRoundEnd() {
        if (this.playerHealth <= 0) {
            this.endGame(false);
            return;
        }
        
        if (this.enemyHealth <= 0) {
            this.endGame(true);
            return;
        }
        
        if (this.currentRound >= this.maxRounds) {
            this.endGame(this.playerHealth > this.enemyHealth);
            return;
        }
        
        // Continue to next round
        this.currentRound++;
        this.effects.increaseDrunkLevel();
        
        // Restore some mana
        this.playerMana = Math.min(this.playerMaxMana, this.playerMana + 20);
        this.updatePlayerStats();
        
        setTimeout(() => this.startRound(), 2000);
    }

    triggerEasterEgg(type) {
        switch (type) {
            case 'beer':
                this.playerMana = Math.max(0, this.playerMana - 20);
                this.effects.increaseDrunkLevel();
                this.effects.playBeerSound();
                this.effects.flashScreen('#ffaa00', 0.4, 300);
                this.showMessage('🍺 Burp! Temporary Invincibility!', '#ffaa00', 2000);
                
                // Temporary invincibility
                const originalHealth = this.playerHealth;
                setTimeout(() => {
                    if (this.playerHealth < originalHealth) {
                        this.playerHealth = originalHealth;
                        this.updatePlayerStats();
                    }
                }, 3000);
                break;
                
            case 'magic':
                this.playerMana = Math.min(this.playerMaxMana, this.playerMana + 30);
                this.updatePlayerStats();
                this.showMessage('✨ Magic Surge! Mana Restored!', '#4444ff', 2000);
                break;
                
            case 'wizard':
                this.playerHealth = Math.min(this.playerMaxHealth, this.playerHealth + 25);
                this.updatePlayerStats();
                this.showMessage('🧙‍♂️ Wizard Power! Health Restored!', '#44ff44', 2000);
                break;
        }
        
        this.canvasEffects.addSpellEffect(
            this.canvas.width / 2, 
            this.canvas.height / 2, 
            'beer'
        );
    }

    updateStats() {
        this.updatePlayerStats();
        this.updateEnemyStats();
    }

    updatePlayerStats() {
        const healthPercent = (this.playerHealth / this.playerMaxHealth) * 100;
        const manaPercent = (this.playerMana / this.playerMaxMana) * 100;
        
        this.elements.playerHealth.style.width = `${healthPercent}%`;
        this.elements.playerMana.style.width = `${manaPercent}%`;
    }

    updateEnemyStats() {
        const healthPercent = (this.enemyHealth / this.enemyMaxHealth) * 100;
        this.elements.enemyHealth.style.width = `${healthPercent}%`;
    }

    updateKeyMapDisplay() {
        const reverseMapping = this.spellSystem.getReverseMapping();
        const targetSpell = this.spellSystem.currentSpell.toLowerCase();
        
        let keyMapHTML = '';
        const uniqueChars = [...new Set(targetSpell.split(''))];
        
        uniqueChars.forEach(char => {
            if (char !== ' ') {
                const actualKey = reverseMapping[char] || char;
                keyMapHTML += `<span class="key-mapping">${char.toUpperCase()}→${actualKey.toUpperCase()}</span>`;
            }
        });
        
        this.elements.keyMap.innerHTML = keyMapHTML;
    }

    showMessage(text, color = '#ffd700', duration = 1500) {
        this.elements.spellCastMsg.textContent = text;
        this.elements.spellCastMsg.style.color = color;
        this.elements.spellCastMsg.classList.add('show');
        
        setTimeout(() => {
            this.elements.spellCastMsg.classList.remove('show');
        }, duration);
    }

    startGameLoop() {
        const loop = () => {
            if (this.gameState === 'playing') {
                // Update game systems
                this.updateGameSystems();
                this.gameLoopId = requestAnimationFrame(loop);
            }
        };
        loop();
    }

    updateGameSystems() {
        // Check for low mana warning
        if (this.playerMana < 20) {
            this.effects.pulseElement('player-mana', '#ff4444');
        }
        
        // Check for low health warning
        if (this.playerHealth < 30) {
            this.effects.pulseElement('player-health', '#ff4444');
        }
    }

    endGame(playerWon) {
        this.gameState = 'gameOver';
        clearInterval(this.enemyCastTimer);
        
        if (this.gameLoopId) {
            cancelAnimationFrame(this.gameLoopId);
        }
        
        // Show game over screen
        setTimeout(() => {
            if (playerWon) {
                this.elements.finalResult.textContent = '🏆 VICTORY! 🏆';
                this.elements.finalResult.style.color = '#ffd700';
                this.elements.finalMessage.textContent = `You've proven your magical prowess! Score: ${this.score}`;
                this.effects.playVictorySound();
            } else {
                this.elements.finalResult.textContent = '💀 DEFEAT 💀';
                this.elements.finalResult.style.color = '#ff4444';
                this.elements.finalMessage.textContent = `The enemy wizard was too powerful... Score: ${this.score}`;
                this.effects.playFailSound();
            }
            
            this.elements.gameOver.classList.remove('hidden');
        }, 1000);
    }

    restartGame() {
        this.elements.gameOver.classList.add('hidden');
        
        // Reset effects
        this.effects.drunkLevel = 0;
        this.effects.updateDrunkEffects();
        
        // Clear canvas effects
        this.canvasEffects.particles = [];
        
        this.showStartScreen();
    }

    showAchievements() {
        this.uiManager.showAchievements();
    }

    showLeaderboard() {
        this.uiManager.showLeaderboard();
    }

    showSettings() {
        this.uiManager.showSettings();
    }

    hideModal(modalId) {
        this.uiManager.hideModal(modalId);
    }

    bindSettingsEvents() {
        this.uiManager.bindSettingsEvents();
    }

    handleVisibilityChange() {
        if (document.hidden && this.gameState === 'playing') {
            this.gameState = 'paused';
            clearInterval(this.enemyCastTimer);
            if (this.gameLoopId) {
                cancelAnimationFrame(this.gameLoopId);
            }
        } else if (!document.hidden && this.gameState === 'paused') {
            this.gameState = 'playing';
            this.startEnemyCast();
            this.startGameLoop();
        }
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const game = new DrunkWizardGame();

    document.addEventListener('visibilitychange', () => {
        game.handleVisibilityChange();
    });

    window.addEventListener('beforeunload', (e) => {
        if (game.gameState === 'playing') {
            e.preventDefault();
            e.returnValue = 'Are you sure you want to leave? Your game progress will be lost.';
        }
    });

    window.addEventListener('popstate', (e) => {
        if (game.gameState === 'playing') {
            history.pushState(null, null, location.href);
            if (confirm('Are you sure you want to leave the game? Your progress will be lost.')) {
                history.back();
            }
        }
    });

    history.pushState(null, null, location.href);
});

// Export for testing/debugging
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DrunkWizardGame;
} else {
    window.DrunkWizardGame = DrunkWizardGame;
}