// UI Management for Enhanced Features

class UIManager {
    constructor(game) {
        this.game = game;
        this.currentLeaderboardMode = 'classic';
    }
    
    // Update player info display
    updatePlayerInfo() {
        const stats = this.game.achievementSystem.getStatsSummary();
        const completionPercent = this.game.achievementSystem.getCompletionPercentage();
        const currentChallenge = this.game.dailyChallengeManager.getCurrentChallenge();
        const playerName = this.game.settingsManager.get('playerName');
        const selectedTitle = this.game.settingsManager.get('selectedTitle');
        
        // Update player level and title
        this.game.elements.playerLevel.textContent = `Level ${stats.level}`;
        this.game.elements.playerTitle.textContent = selectedTitle || 'Apprentice Wizard';
        
        // Update completion bar
        this.game.elements.completionProgress.style.width = `${completionPercent}%`;
        this.game.elements.completionText.textContent = `${completionPercent}% Complete`;
        
        // Update quick stats
        this.game.elements.gamesWon.textContent = stats.gamesWon;
        this.game.elements.winRate.textContent = `${stats.winRate}%`;
        
        // Get best score from leaderboards
        const bestScore = this.getBestScore(playerName);
        this.game.elements.bestScore.textContent = bestScore;
        
        // Update daily challenge
        if (currentChallenge && !currentChallenge.completed) {
            this.game.elements.challengeName.textContent = currentChallenge.name;
            this.game.elements.challengeDesc.textContent = currentChallenge.description;
            this.game.elements.challengeReward.textContent = `Reward: ${currentChallenge.reward.value}`;
        } else if (currentChallenge && currentChallenge.completed) {
            this.game.elements.challengeName.textContent = '✅ Challenge Complete!';
            this.game.elements.challengeDesc.textContent = 'Come back tomorrow for a new challenge';
            this.game.elements.challengeReward.textContent = `Earned: ${currentChallenge.reward.value}`;
        }
    }
    
    // Create game mode selection UI
    createModeSelection() {
        const modes = this.game.gameModeManager.getAllModes();
        const modeButtonsContainer = this.game.elements.modeButtons;
        modeButtonsContainer.innerHTML = '';
        
        modes.forEach(mode => {
            const modeButton = document.createElement('div');
            modeButton.className = `mode-btn ${mode.unlocked ? '' : 'locked'}`;
            modeButton.dataset.modeId = mode.id;
            
            if (mode.id === this.game.gameModeManager.currentMode) {
                modeButton.classList.add('selected');
            }
            
            modeButton.innerHTML = `
                <h4>${mode.name}</h4>
                <p>${mode.description}</p>
            `;
            
            if (mode.unlocked) {
                modeButton.addEventListener('click', () => {
                    this.selectGameMode(mode.id);
                });
            }
            
            modeButtonsContainer.appendChild(modeButton);
        });
    }
    
    // Select game mode
    selectGameMode(modeId) {
        if (this.game.gameModeManager.setMode(modeId)) {
            // Update UI
            document.querySelectorAll('.mode-btn').forEach(btn => {
                btn.classList.remove('selected');
            });
            
            document.querySelector(`[data-mode-id="${modeId}"]`).classList.add('selected');
        }
    }
    
    // Show achievements screen
    showAchievements() {
        this.updateAchievementsDisplay();
        this.showModal('achievementsScreen');
    }
    
    // Update achievements display
    updateAchievementsDisplay() {
        const achievements = Object.values(this.game.achievementSystem.achievements);
        const container = this.game.elements.achievementsList;
        container.innerHTML = '';
        
        achievements.forEach(achievement => {
            const achievementElement = document.createElement('div');
            achievementElement.className = `achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}`;
            
            achievementElement.innerHTML = `
                <span class="achievement-icon">${achievement.icon}</span>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-desc">${achievement.description}</div>
            `;
            
            container.appendChild(achievementElement);
        });
    }
    
    // Show leaderboard screen
    showLeaderboard() {
        this.updateLeaderboardDisplay();
        this.showModal('leaderboardScreen');
        this.bindLeaderboardTabs();
    }
    
    // Update leaderboard display
    updateLeaderboardDisplay() {
        const leaderboard = this.game.leaderboardManager.getLeaderboard(this.currentLeaderboardMode);
        const container = this.game.elements.leaderboardContent;
        
        if (leaderboard.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #ccc; margin: 20px;">No scores yet. Be the first!</p>';
            return;
        }
        
        let tableHTML = `
            <table class="leaderboard-table">
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Player</th>
                        <th>Score</th>
                        <th>Accuracy</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        leaderboard.forEach((entry, index) => {
            const rank = index + 1;
            const rankClass = rank <= 3 ? `rank-${rank}` : '';
            const date = new Date(entry.date).toLocaleDateString();
            
            tableHTML += `
                <tr class="${rankClass}">
                    <td>#${rank}</td>
                    <td>${entry.name}</td>
                    <td>${entry.score}</td>
                    <td>${entry.accuracy}%</td>
                    <td>${date}</td>
                </tr>
            `;
        });
        
        tableHTML += '</tbody></table>';
        container.innerHTML = tableHTML;
    }
    
    // Bind leaderboard tab events
    bindLeaderboardTabs() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Update active tab
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                // Update leaderboard
                this.currentLeaderboardMode = e.target.dataset.mode;
                this.updateLeaderboardDisplay();
            });
        });
    }
    
    // Show settings screen
    showSettings() {
        this.updateSettingsDisplay();
        this.showModal('settingsScreen');
    }
    
    // Update settings display
    updateSettingsDisplay() {
        const settings = this.game.settingsManager.getAll();
        
        document.getElementById('sound-enabled').checked = settings.soundEnabled;
        document.getElementById('sound-volume').value = settings.soundVolume;
        document.getElementById('player-name').value = settings.playerName;
        document.getElementById('difficulty-select').value = settings.difficulty;
        document.getElementById('reduced-motion').checked = settings.reducedMotion;
        document.getElementById('screen-shake').checked = settings.screenShakeEnabled;
        document.getElementById('particles-enabled').checked = settings.particlesEnabled;
    }
    
    // Bind settings events
    bindSettingsEvents() {
        // Save settings button
        document.getElementById('save-settings').addEventListener('click', () => {
            this.saveSettings();
        });
        
        // Reset settings button
        document.getElementById('reset-settings').addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all settings to default?')) {
                this.game.settingsManager.resetToDefaults();
                this.updateSettingsDisplay();
            }
        });
        
        // Real-time settings updates
        document.getElementById('sound-enabled').addEventListener('change', (e) => {
            this.game.settingsManager.set('soundEnabled', e.target.checked);
        });
        
        document.getElementById('sound-volume').addEventListener('input', (e) => {
            this.game.settingsManager.set('soundVolume', parseFloat(e.target.value));
        });
        
        document.getElementById('reduced-motion').addEventListener('change', (e) => {
            this.game.settingsManager.set('reducedMotion', e.target.checked);
        });
        
        document.getElementById('screen-shake').addEventListener('change', (e) => {
            this.game.settingsManager.set('screenShakeEnabled', e.target.checked);
        });
        
        document.getElementById('particles-enabled').addEventListener('change', (e) => {
            this.game.settingsManager.set('particlesEnabled', e.target.checked);
        });
    }
    
    // Save all settings
    saveSettings() {
        const playerName = document.getElementById('player-name').value.trim();
        const difficulty = document.getElementById('difficulty-select').value;
        
        if (playerName) {
            this.game.settingsManager.set('playerName', playerName);
        }
        
        this.game.settingsManager.set('difficulty', difficulty);
        
        this.hideModal('settingsScreen');
        this.updatePlayerInfo(); // Refresh player info display
    }
    
    // Show modal
    showModal(modalId) {
        this.game.elements[modalId].classList.remove('hidden');
    }
    
    // Hide modal
    hideModal(modalId) {
        this.game.elements[modalId].classList.add('hidden');
    }
    
    // Get best score for player
    getBestScore(playerName) {
        let bestScore = 0;
        
        ['classic', 'survival', 'speedRun', 'nightmare'].forEach(mode => {
            const playerBest = this.game.leaderboardManager.getPlayerBest(mode, playerName);
            if (playerBest && playerBest.score > bestScore) {
                bestScore = playerBest.score;
            }
        });
        
        return bestScore;
    }
    
    // Show new achievement notifications
    showAchievementNotifications(achievements) {
        if (achievements && achievements.length > 0) {
            this.game.achievementUI.showMultipleAchievements(achievements);
        }
    }
    
    // Show challenge completion notification
    showChallengeCompletion(challenge) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(45deg, #ffd700, #ffed4e);
            color: #000;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(255, 215, 0, 0.5);
            z-index: 10001;
            text-align: center;
            font-family: 'Courier New', monospace;
            font-weight: bold;
            max-width: 400px;
        `;
        
        notification.innerHTML = `
            <div style="font-size: 48px; margin-bottom: 10px;">🎯</div>
            <div style="font-size: 18px; margin-bottom: 10px;">DAILY CHALLENGE COMPLETE!</div>
            <div style="font-size: 16px; margin-bottom: 5px;">${challenge.name}</div>
            <div style="font-size: 14px; margin-bottom: 10px; opacity: 0.8;">${challenge.description}</div>
            <div style="font-size: 16px; color: #ff8800;">Reward: ${challenge.reward.value}</div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translate(-50%, -50%) scale(0.8)';
            notification.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 500);
        }, 4000);
    }
    
    // Check for high score and show notification
    checkHighScore(gameMode, score, playerName) {
        const isHighScore = this.game.leaderboardManager.isHighScore(gameMode, score);
        
        if (isHighScore) {
            const rank = this.game.leaderboardManager.addScore(gameMode, score, playerName, this.getGameData());
            
            if (rank <= 3) {
                this.showHighScoreNotification(rank, score);
            }
        }
    }
    
    // Show high score notification
    showHighScoreNotification(rank, score) {
        const medals = ['🥇', '🥈', '🥉'];
        const colors = ['#ffd700', '#c0c0c0', '#cd7f32'];
        
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(45deg, ${colors[rank - 1]}, #fff);
            color: #000;
            padding: 20px 30px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            z-index: 10001;
            text-align: center;
            font-family: 'Courier New', monospace;
            font-weight: bold;
            animation: slideInFromTop 0.5s ease;
        `;
        
        notification.innerHTML = `
            <div style="font-size: 32px;">${medals[rank - 1]}</div>
            <div style="font-size: 16px;">NEW HIGH SCORE!</div>
            <div style="font-size: 14px;">Rank #${rank} - ${score} points</div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(-100px)';
            notification.style.opacity = '0';
            notification.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 500);
        }, 3000);
    }
    
    // Get current game data for achievements/challenges
    getGameData() {
        return {
            won: this.game.gameState === 'gameOver' && this.game.playerHealth > 0,
            rounds: this.game.currentRound,
            averageAccuracy: this.game.spellsCastCount > 0 ? this.game.totalAccuracy / this.game.spellsCastCount : 0,
            averageSpellTime: this.game.spellsCastCount > 0 ? (Date.now() - this.game.gameStartTime) / this.game.spellsCastCount : 0,
            finalHealth: this.game.playerHealth,
            totalManaUsed: this.game.totalManaUsed,
            maxDamage: this.game.maxDamageDealt,
            maxDrunkLevel: this.game.effects.drunkLevel,
            easterEgg: this.game.easterEggTriggered,
            spellsCast: this.game.spellsCastCount,
            perfectSpells: this.game.perfectSpellsCount
        };
    }
}

// Add CSS animation for high score notification
const slideInStyle = document.createElement('style');
slideInStyle.textContent = `
    @keyframes slideInFromTop {
        0% {
            transform: translateX(-50%) translateY(-100px);
            opacity: 0;
        }
        100% {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(slideInStyle);

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UIManager;
} else {
    window.UIManager = UIManager;
}