/* /* Reset and Base Styles
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Courier New', monospace;
    background: linear-gradient(45deg, #1a0033, #2d1b69, #1a0033);
    background-size: 400% 400%;
    animation: backgroundShift 8s ease-in-out infinite;
    overflow: hidden;
    color: #fff;
    user-select: none;
}

@keyframes backgroundShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
}

/* Game Container */
#game-container {
    width: 100vw;
    height: 100vh;
    position: relative;
    transition: transform 0.3s ease;
}

/* Canvas */
#game-canvas {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
}

/* UI Overlay */
#ui-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 2;
    pointer-events: none;
    transition: filter 0.3s ease;
}

#ui-overlay * {
    pointer-events: auto;
}

/* Header Stats */
#header-stats {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 20px;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(5px);
    border-bottom: 2px solid #6a4c93;
}

.wizard-stats {
    min-width: 200px;
}

.wizard-stats h3 {
    text-align: center;
    margin-bottom: 10px;
    color: #ffd700;
    text-shadow: 0 0 10px #ffd700;
}

.stat-bar {
    margin: 5px 0;
}

.stat-bar label {
    display: block;
    font-size: 12px;
    margin-bottom: 3px;
    color: #ccc;
}

.bar {
    width: 100%;
    height: 20px;
    background: rgba(255, 255, 255, 0.2);
    border: 1px solid #555;
    border-radius: 10px;
    overflow: hidden;
    position: relative;
}

.bar-fill {
    height: 100%;
    transition: width 0.3s ease;
    border-radius: 10px;
}

.health-bar .bar-fill {
    background: linear-gradient(90deg, #ff4444, #ff6666);
    box-shadow: 0 0 10px #ff4444;
}

.mana-bar .bar-fill {
    background: linear-gradient(90deg, #4444ff, #6666ff);
    box-shadow: 0 0 10px #4444ff;
}

.casting-bar .bar-fill {
    background: linear-gradient(90deg, #44ff44, #66ff66);
    box-shadow: 0 0 10px #44ff44;
}

.drunk-bar .bar-fill {
    background: linear-gradient(90deg, #ffaa00, #ff8800);
    box-shadow: 0 0 10px #ffaa00;
}

/* Round Info */
.round-info {
    text-align: center;
}

.round-info h2 {
    font-size: 24px;
    color: #ffd700;
    text-shadow: 0 0 15px #ffd700;
    margin-bottom: 10px;
}

#drunk-meter {
    margin-top: 15px;
}

/* Spell Casting Area */
#spell-area {
    position: absolute;
    bottom: 100px;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    max-width: 600px;
    background: rgba(0, 0, 0, 0.9);
    border: 2px solid #6a4c93;
    border-radius: 15px;
    padding: 20px;
    text-align: center;
    backdrop-filter: blur(10px);
}

#incantation-display h2 {
    color: #ffd700;
    margin-bottom: 10px;
    text-shadow: 0 0 10px #ffd700;
}

#target-spell {
    font-size: 32px;
    font-weight: bold;
    color: #ff6b6b;
    text-shadow: 0 0 20px #ff6b6b;
    margin: 15px 0;
    letter-spacing: 3px;
    animation: spellGlow 2s ease-in-out infinite alternate;
}

@keyframes spellGlow {
    0% { text-shadow: 0 0 20px #ff6b6b, 0 0 40px #ff6b6b; }
    100% { text-shadow: 0 0 30px #ff6b6b, 0 0 60px #ff6b6b; }
}

/* Input Area */
#input-area {
    margin: 20px 0;
}

#spell-input {
    width: 100%;
    padding: 15px;
    font-size: 20px;
    font-family: 'Courier New', monospace;
    background: rgba(255, 255, 255, 0.1);
    border: 2px solid #6a4c93;
    border-radius: 10px;
    color: #fff;
    text-align: center;
    outline: none;
    transition: all 0.3s ease;
}

#spell-input:focus {
    border-color: #ffd700;
    box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
}

/* Key Mapping */
#scrambled-keys {
    margin-top: 15px;
    font-size: 12px;
    opacity: 0.8;
}

#key-map {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 5px;
    margin-top: 10px;
}

.key-mapping {
    background: rgba(255, 255, 255, 0.1);
    padding: 5px 8px;
    border-radius: 5px;
    border: 1px solid #555;
    font-size: 10px;
}

/* Typing Feedback */
#typing-feedback {
    margin-top: 15px;
}

#current-attempt {
    font-size: 18px;
    font-family: 'Courier New', monospace;
    min-height: 25px;
    margin-bottom: 10px;
}

.correct-char {
    color: #44ff44;
    text-shadow: 0 0 5px #44ff44;
}

.incorrect-char {
    color: #ff4444;
    text-shadow: 0 0 5px #ff4444;
}

.current-char {
    background: rgba(255, 215, 0, 0.3);
    animation: cursorBlink 1s ease-in-out infinite;
}

@keyframes cursorBlink {
    0%, 50% { background: rgba(255, 215, 0, 0.3); }
    51%, 100% { background: transparent; }
}

#accuracy-display {
    font-size: 14px;
    color: #ccc;
}

/* Game Messages */
#game-messages {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    pointer-events: none;
}

#spell-cast-msg, #round-result {
    font-size: 24px;
    font-weight: bold;
    text-shadow: 0 0 20px currentColor;
    opacity: 0;
    transition: opacity 0.5s ease;
}

#spell-cast-msg.show, #round-result.show {
    opacity: 1;
}

/* Game Over Screen */
#game-over {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10;
}

.game-over-content {
    text-align: center;
    background: rgba(106, 76, 147, 0.2);
    padding: 40px;
    border-radius: 20px;
    border: 2px solid #6a4c93;
    backdrop-filter: blur(10px);
}

.game-over-content h1 {
    font-size: 48px;
    margin-bottom: 20px;
    text-shadow: 0 0 30px currentColor;
}

.game-over-content p {
    font-size: 18px;
    margin-bottom: 30px;
    color: #ccc;
}

/* Start Screen */
#start-screen {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10;
}

.start-content {
    text-align: center;
    background: rgba(106, 76, 147, 0.2);
    padding: 40px;
    border-radius: 20px;
    border: 2px solid #6a4c93;
    backdrop-filter: blur(10px);
    max-width: 600px;
}

.start-content h1 {
    font-size: 36px;
    margin-bottom: 20px;
    color: #ffd700;
    text-shadow: 0 0 30px #ffd700;
}

.start-content p {
    font-size: 16px;
    margin-bottom: 20px;
    color: #ccc;
}

.instructions {
    text-align: left;
    margin: 20px 0;
}

.instructions h3 {
    color: #ffd700;
    margin-bottom: 10px;
}

.instructions ul {
    color: #ccc;
    padding-left: 20px;
}

.instructions li {
    margin: 5px 0;
}

/* Buttons */
button {
    background: linear-gradient(45deg, #6a4c93, #9d4edd);
    border: none;
    padding: 15px 30px;
    font-size: 18px;
    font-family: 'Courier New', monospace;
    color: white;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
    text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
}

button:hover {
    background: linear-gradient(45deg, #9d4edd, #6a4c93);
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(157, 78, 221, 0.4);
}

button:active {
    transform: translateY(0);
}

/* Hidden class */
.hidden {
    display: none !important;
}

/* Drunk Effects */
.drunk-1 {
    filter: blur(1px) hue-rotate(10deg);
    transform: rotate(0.5deg);
}

.drunk-2 {
    filter: blur(2px) hue-rotate(20deg) saturate(1.2);
    transform: rotate(1deg);
    animation: subtleShake 0.5s ease-in-out infinite;
}

.drunk-3 {
    filter: blur(3px) hue-rotate(30deg) saturate(1.4);
    transform: rotate(1.5deg);
    animation: mediumShake 0.4s ease-in-out infinite;
}

.drunk-4 {
    filter: blur(4px) hue-rotate(45deg) saturate(1.6);
    transform: rotate(2deg);
    animation: heavyShake 0.3s ease-in-out infinite;
}

.drunk-5 {
    filter: blur(5px) hue-rotate(60deg) saturate(2) contrast(1.5);
    transform: rotate(3deg);
    animation: extremeShake 0.2s ease-in-out infinite;
}

@keyframes subtleShake {
    0%, 100% { transform: rotate(1deg) translateX(0); }
    25% { transform: rotate(0.5deg) translateX(1px); }
    75% { transform: rotate(1.5deg) translateX(-1px); }
}

@keyframes mediumShake {
    0%, 100% { transform: rotate(1.5deg) translateX(0); }
    25% { transform: rotate(1deg) translateX(2px); }
    75% { transform: rotate(2deg) translateX(-2px); }
}

@keyframes heavyShake {
    0%, 100% { transform: rotate(2deg) translateX(0); }
    25% { transform: rotate(1.5deg) translateX(3px); }
    75% { transform: rotate(2.5deg) translateX(-3px); }
}

@keyframes extremeShake {
    0%, 100% { transform: rotate(3deg) translateX(0) translateY(0); }
    25% { transform: rotate(2deg) translateX(4px) translateY(2px); }
    50% { transform: rotate(4deg) translateX(-2px) translateY(-3px); }
    75% { transform: rotate(1deg) translateX(-4px) translateY(3px); }
}

/* Responsive Design */
@media (max-width: 768px) {
    #header-stats {
        flex-direction: column;
        gap: 15px;
    }
    
    .wizard-stats {
        min-width: auto;
        width: 100%;
    }
    
    #spell-area {
        width: 95%;
        bottom: 50px;
        padding: 15px;
    }
    
    #target-spell {
        font-size: 24px;
    }
    
    #spell-input {
        font-size: 16px;
        padding: 12px;
    }
}  