// Spell System - Manages spells, incantations, and key scrambling

class SpellSystem {
    constructor() {
        // Organized by difficulty - easier words for early rounds
        this.easyWords = [
            'fire', 'water', 'earth', 'wind', 'light', 'dark', 'magic', 'power',
            'spell', 'wand', 'staff', 'crystal', 'potion', 'brew', 'charm', 'ward'
        ];
        
        this.mediumWords = [
            'lightning', 'thunder', 'blizzard', 'tornado', 'earthquake', 'tsunami',
            'meteor', 'comet', 'phoenix', 'dragon', 'unicorn', 'griffin', 'basilisk',
            'teleport', 'transform', 'enchant', 'banish', 'summon', 'conjure'
        ];
        
        this.hardWords = [
            'abracadabra', 'alakazam', 'hocuspocus', 'prestidigitation', 'thaumaturgy',
            'necromancy', 'divination', 'transmutation', 'evocation', 'illusion',
            'enchantment', 'conjuration', 'abjuration', 'crystallization', 'metamorphosis'
        ];
        
        this.spellWords = [...this.easyWords, ...this.mediumWords, ...this.hardWords];
        
        this.comboSpells = [
            { name: 'Fire Tornado', words: ['ignis', 'vortex'], damage: 25, manaCost: 35 },
            { name: 'Ice Prison', words: ['glacies', 'carcer'], damage: 20, manaCost: 30 },
            { name: 'Lightning Storm', words: ['fulmen', 'tempest'], damage: 30, manaCost: 40 },
            { name: 'Teleport Strike', words: ['tele', 'ictus'], damage: 35, manaCost: 45 },
            { name: 'Chaos Bolt', words: ['chaos', 'bolt'], damage: 40, manaCost: 50 }
        ];
        
        this.currentSpell = '';
        this.keyMapping = {};
        this.alphabet = 'abcdefghijklmnopqrstuvwxyz';
        this.generateKeyMapping();
    }
    
    // Generate spell based on round difficulty
    generateSpell(round = 1) {
        let wordPool;
        if (round <= 2) {
            wordPool = this.easyWords;
        } else if (round <= 4) {
            wordPool = this.mediumWords;
        } else {
            wordPool = this.hardWords;
        }
        
        this.currentSpell = wordPool[Math.floor(Math.random() * wordPool.length)];
        return this.currentSpell;
    }
    
    // Generate combo spell for higher rounds
    generateComboSpell() {
        const combo = this.comboSpells[Math.floor(Math.random() * this.comboSpells.length)];
        this.currentSpell = combo.words.join('');
        return {
            spell: this.currentSpell,
            name: combo.name,
            damage: combo.damage,
            manaCost: combo.manaCost
        };
    }
    
    // Generate random key mapping for drunk effect
    generateKeyMapping() {
        const shuffledAlphabet = this.alphabet.split('').sort(() => Math.random() - 0.5);
        this.keyMapping = {};
        
        for (let i = 0; i < this.alphabet.length; i++) {
            this.keyMapping[this.alphabet[i]] = shuffledAlphabet[i];
        }
        
        return this.keyMapping;
    }
    
    // Convert actual key press to scrambled output
    translateKey(key) {
        const lowerKey = key.toLowerCase();
        if (this.keyMapping[lowerKey]) {
            return this.keyMapping[lowerKey];
        }
        return key; // Return unchanged if not in mapping (numbers, symbols, etc.)
    }
    
    // Get reverse mapping for display (what key to press for desired letter)
    getReverseMapping() {
        const reverse = {};
        for (const [actual, scrambled] of Object.entries(this.keyMapping)) {
            reverse[scrambled] = actual;
        }
        return reverse;
    }
    
    // Check if typed sequence matches current spell
    checkSpell(typedText) {
        const normalizedTyped = typedText.toLowerCase().trim();
        const normalizedSpell = this.currentSpell.toLowerCase();
        
        return {
            isCorrect: normalizedTyped === normalizedSpell,
            accuracy: this.calculateAccuracy(normalizedTyped, normalizedSpell),
            progress: normalizedTyped.length / normalizedSpell.length
        };
    }
    
    // Calculate typing accuracy
    calculateAccuracy(typed, target) {
        if (typed.length === 0) return 0;
        
        let correct = 0;
        const minLength = Math.min(typed.length, target.length);
        
        for (let i = 0; i < minLength; i++) {
            if (typed[i] === target[i]) {
                correct++;
            }
        }
        
        return (correct / target.length) * 100;
    }
    
    // Generate visual feedback for typing
    generateTypingFeedback(typed, target) {
        const feedback = [];
        const maxLength = Math.max(typed.length, target.length);
        
        for (let i = 0; i < maxLength; i++) {
            const typedChar = typed[i] || '';
            const targetChar = target[i] || '';
            
            let className = '';
            if (i < typed.length && i < target.length) {
                className = typedChar === targetChar ? 'correct-char' : 'incorrect-char';
            } else if (i === typed.length && i < target.length) {
                className = 'current-char';
            }
            
            feedback.push({
                char: targetChar || typedChar,
                className: className,
                isTarget: i < target.length
            });
        }
        
        return feedback;
    }
    
    // Check for easter egg
    checkEasterEgg(typedText) {
        const lower = typedText.toLowerCase();
        if (lower.includes('beer')) {
            return 'beer';
        }
        if (lower.includes('magic')) {
            return 'magic';
        }
        if (lower.includes('wizard')) {
            return 'wizard';
        }
        return null;
    }
    
    // Get spell power based on accuracy and speed
    getSpellPower(accuracy, timeBonus) {
        let basePower = 20;
        let accuracyBonus = (accuracy / 100) * 10;
        let speedBonus = timeBonus * 5;
        
        return Math.round(basePower + accuracyBonus + speedBonus);
    }
    
    // Get mana cost for spell
    getManaCost(spellPower) {
        return Math.max(10, Math.round(spellPower * 0.8));
    }
}

// Spell Effects for visual feedback
class SpellEffects {
    static createSpellParticles(canvas, ctx, x, y, color) {
        const particles = [];
        const particleCount = 15;
        
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: x + (Math.random() - 0.5) * 50,
                y: y + (Math.random() - 0.5) * 50,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                life: 1.0,
                decay: 0.02 + Math.random() * 0.02,
                size: 3 + Math.random() * 4,
                color: color
            });
        }
        
        return particles;
    }
    
    static updateParticles(particles, ctx) {
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.98;
            p.vy *= 0.98;
            p.life -= p.decay;
            
            if (p.life <= 0) {
                particles.splice(i, 1);
                continue;
            }
            
            ctx.save();
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
    
    static createSpellBurst(canvas, ctx, x, y, spellType = 'normal') {
        const colors = {
            normal: '#ff6b6b',
            combo: '#ffd700',
            critical: '#ff3333',
            beer: '#ffaa00'
        };
        
        return this.createSpellParticles(canvas, ctx, x, y, colors[spellType] || colors.normal);
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SpellSystem, SpellEffects };
} else {
    window.SpellSystem = SpellSystem;
    window.SpellEffects = SpellEffects;
}