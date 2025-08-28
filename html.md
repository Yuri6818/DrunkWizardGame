<!-- <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🧙‍♂️ Drunk Wizard Duel 🍺</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="game-container">
        <!-- Main Game Arena -->
        <canvas id="game-canvas"></canvas>
        
        <!-- UI Overlay -->
        <div id="ui-overlay">
            <!-- Header Stats -->
            <div id="header-stats">
                <div class="wizard-stats" id="player-stats">
                    <h3>🧙‍♂️ You</h3>
                    <div class="stat-bar">
                        <label>Health:</label>
                        <div class="bar health-bar">
                            <div class="bar-fill" id="player-health"></div>
                        </div>
                    </div>
                    <div class="stat-bar">
                        <label>Mana:</label>
                        <div class="bar mana-bar">
                            <div class="bar-fill" id="player-mana"></div>
                        </div>
                    </div>
                </div>
                
                <div class="round-info">
                    <h2 id="round-counter">Round 1/5</h2>
                    <div id="drunk-meter">
                        <label>Drunk Meter:</label>
                        <div class="bar drunk-bar">
                            <div class="bar-fill" id="drunk-level"></div>
                        </div>
                    </div>
                </div>
                
                <div class="wizard-stats" id="enemy-stats">
                    <h3>🧙‍♂️ Enemy</h3>
                    <div class="stat-bar">
                        <label>Health:</label>
                        <div class="bar health-bar">
                            <div class="bar-fill" id="enemy-health"></div>
                        </div>
                    </div>
                    <div class="stat-bar">
                        <label>Casting:</label>
                        <div class="bar casting-bar">
                            <div class="bar-fill" id="enemy-progress"></div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Spell Casting Area -->
            <div id="spell-area">
                <div id="incantation-display">
                    <h2>Cast This Spell:</h2>
                    <div id="target-spell">florblax</div>
                </div>
                
                <div id="input-area">
                    <input type="text" id="spell-input" placeholder="Type the incantation..." autocomplete="off" spellcheck="false">
                    <div id="scrambled-keys">
                        <p>Key Mapping:</p>
                        <div id="key-map"></div>
                    </div>
                </div>
                
                <div id="typing-feedback">
                    <div id="current-attempt"></div>
                    <div id="accuracy-display"></div>
                </div>
            </div>
            
            <!-- Game Messages -->
            <div id="game-messages">
                <div id="spell-cast-msg"></div>
                <div id="round-result"></div>
            </div>
        </div>
        
        <!-- Game Over Screen -->
        <div id="game-over" class="hidden">
            <div class="game-over-content">
                <h1 id="final-result">Victory!</h1>
                <p id="final-message">You've proven your magical prowess!</p>
                <button id="restart-btn">🍺 Drink Again?</button>
            </div>
        </div>
        
        <!-- Start Screen -->
        <div id="start-screen">
            <div class="start-content">
                <h1>🧙‍♂️ Drunk Wizard Duel 🍺</h1>
                <p>Cast spells while intoxicated! Your keyboard is scrambled and your vision is blurred.</p>
                
                <!-- Player Info Section -->
                <div class="player-info">
                    <div class="player-stats">
                        <span id="player-level">Level 1</span> | 
                        <span id="player-title">Apprentice</span>
                    </div>
                    <div class="completion-bar">
                        <div class="completion-fill" id="completion-progress"></div>
                        <span id="completion-text">0% Complete</span>
                    </div>
                </div>
                
                <!-- Game Mode Selection -->
                <div class="mode-selection">
                    <h3>Choose Your Challenge:</h3>
                    <div id="mode-buttons" class="mode-grid"></div>
                </div>
                
                <!-- Daily Challenge -->
                <div class="daily-challenge" id="daily-challenge">
                    <h4>🎯 Today's Challenge</h4>
                    <div class="challenge-info">
                        <div class="challenge-name" id="challenge-name">Loading...</div>
                        <div class="challenge-desc" id="challenge-desc">Loading...</div>
                        <div class="challenge-reward" id="challenge-reward">Reward: ???</div>
                    </div>
                </div>
                
                <!-- Quick Stats -->
                <div class="quick-stats">
                    <div class="stat-item">
                        <span class="stat-value" id="games-won">0</span>
                        <span class="stat-label">Wins</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value" id="win-rate">0%</span>
                        <span class="stat-label">Win Rate</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value" id="best-score">0</span>
                        <span class="stat-label">Best Score</span>
                    </div>
                </div>
                
                <div class="menu-buttons">
                    <button id="start-btn">🪄 Begin Duel!</button>
                    <button id="achievements-btn">🏆 Achievements</button>
                    <button id="leaderboard-btn">📊 Leaderboard</button>
                    <button id="settings-btn">⚙️ Settings</button>
                </div>
            </div>
        </div>
        
        <!-- Achievements Screen -->
        <div id="achievements-screen" class="hidden">
            <div class="modal-content">
                <h2>🏆 Achievements</h2>
                <button class="close-btn" id="close-achievements">✕</button>
                <div id="achievements-list" class="achievements-grid"></div>
            </div>
        </div>
        
        <!-- Leaderboard Screen -->
        <div id="leaderboard-screen" class="hidden">
            <div class="modal-content">
                <h2>📊 Leaderboards</h2>
                <button class="close-btn" id="close-leaderboard">✕</button>
                <div class="leaderboard-tabs">
                    <button class="tab-btn active" data-mode="classic">Classic</button>
                    <button class="tab-btn" data-mode="survival">Survival</button>
                    <button class="tab-btn" data-mode="speedRun">Speed Run</button>
                    <button class="tab-btn" data-mode="nightmare">Nightmare</button>
                </div>
                <div id="leaderboard-content"></div>
            </div>
        </div>
        
        <!-- Settings Screen -->
        <div id="settings-screen" class="hidden">
            <div class="modal-content">
                <h2>⚙️ Settings</h2>
                <button class="close-btn" id="close-settings">✕</button>
                <div class="settings-content">
                    <div class="setting-group">
                        <h3>🔊 Audio</h3>
                        <div class="setting-item">
                            <label>Sound Effects</label>
                            <input type="checkbox" id="sound-enabled" checked>
                        </div>
                        <div class="setting-item">
                            <label>Sound Volume</label>
                            <input type="range" id="sound-volume" min="0" max="1" step="0.1" value="0.7">
                        </div>
                    </div>
                    
                    <div class="setting-group">
                        <h3>🎮 Gameplay</h3>
                        <div class="setting-item">
                            <label>Player Name</label>
                            <input type="text" id="player-name" maxlength="20" placeholder="Enter your name">
                        </div>
                        <div class="setting-item">
                            <label>Difficulty</label>
                            <select id="difficulty-select">
                                <option value="easy">Easy</option>
                                <option value="normal" selected>Normal</option>
                                <option value="hard">Hard</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="setting-group">
                        <h3>♿ Accessibility</h3>
                        <div class="setting-item">
                            <label>Reduced Motion</label>
                            <input type="checkbox" id="reduced-motion">
                        </div>
                        <div class="setting-item">
                            <label>Screen Shake</label>
                            <input type="checkbox" id="screen-shake" checked>
                        </div>
                        <div class="setting-item">
                            <label>Particles</label>
                            <input type="checkbox" id="particles-enabled" checked>
                        </div>
                    </div>
                    
                    <div class="setting-buttons">
                        <button id="reset-settings">Reset to Defaults</button>
                        <button id="save-settings">Save Settings</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Load JavaScript Files -->
    <script src="achievements.js"></script>
    <script src="gameModes.js"></script>
    <script src="uiManager.js"></script>
    <script src="spells.js"></script>
    <script src="effects.js"></script>
    <script src="game.js"></script>
</body>
</html> -->