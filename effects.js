// Visual Effects and Audio System

class DrunkEffects {
    constructor() {
        this.drunkLevel = 0;
        this.shakeIntensity = 0;
        this.blurAmount = 0;
        this.rotationAngle = 0;
        this.animationFrame = null;
        
        // Audio context for sound effects (simple beep synthesis)
        this.audioContext = null;
        this.initAudio();
    }
    
    initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Audio not supported');
            this.audioContext = null;
        }
    }
    
    // Increase drunk level (0-5)
    increaseDrunkLevel() {
        if (this.drunkLevel < 5) {
            this.drunkLevel++;
            this.updateDrunkEffects();
        }
    }
    
    // Apply drunk visual effects to game container
    updateDrunkEffects() {
        const gameContainer = document.getElementById('game-container');
        const uiOverlay = document.getElementById('ui-overlay');
        
        // Remove existing drunk classes
        for (let i = 1; i <= 5; i++) {
            gameContainer.classList.remove(`drunk-${i}`);
        }
        
        // Add current drunk level class
        if (this.drunkLevel > 0) {
            gameContainer.classList.add(`drunk-${this.drunkLevel}`);
        }
        
        // Update drunk meter
        const drunkMeter = document.getElementById('drunk-level');
        if (drunkMeter) {
            drunkMeter.style.width = `${(this.drunkLevel / 5) * 100}%`;
        }
    }
    
    // Screen shake effect
    screenShake(intensity = 1, duration = 500) {
        const gameContainer = document.getElementById('game-container');
        const originalTransform = gameContainer.style.transform;
        
        let startTime = Date.now();
        
        const shake = () => {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                const currentIntensity = intensity * (1 - progress);
                const x = (Math.random() - 0.5) * currentIntensity * 10;
                const y = (Math.random() - 0.5) * currentIntensity * 10;
                const rotation = (Math.random() - 0.5) * currentIntensity * 2;
                
                gameContainer.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
                
                requestAnimationFrame(shake);
            } else {
                gameContainer.style.transform = originalTransform;
            }
        };
        
        shake();
    }
    
    // Flash effect for spell casting
    flashScreen(color = '#ffffff', intensity = 0.3, duration = 200) {
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: ${color};
            opacity: ${intensity};
            z-index: 9999;
            pointer-events: none;
            transition: opacity ${duration}ms ease;
        `;
        
        document.body.appendChild(flash);
        
        setTimeout(() => {
            flash.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(flash);
            }, duration);
        }, 50);
    }
    
    // Pulse effect for UI elements
    pulseElement(elementId, color = '#ffd700', duration = 1000) {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        const originalBoxShadow = element.style.boxShadow;
        
        element.style.animation = `none`;
        element.offsetHeight; // Trigger reflow
        element.style.animation = `elementPulse ${duration}ms ease-in-out`;
        
        setTimeout(() => {
            element.style.animation = '';
            element.style.boxShadow = originalBoxShadow;
        }, duration);
    }
    
    // Floating text effect
    showFloatingText(text, x, y, color = '#ffd700', size = '24px') {
        const floatingText = document.createElement('div');
        floatingText.textContent = text;
        floatingText.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            color: ${color};
            font-size: ${size};
            font-family: 'Courier New', monospace;
            font-weight: bold;
            text-shadow: 0 0 20px ${color};
            pointer-events: none;
            z-index: 1000;
            animation: floatUp 2s ease-out forwards;
        `;
        
        document.body.appendChild(floatingText);
        
        setTimeout(() => {
            if (floatingText.parentNode) {
                document.body.removeChild(floatingText);
            }
        }, 2000);
    }
    
    // Play sound effect
    playSound(frequency = 440, duration = 200, type = 'sine', volume = 0.1) {
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration / 1000);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration / 1000);
    }
    
    // Sound effects for different actions
    playSpellCastSound() {
        this.playSound(220, 300, 'triangle', 0.15);
        setTimeout(() => this.playSound(330, 200, 'sine', 0.1), 100);
    }
    
    playSuccessSound() {
        this.playSound(523, 150, 'sine', 0.12);
        setTimeout(() => this.playSound(659, 150, 'sine', 0.12), 150);
        setTimeout(() => this.playSound(784, 200, 'sine', 0.15), 300);
    }
    
    playFailSound() {
        this.playSound(220, 200, 'sawtooth', 0.1);
        setTimeout(() => this.playSound(185, 300, 'sawtooth', 0.12), 200);
    }
    
    playBeerSound() {
        // Bubbling sound effect
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.playSound(100 + Math.random() * 50, 100, 'sine', 0.08);
            }, i * 80);
        }
    }
    
    playDamageSound() {
        this.playSound(150, 400, 'sawtooth', 0.2);
    }
    
    playVictorySound() {
        const notes = [523, 659, 784, 1047];
        notes.forEach((note, index) => {
            setTimeout(() => {
                this.playSound(note, 300, 'triangle', 0.15);
            }, index * 200);
        });
    }
}

// Canvas Effects for magical visuals
class CanvasEffects {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.particles = [];
        this.backgroundParticles = [];
        this.animationId = null;
        
        this.initBackground();
        this.startAnimation();
    }
    
    initBackground() {
        // Create ambient magical particles
        for (let i = 0; i < 30; i++) {
            this.backgroundParticles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: 2 + Math.random() * 3,
                opacity: 0.3 + Math.random() * 0.4,
                hue: Math.random() * 360,
                life: 1
            });
        }
    }
    
    addSpellEffect(x, y, type = 'cast') {
        const colors = {
            cast: { hue: 45, count: 20 },
            hit: { hue: 0, count: 30 },
            success: { hue: 120, count: 25 },
            beer: { hue: 30, count: 15 }
        };
        
        const effect = colors[type] || colors.cast;
        
        for (let i = 0; i < effect.count; i++) {
            this.particles.push({
                x: x + (Math.random() - 0.5) * 30,
                y: y + (Math.random() - 0.5) * 30,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8 - 2,
                size: 3 + Math.random() * 5,
                hue: effect.hue + (Math.random() - 0.5) * 60,
                saturation: 70 + Math.random() * 30,
                lightness: 50 + Math.random() * 40,
                life: 1,
                decay: 0.015 + Math.random() * 0.01,
                gravity: 0.1
            });
        }
    }
    
    updateParticles() {
        // Update spell particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.vx *= 0.98;
            p.life -= p.decay;
            
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
        
        // Update background particles
        this.backgroundParticles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            
            // Wrap around screen
            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            if (p.y > this.canvas.height) p.y = 0;
            
            // Gentle floating motion
            p.hue += 0.5;
            if (p.hue > 360) p.hue = 0;
        });
    }
    
    render() {
        // Clear canvas with slight trail effect
        this.ctx.fillStyle = 'rgba(26, 0, 51, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Render background particles
        this.backgroundParticles.forEach(p => {
            this.ctx.save();
            this.ctx.globalAlpha = p.opacity;
            this.ctx.fillStyle = `hsl(${p.hue}, 70%, 60%)`;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
        
        // Render spell particles
        this.particles.forEach(p => {
            this.ctx.save();
            this.ctx.globalAlpha = p.life;
            this.ctx.fillStyle = `hsl(${p.hue}, ${p.saturation}%, ${p.lightness}%)`;
            this.ctx.shadowBlur = 20;
            this.ctx.shadowColor = `hsl(${p.hue}, ${p.saturation}%, ${p.lightness}%)`;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
    }
    
    startAnimation() {
        const animate = () => {
            this.updateParticles();
            this.render();
            this.animationId = requestAnimationFrame(animate);
        };
        animate();
    }
    
    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(1.2);
        }
    }
    
    @keyframes elementPulse {
        0%, 100% {
            box-shadow: 0 0 5px rgba(255, 215, 0, 0.3);
        }
        50% {
            box-shadow: 0 0 30px rgba(255, 215, 0, 0.8);
        }
    }
`;
document.head.appendChild(style);

// Export classes
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DrunkEffects, CanvasEffects };
} else {
    window.DrunkEffects = DrunkEffects;
    window.CanvasEffects = CanvasEffects;
}