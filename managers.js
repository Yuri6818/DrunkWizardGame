// Managers: Settings, Leaderboard, Daily Challenge

// Settings Manager
class SettingsManager {
    constructor() {
        this.storageKey = 'dw_settings';
        this.defaults = {
            soundEnabled: true,
            soundVolume: 0.7,
            playerName: 'Player',
            difficulty: 'normal',
            reducedMotion: false,
            screenShakeEnabled: true,
            particlesEnabled: true,
            selectedTitle: 'Apprentice'
        };
        this.settings = { ...this.defaults };
        this.load();
    }

    load() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            if (saved) {
                const parsed = JSON.parse(saved);
                this.settings = { ...this.defaults, ...parsed };
            }
        } catch (e) {
            console.warn('Settings load failed:', e);
        }
    }

    save() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.settings));
        } catch (e) {
            console.warn('Settings save failed:', e);
        }
    }

    get(key) { return this.settings[key]; }
    set(key, value) { this.settings[key] = value; this.save(); }
    getAll() { return { ...this.settings }; }
    resetToDefaults() { this.settings = { ...this.defaults }; this.save(); }
}

// Leaderboard Manager
class LeaderboardManager {
    constructor() {
        this.storageKey = 'dw_leaderboards';
        this.modes = ['classic', 'survival', 'speedRun', 'nightmare', 'zen', 'party'];
        this.data = this.modes.reduce((acc, m) => (acc[m] = [], acc), {});
        this.load();
    }

    load() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            if (saved) {
                const parsed = JSON.parse(saved);
                this.modes.forEach(m => {
                    this.data[m] = Array.isArray(parsed[m]) ? parsed[m] : [];
                });
            }
        } catch (e) {
            console.warn('Leaderboard load failed:', e);
        }
    }

    save() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.data));
        } catch (e) {
            console.warn('Leaderboard save failed:', e);
        }
    }

    getLeaderboard(mode) {
        const list = [...(this.data[mode] || [])];
        list.sort((a, b) => b.score - a.score);
        return list;
    }

    isHighScore(mode, score) {
        const list = this.getLeaderboard(mode);
        if (list.length < 10) return true;
        const min = list[list.length - 1]?.score ?? -Infinity;
        return score > min;
    }

    addScore(mode, score, name, gameData = {}) {
        const entry = {
            name: name || 'Player',
            score: Number(score) || 0,
            accuracy: Math.round(gameData.accuracy || 0),
            date: Date.now()
        };
        if (!this.data[mode]) this.data[mode] = [];
        this.data[mode].push(entry);
        // Keep only top 50 to limit storage
        this.data[mode] = this.getLeaderboard(mode).slice(0, 50);
        this.save();
        // Return 1-based rank
        return this.getLeaderboard(mode).findIndex(e => e === entry) + 1;
    }

    getPlayerBest(mode, playerName) {
        const list = this.getLeaderboard(mode).filter(e => e.name === playerName);
        if (list.length === 0) return null;
        return list.reduce((best, e) => (e.score > best.score ? e : best), list[0]);
    }
}

// Daily Challenge Manager
class DailyChallengeManager {
    constructor() {
        this.storageKey = 'dw_daily_challenge';
        this.state = { date: null, completed: false, seed: 0 };
        this.load();
    }

    load() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            if (saved) this.state = { ...this.state, ...JSON.parse(saved) };
        } catch (e) {
            console.warn('Daily challenge load failed:', e);
        }
    }

    save() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.state));
        } catch (e) {
            console.warn('Daily challenge save failed:', e);
        }
    }

    getTodayKey() {
        const d = new Date();
        return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
    }

    ensureToday() {
        const today = this.getTodayKey();
        if (this.state.date !== today) {
            this.state.date = today;
            this.state.completed = false;
            this.state.seed = Math.floor(Math.random() * 1000000);
            this.save();
        }
    }

    rng(n) { // simple deterministic-ish rng from seed
        const x = Math.sin((this.state.seed + n) || Date.now()) * 10000;
        return x - Math.floor(x);
    }

    getCurrentChallenge() {
        this.ensureToday();
        const types = [
            { name: 'Perfect Cast', desc: 'Cast a spell with 100% accuracy', reward: '+50 pts' },
            { name: 'Speed Caster', desc: 'Cast a spell in under 3 seconds', reward: '+50 pts' },
            { name: 'Combo Wizard', desc: 'Complete a combo spell', reward: '+75 pts' },
            { name: 'Endurer', desc: 'Win with less than 20 HP', reward: '+75 pts' }
        ];
        const idx = Math.floor(this.rng(1) * types.length);
        const pick = types[idx];
        return {
            name: pick.name,
            description: pick.desc,
            reward: { value: pick.reward },
            completed: this.state.completed
        };
    }

    markCompleted() {
        this.ensureToday();
        this.state.completed = true;
        this.save();
    }
}

// Expose globally for browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SettingsManager, LeaderboardManager, DailyChallengeManager };
} else {
    window.SettingsManager = SettingsManager;
    window.LeaderboardManager = LeaderboardManager;
    window.DailyChallengeManager = DailyChallengeManager;
}