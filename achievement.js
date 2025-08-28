// Achievement System for Player Progression

class AchievementSystem {
    constructor() {
        this.achievements = {
            firstWin: {
                id: 'firstWin',
                name: 'First Victory',
                description: 'Win your first duel',
                icon: '🏆',
                unlocked: false,
                hidden: false
            },
            perfectSpell: {
                id: 'perfectSpell',
                name: 'Spell Master',
                description: 'Cast a spell with 100% accuracy',
                icon: '✨',
                unlocked: false,
                hidden: false
            },
            speedCaster: {
                id: 'speedCaster',
                name: 'Lightning Fingers',
                description: 'Cast a spell in under 3 seconds',
                icon: '⚡',
                unlocked: false,
                hidden: false
            },
            comboMaster: {
                id: 'comboMaster',
                name: 'Combo Wizard',
                description: 'Successfully cast a combo spell',
                icon: '🔥',
                unlocked: false,
                hidden: false
            },
            drunkMaster: {
                id: 'drunkMaster',
                name: 'Functional Alcoholic',
                description: 'Win while at maximum drunk level',
                icon: '🍺',
                unlocked: false,
                hidden: false
            },
            survivalist: {
                id: 'survivalist',
                name: 'Last Stand',
                description: 'Win with less than 20 health remaining',
                icon: '💖',
                unlocked: false,
                hidden: false
            },
            berserker: {
                id: 'berserker',
                name: 'Berserker Wizard',
                description: 'Deal over 50 damage in a single spell',
                icon: '💥',
                unlocked: false,
                hidden: false
            },
            easterEggHunter: {
                id: 'easterEggHunter',
                name: 'Secret Seeker',
                description: 'Find all easter eggs',
                icon: '🥚',
                unlocked: false,
                hidden: false
            },
            perfectGame: {
                id: 'perfectGame',
                name: 'Flawless Victory',
                description: 'Win without taking any damage',
                icon: '👑',
                unlocked: false,
                hidden: false
            },
            marathoner: {
                id: 'marathoner',
                name: 'Endurance Caster',
                description: 'Play 10 games in a row',
                icon: '🏃‍♂️',
                unlocked: false,
                hidden: false
            }
        };
        
        this.stats = {
            gamesPlayed: 0,
            gamesWon: 0,
            totalSpellsCast: 0,
            perfectSpells: 0,
            fastestSpell: Infinity,
            highestDamage: 0,
            easterEggsFound: new Set(),
            consecutiveGames: 0
        };
        
        this.loadProgress();
    }
    
    // Save progress to localStorage
    saveProgress() {
        try {
            const saveData = {
                achievements: this.achievements,
                stats: {
                    ...this.stats,
                    easterEggsFound: Array.from(this.stats.easterEggsFound)
                }
            };
            localStorage.setItem('drunkWizardProgress', JSON.stringify(saveData));
        } catch (e) {
            console.warn('Could not save progress:', e);
        }
    }
    
    // Load progress from localStorage
    loadProgress() {
        try {
            const saved = localStorage.getItem('drunkWizardProgress');
            if (saved) {
                const data = JSON.parse(saved);
                
                // Merge achievements (in case new ones were added)
                if (data.achievements) {
                    Object.keys(data.achievements).forEach(key => {
                        if (this.achievements[key]) {
                            this.achievements[key].unlocked = data.achievements[key].unlocked;
                        }
                    });
                }
                
                // Merge stats
                if (data.stats) {
                    this.stats = {
                        ...this.stats,
                        ...data.stats,
                        easterEggsFound: new Set(data.stats.easterEggsFound || [])
                    };
                }
            }
        } catch (e) {
            console.warn('Could not load progress:', e);
        }
    }
    
    // Check and unlock achievements
    checkAchievements(gameData) {
        const newUnlocks = [];
        
        // First Win
        if (!this.achievements.firstWin.unlocked && gameData.won) {
            this.achievements.firstWin.unlocked = true;
            newUnlocks.push(this.achievements.firstWin);
        }
        
        // Perfect Spell
        if (!this.achievements.perfectSpell.unlocked && gameData.perfectAccuracy) {
            this.achievements.perfectSpell.unlocked = true;
            newUnlocks.push(this.achievements.perfectSpell);
        }
        
        // Speed Caster
        if (!this.achievements.speedCaster.unlocked && gameData.spellTime < 3000) {
            this.achievements.speedCaster.unlocked = true;
            newUnlocks.push(this.achievements.speedCaster);
        }
        
        // Combo Master
        if (!this.achievements.comboMaster.unlocked && gameData.comboSpellCast) {
            this.achievements.comboMaster.unlocked = true;
            newUnlocks.push(this.achievements.comboMaster);
        }
        
        // Drunk Master
        if (!this.achievements.drunkMaster.unlocked && gameData.won && gameData.drunkLevel >= 5) {
            this.achievements.drunkMaster.unlocked = true;
            newUnlocks.push(this.achievements.drunkMaster);
        }
        
        // Survivalist
        if (!this.achievements.survivalist.unlocked && gameData.won && gameData.finalHealth < 20) {
            this.achievements.survivalist.unlocked = true;
            newUnlocks.push(this.achievements.survivalist);
        }
        
        // Berserker
        if (!this.achievements.berserker.unlocked && gameData.maxDamage > 50) {
            this.achievements.berserker.unlocked = true;
            newUnlocks.push(this.achievements.berserker);
        }
        
        // Perfect Game
        if (!this.achievements.perfectGame.unlocked && gameData.won && gameData.finalHealth >= 100) {
            this.achievements.perfectGame.unlocked = true;
            newUnlocks.push(this.achievements.perfectGame);
        }
        
        // Easter Egg Hunter
        if (!this.achievements.easterEggHunter.unlocked && this.stats.easterEggsFound.size >= 3) {
            this.achievements.easterEggHunter.unlocked = true;
            newUnlocks.push(this.achievements.easterEggHunter);
        }
        
        // Marathoner
        if (!this.achievements.marathoner.unlocked && this.stats.consecutiveGames >= 10) {
            this.achievements.marathoner.unlocked = true;
            newUnlocks.push(this.achievements.marathoner);
        }
        
        this.saveProgress();
        return newUnlocks;
    }
    
    // Update stats
    updateStats(gameData) {
        this.stats.gamesPlayed++;
        if (gameData.won) this.stats.gamesWon++;
        this.stats.totalSpellsCast += gameData.spellsCast || 0;
        if (gameData.perfectAccuracy) this.stats.perfectSpells++;
        if (gameData.spellTime < this.stats.fastestSpell) {
            this.stats.fastestSpell = gameData.spellTime;
        }
        if (gameData.maxDamage > this.stats.highestDamage) {
            this.stats.highestDamage = gameData.maxDamage;
        }
        if (gameData.easterEgg) {
            this.stats.easterEggsFound.add(gameData.easterEgg);
        }
        
        // Handle consecutive games
        if (gameData.consecutive) {
            this.stats.consecutiveGames++;
        } else {
            this.stats.consecutiveGames = 1;
        }
        
        this.saveProgress();
    }
    
    // Get unlocked achievements
    getUnlockedAchievements() {
        return Object.values(this.achievements).filter(a => a.unlocked);
    }
    
    // Get completion percentage
    getCompletionPercentage() {
        const total = Object.keys(this.achievements).length;
        const unlocked = this.getUnlockedAchievements().length;
        return Math.round((unlocked / total) * 100);
    }
    
    // Get player level based on achievements
    getPlayerLevel() {
        const unlockedCount = this.getUnlockedAchievements().length;
        return Math.floor(unlockedCount / 2) + 1;
    }
    
    // Get stats summary
    getStatsSummary() {
        const winRate = this.stats.gamesPlayed > 0 ? 
            Math.round((this.stats.gamesWon / this.stats.gamesPlayed) * 100) : 0;
        
        return {
            level: this.getPlayerLevel(),
            gamesPlayed: this.stats.gamesPlayed,
            gamesWon: this.stats.gamesWon,
            winRate: winRate,
            perfectSpells: this.stats.perfectSpells,
            fastestSpell: this.stats.fastestSpell === Infinity ? 0 : this.stats.fastestSpell,
            highestDamage: this.stats.highestDamage,
            completion: this.getCompletionPercentage()
        };
    }
}

// Achievement Notification UI
class AchievementUI {
    constructor() {
        this.createNotificationContainer();
    }
    
    createNotificationContainer() {
        const container = document.createElement('div');
        container.id = 'achievement-notifications';
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            pointer-events: none;
        `;
        document.body.appendChild(container);
    }
    
    showAchievementUnlock(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.style.cssText = `
            background: linear-gradient(45deg, #ffd700, #ffed4e);
            color: #000;
            padding: 15px 20px;
            border-radius: 10px;
            margin-bottom: 10px;
            box-shadow: 0 5px 20px rgba(255, 215, 0, 0.5);
            transform: translateX(300px);
            transition: transform 0.5s ease, opacity 0.5s ease;
            font-family: 'Courier New', monospace;
            font-weight: bold;
            max-width: 300px;
            word-wrap: break-word;
        `;
        
        notification.innerHTML = `
            <div style="font-size: 24px; text-align: center; margin-bottom: 5px;">
                ${achievement.icon}
            </div>
            <div style="font-size: 14px; text-align: center; margin-bottom: 3px;">
                ACHIEVEMENT UNLOCKED!
            </div>
            <div style="font-size: 16px; text-align: center; margin-bottom: 3px;">
                ${achievement.name}
            </div>
            <div style="font-size: 12px; text-align: center; opacity: 0.8;">
                ${achievement.description}
            </div>
        `;
        
        const container = document.getElementById('achievement-notifications');
        container.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Animate out
        setTimeout(() => {
            notification.style.transform = 'translateX(300px)';
            notification.style.opacity = '0';
            
            setTimeout(() => {
                if (notification.parentNode) {
                    container.removeChild(notification);
                }
            }, 500);
        }, 4000);
    }
    
    showMultipleAchievements(achievements) {
        achievements.forEach((achievement, index) => {
            setTimeout(() => {
                this.showAchievementUnlock(achievement);
            }, index * 500);
        });
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AchievementSystem, AchievementUI };
} else {
    window.AchievementSystem = AchievementSystem;
    window.AchievementUI = AchievementUI;
}