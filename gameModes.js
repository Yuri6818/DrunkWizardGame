class GameModeManager {
    constructor() {
        // Define all modes with defaults so UI can render options
        this.modes = {
            classic: {
                id: 'classic',
                name: 'Classic',
                description: '5 rounds. Standard enemy speed. Progressive difficulty.',
                unlocked: true,
                settings: {
                    startingHealth: 100,
                    startingMana: 100,
                    rounds: 5,
                    enemySpeed: 'normal', // none|slow|normal|fast|nightmare|increasing
                    drunkProgression: 'gradual',
                    practice: false,
                    timeBonus: false,
                    partyMode: false,
                    extraEffects: true,
                    healthRegenPerRound: 0,
                    keyScrambleIntensity: 'normal'
                }
            },
            survival: {
                id: 'survival',
                name: 'Survival',
                description: 'Endless rounds. Increasing enemy speed. Small regen.',
                unlocked: true,
                settings: {
                    startingHealth: 100,
                    startingMana: 100,
                    rounds: Infinity,
                    enemySpeed: 'increasing',
                    drunkProgression: 'gradual',
                    practice: false,
                    timeBonus: false,
                    partyMode: false,
                    extraEffects: true,
                    healthRegenPerRound: 5,
                    keyScrambleIntensity: 'normal'
                }
            },
            speedRun: {
                id: 'speedRun',
                name: 'Speed Run',
                description: 'Short timer, high score multiplier, time bonus visible.',
                unlocked: false,
                settings: {
                    startingHealth: 100,
                    startingMana: 100,
                    rounds: 5,
                    enemySpeed: 'fast',
                    drunkProgression: 'fast',
                    practice: false,
                    timeBonus: true,
                    partyMode: false,
                    extraEffects: true,
                    healthRegenPerRound: 0,
                    keyScrambleIntensity: 'normal'
                }
            },
            nightmare: {
                id: 'nightmare',
                name: 'Nightmare',
                description: 'Brutal speed, heavy scramble, no mercy.',
                unlocked: false,
                settings: {
                    startingHealth: 100,
                    startingMana: 100,
                    rounds: 5,
                    enemySpeed: 'nightmare',
                    drunkProgression: 'fast',
                    practice: false,
                    timeBonus: false,
                    partyMode: false,
                    extraEffects: true,
                    healthRegenPerRound: 0,
                    keyScrambleIntensity: 'high'
                }
            },
            zen: {
                id: 'zen',
                name: 'Zen',
                description: 'No enemy pressure. Practice spells peacefully.',
                unlocked: true,
                settings: {
                    startingHealth: 100,
                    startingMana: 100,
                    rounds: Infinity,
                    enemySpeed: 'none',
                    drunkProgression: 'none',
                    practice: true,
                    timeBonus: false,
                    partyMode: false,
                    extraEffects: false,
                    healthRegenPerRound: 0,
                    keyScrambleIntensity: 'low'
                }
            },
            party: {
                id: 'party',
                name: 'Party',
                description: 'Chaotic visuals and fun effects. For laughs.',
                unlocked: false,
                settings: {
                    startingHealth: 100,
                    startingMana: 100,
                    rounds: 5,
                    enemySpeed: 'slow',
                    drunkProgression: 'wavy',
                    practice: false,
                    timeBonus: false,
                    partyMode: true,
                    extraEffects: true,
                    healthRegenPerRound: 0,
                    keyScrambleIntensity: 'normal'
                }
            }
        };

        this.currentMode = 'classic';
        this.loadUnlockProgress();
    }

    checkUnlocks(achievementSystem) {
        const stats = achievementSystem.getStatsSummary();
        let newUnlocks = [];

        if (!this.modes.speedRun.unlocked && stats.gamesWon >= 3) {
            this.modes.speedRun.unlocked = true;
            newUnlocks.push(this.modes.speedRun);
        }

        // stats.consecutiveGames is not in getStatsSummary; fallback to gamesPlayed
        const consecutiveOrPlayed = stats.consecutive ?? stats.gamesPlayed;
        if (!this.modes.nightmare.unlocked && consecutiveOrPlayed >= 10) {
            this.modes.nightmare.unlocked = true;
            newUnlocks.push(this.modes.nightmare);
        }

        // stats.easterEggsFound not in summary; fallback to perfectSpells as proxy
        const easterEggsProxy = stats.easterEggsFound?.size ?? stats.perfectSpells;
        if (!this.modes.party.unlocked && (easterEggsProxy >= 3)) {
            this.modes.party.unlocked = true;
            newUnlocks.push(this.modes.party);
        }

        if (newUnlocks.length > 0) {
            this.saveUnlockProgress();
        }

        return newUnlocks;
    }

    getAvailableModes() {
        return Object.values(this.modes).filter(mode => mode.unlocked);
    }

    getAllModes() {
        return Object.values(this.modes);
    }

    setMode(modeId) {
        if (this.modes[modeId] && this.modes[modeId].unlocked) {
            this.currentMode = modeId;
            return true;
        }
        return false;
    }

    getCurrentModeSettings() {
        return this.modes[this.currentMode];
    }

    applyModeSettings(gameInstance) {
        const settings = this.modes[this.currentMode].settings;

        gameInstance.playerMaxHealth = settings.startingHealth;
        gameInstance.playerMaxMana = settings.startingMana;
        gameInstance.playerHealth = settings.startingHealth;
        gameInstance.playerMana = settings.startingMana;

        if (Number.isFinite(settings.rounds)) {
            gameInstance.maxRounds = settings.rounds;
        }

        const speedMultipliers = {
            'none': 0,
            'slow': 1.5,
            'normal': 1.0,
            'fast': 0.7,
            'nightmare': 0.4,
            'increasing': 1.0
        };

        gameInstance.enemySpeedMultiplier = speedMultipliers[settings.enemySpeed] || 1.0;
        gameInstance.enemySpeedType = settings.enemySpeed;
        gameInstance.drunkProgressionType = settings.drunkProgression;

        gameInstance.practiceMode = settings.practice || false;
        gameInstance.timeBonus = settings.timeBonus || false;
        gameInstance.partyMode = settings.partyMode || false;
        gameInstance.extraEffects = settings.extraEffects || false;
        gameInstance.healthRegenPerRound = settings.healthRegenPerRound || 0;
        gameInstance.keyScrambleIntensity = settings.keyScrambleIntensity || 'none';
    }

    getModeUIConfig() {
        const mode = this.modes[this.currentMode];

        return {
            showTimer: mode.settings.timeBonus || false,
            showEnemyProgress: !mode.settings.practice,
            showRoundCounter: Number.isFinite(mode.settings.rounds),
            showSurvivalCounter: !Number.isFinite(mode.settings.rounds),
            partyEffects: mode.settings.partyMode || false
        };
    }

    getScoreMultiplier() {
        const multipliers = {
            'classic': 1.0,
            'survival': 1.5,
            'speedRun': 2.0,
            'nightmare': 3.0,
            'zen': 0.5,
            'party': 1.2
        };

        return multipliers[this.currentMode] || 1.0;
    }

    saveUnlockProgress() {
        try {
            const unlockData = {};
            Object.keys(this.modes).forEach(key => {
                unlockData[key] = this.modes[key].unlocked;
            });
            localStorage.setItem('drunkWizardModeUnlocks', JSON.stringify(unlockData));
        } catch (e) {
            console.warn('Could not save mode unlocks:', e);
        }
    }

    loadUnlockProgress() {
        try {
            const saved = localStorage.getItem('drunkWizardModeUnlocks');
            if (saved) {
                const unlockData = JSON.parse(saved);
                Object.keys(unlockData).forEach(key => {
                    if (this.modes[key]) {
                        this.modes[key].unlocked = unlockData[key];
                    }
                });
            }
        } catch (e) {
            console.warn('Could not load mode unlocks:', e);
        }
    }
}
