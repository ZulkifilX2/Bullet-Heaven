// Game Constants
const GAME_WIDTH = 1600;
const GAME_HEIGHT = 1200;
const PLAYER_START_HP = 100;
const PLAYER_START_SPEED = 150;
const PLAYER_SIZE = 35;
const BASE_PICKUP_RANGE = 50;
const MAX_ENEMIES = 150; // Reduced for performance
const MAX_PROJECTILES = 300;
const MAX_PARTICLES = 50;
const BOSS_SPAWN_TIME = 120;
const VICTORY_TIME = 300;

// Game Data
const WEAPONS_DATA = [
  {id: 'revolver', name: 'Revolver', baseDamage: 5, attackSpeed: 1.2, projectileCount: 6, projectileSpeed: 800, color: '#FFD700', type: 'projectile', piercing: false, bouncing: true, description: 'Fires 6 bullets in spread pattern'},
  {id: 'sword', name: 'Sword', baseDamage: 13, attackSpeed: 0.8, projectileCount: 1, projectileSpeed: 0, color: '#C0C0C0', type: 'melee', piercing: true, bouncing: false, description: 'Arc slash that stuns enemies', arcRadius: 150, arcAngle: 120, stunDuration: 0.15},
  {id: 'lightning', name: 'Lightning Staff', baseDamage: 7, attackSpeed: 1.5, projectileCount: 1, projectileSpeed: 0, color: '#00BFFF', type: 'melee', piercing: false, bouncing: true, description: 'Electric arc that bounces and stuns', arcRadius: 150, arcAngle: 120, stunDuration: 0.15},
  {id: 'bow', name: 'Bow', baseDamage: 9, attackSpeed: 1.0, projectileCount: 1, projectileSpeed: 900, color: '#8B4513', type: 'projectile', piercing: true, bouncing: false, description: 'Arrows pierce through enemies'},
  {id: 'firestaff', name: 'Fire Staff', baseDamage: 8, attackSpeed: 1.3, projectileCount: 1, projectileSpeed: 0, color: '#FF4500', type: 'melee', piercing: false, bouncing: false, description: 'Flame arc that burns and stuns', arcRadius: 150, arcAngle: 120, stunDuration: 0.15},
  {id: 'axe', name: 'Axe', baseDamage: 6, attackSpeed: 2.0, projectileCount: 2, projectileSpeed: 400, color: '#696969', type: 'orbital', piercing: false, bouncing: false, orbitRadius: 90, orbitSpeed: 2.5, description: 'Axes orbit around you'},
  {id: 'uzi', name: 'Uzi Machine Gun', baseDamage: 1.5, attackSpeed: 3.5, projectileCount: 5, projectileSpeed: 950, color: '#3434fc', type: 'projectile', piercing: false, bouncing: false, reloadTime: 2.5, magSize: 20, description: 'Fires bursts of 5 bullets with reload'},
  {id: 'ak47', name: 'AK-47', baseDamage: 5, attackSpeed: 2.0, projectileCount: 2, projectileSpeed: 1200, color: '#6b4920', type: 'projectile', piercing: true, bouncing: false, reloadTime: 3.0, magSize: 30, description: 'Fires 2 per shot, reload after magazine'},
  {id: 'sawblade', name: 'Saw Blades', baseDamage: 10, attackSpeed: 3.0, projectileCount: 2, projectileSpeed: 0, color: '#C0C0C0', type: 'orbital', piercing: false, bouncing: false, orbitRadius: 100, orbitSpeed: 2.0, description: 'Spinning saw blades orbit around you'},
  {id: 'spikeball', name: 'Spike Balls', baseDamage: 8, attackSpeed: 2.0, projectileCount: 3, projectileSpeed: 0, color: '#2F4F4F', type: 'orbital', piercing: false, bouncing: false, orbitRadius: 80, orbitSpeed: 1.5, description: 'Spiked balls orbit close and hit fast'},
  {id: 'fireballorb', name: 'Fireball Orbs', baseDamage: 6, attackSpeed: 4.0, projectileCount: 4, projectileSpeed: 0, color: '#FF4500', type: 'orbital', piercing: false, bouncing: false, orbitRadius: 120, orbitSpeed: 3.0, hasDOT: true, dotDamage: 3, dotDuration: 2, description: 'Flaming orbs orbit and burn enemies'}
];

const UPGRADES_DATA = [
  {id: 'damage', name: '+15% Damage', stat: 'damage', value: 0.15, rarity: 'common', icon: '⚔️', desc: 'Increase damage dealt'},
  {id: 'attackSpeed', name: '+20% Attack Speed', stat: 'attackSpeed', value: 0.2, rarity: 'common', icon: '⚡', desc: 'Fire weapons faster'},
  {id: 'projectiles', name: '+1 Projectile', stat: 'projectileCount', value: 1, rarity: 'uncommon', icon: '🎯', desc: 'Fire additional projectiles'},
  {id: 'crit', name: '+10% Crit Chance', stat: 'critChance', value: 0.1, rarity: 'uncommon', icon: '💥', desc: 'More critical hits'},
  {id: 'critDamage', name: '+25% Crit Damage', stat: 'critDamage', value: 0.25, rarity: 'uncommon', icon: '💢', desc: 'Stronger critical hits'},
  {id: 'health', name: '+20 Max HP', stat: 'maxHP', value: 20, rarity: 'common', icon: '❤️', desc: 'Increase maximum health'},
  {id: 'speed', name: '+15% Move Speed', stat: 'moveSpeed', value: 0.15, rarity: 'common', icon: '👟', desc: 'Move faster'},
  {id: 'pickup', name: '+30% Pickup Range', stat: 'pickupRange', value: 0.3, rarity: 'common', icon: '🧲', desc: 'Collect XP from further away'},
  {id: 'xp', name: '+25% XP Gain', stat: 'xpGain', value: 0.25, rarity: 'uncommon', icon: '⭐', desc: 'Gain more experience'},
  {id: 'lifesteal', name: '+5% Lifesteal', stat: 'lifesteal', value: 0.05, rarity: 'rare', icon: '🩸', desc: 'Heal when dealing damage'},
  {id: 'armor', name: '+10 Armor', stat: 'armor', value: 10, rarity: 'uncommon', icon: '🛡️', desc: 'Reduce damage taken'},
  {id: 'pierce', name: 'Piercing Shots', stat: 'piercing', value: 1, rarity: 'rare', icon: '➡️', desc: 'Projectiles pierce enemies'},
  {id: 'bounce', name: '+1 Projectile Bounce', stat: 'bounce', value: 1, rarity: 'rare', icon: '↩️', desc: 'Projectiles bounce to more enemies'},
  {id: 'size', name: '+25% Size', stat: 'size', value: 0.25, rarity: 'uncommon', icon: '📏', desc: 'Larger projectiles'},
  {id: 'orbitalCount', name: '+1 Orbital Count', stat: 'orbitalCount', value: 1, rarity: 'uncommon', icon: '🔄', desc: 'Adds one more to all orbital weapons'},
  {id: 'orbitalSpeed', name: '+25% Orbital Speed', stat: 'orbitalSpeed', value: 0.25, rarity: 'common', icon: '🌀', desc: 'Increases rotation speed'},
  {id: 'orbitalDamage', name: '+20% Orbital Damage', stat: 'orbitalDamage', value: 0.20, rarity: 'common', icon: '⚙️', desc: 'Increases orbital weapon damage'}
];

const ENEMIES_DATA = [
  {id: 'goblin', name: 'Goblin', baseHP: 10, damage: 5, speed: 80, xp: 5, color: '#00FF00', size: 20, spawnWeight: 50},
  {id: 'skeleton', name: 'Skeleton', baseHP: 15, damage: 8, speed: 100, xp: 8, color: '#FFFFFF', size: 22, spawnWeight: 30},
  {id: 'bat', name: 'Bat', baseHP: 8, damage: 3, speed: 150, xp: 3, color: '#8B008B', size: 15, spawnWeight: 40},
  {id: 'orc', name: 'Orc', baseHP: 25, damage: 12, speed: 60, xp: 15, color: '#FF0000', size: 28, spawnWeight: 20},
  {id: 'elite', name: 'Elite Monster', baseHP: 50, damage: 15, speed: 70, xp: 50, color: '#FFD700', size: 35, spawnWeight: 5}
];

const POWERUPS_DATA = [
  {id: 'health', name: 'Health Heart', effect: 'heal', value: 30, color: '#FF1493', shape: 'heart'},
  {id: 'doubler', name: 'XP Doubler', effect: 'double-xp', value: 8, color: '#FFD700', shape: 'coin'},
  {id: 'bomb', name: 'Bomb', effect: 'damage', value: 100, color: '#FF4500', shape: 'bomb'},
  {id: 'magnet', name: 'Magnet', effect: 'attract', value: 5, color: '#00CED1', shape: 'magnet'}
];

const XP_TO_LEVEL = [10, 20, 35, 50, 70, 95, 125, 160, 200, 245];

// Game State
let gameState = 'menu'; // menu, playing, levelup, paused, gameover, victory
let isPaused = false;

// Leaderboard (in-memory storage)
let leaderboard = [];
let canvas, ctx;
let keys = {};
let gameTime = 0;
let lastTime = 0;
let wave = 1;
let lastWaveTime = 0;

// Player
let player = {
  x: GAME_WIDTH / 2,
  y: GAME_HEIGHT / 2,
  size: PLAYER_SIZE,
  color: '#4169E1',
  hp: PLAYER_START_HP,
  maxHP: PLAYER_START_HP,
  speed: PLAYER_START_SPEED,
  moveSpeed: 1,
  damage: 0,
  attackSpeed: 0,
  projectileCount: 0,
  critChance: 0,
  critDamage: 0.5,
  pickupRange: BASE_PICKUP_RANGE,
  xpGain: 1,
  lifesteal: 0,
  armor: 0,
  piercing: 0,
  bounce: 0,
  size: 1,
  xp: 0,
  level: 1,
  invulnerable: false,
  invulnerableTime: 0,
  damageTaken: false,
  orbitalCount: 0,
  orbitalSpeed: 0,
  orbitalDamage: 0
};

// Game Objects
let weapons = [];
let projectiles = [];
let enemies = [];
let xpGems = [];
let powerups = [];
let particles = [];
let damageNumbers = [];
let boss = null;

// Statistics
let stats = {
  enemiesKilled: 0,
  damageDealt: 0,
  distanceTraveled: 0,
  combo: 0
};

// Camera
let camera = {
  x: 0,
  y: 0
};

// Effects
let screenShake = 0;
let xpDoublerActive = false;
let xpDoublerTime = 0;
let freezeActive = false;
let freezeTime = 0;
let magnetActive = false;
let magnetTime = 0;
let floatingTexts = [];
let enemyDOTs = new Map();

// Initialize Game
function init() {
  canvas = document.getElementById('gameCanvas');
  ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
  
  // Event Listeners
  document.addEventListener('keydown', (e) => {
    keys[e.key.toLowerCase()] = true;
  });
  
  document.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
  });
  
  document.getElementById('startButton').addEventListener('click', startGame);
  document.getElementById('restartButton').addEventListener('click', restartGame);
  document.getElementById('victoryRestartButton').addEventListener('click', restartGame);
  document.getElementById('pauseButton').addEventListener('click', togglePause);
  document.getElementById('mainMenuButton').addEventListener('click', returnToMainMenu);
  document.getElementById('victoryMainMenuButton').addEventListener('click', returnToMainMenu);
  document.getElementById('submitScoreButton').addEventListener('click', submitScore);
  
  loadLeaderboard();
  displayMainMenuLeaderboard();
  
  showScreen('mainMenu');
}

function startGame() {
  // Reset everything
  gameState = 'playing';
  gameTime = 0;
  wave = 1;
  lastWaveTime = 0;
  
  player = {
    x: GAME_WIDTH / 2,
    y: GAME_HEIGHT / 2,
    size: PLAYER_SIZE,
    color: '#4169E1',
    hp: PLAYER_START_HP,
    maxHP: PLAYER_START_HP,
    speed: PLAYER_START_SPEED,
    moveSpeed: 1,
    damage: 0,
    attackSpeed: 0,
    projectileCount: 0,
    critChance: 0,
    critDamage: 0.5,
    pickupRange: BASE_PICKUP_RANGE,
    xpGain: 1,
    lifesteal: 0,
    armor: 0,
    piercing: 0,
    bounce: 0,
    size: 1,
    xp: 0,
    level: 1,
    invulnerable: false,
    invulnerableTime: 0,
    damageTaken: false,
    orbitalCount: 0,
    orbitalSpeed: 0,
    orbitalDamage: 0
  };
  
  weapons = [createWeapon('revolver')];
  projectiles = [];
  enemies = [];
  xpGems = [];
  powerups = [];
  particles = [];
  damageNumbers = [];
  boss = null;
  
  stats = {
    enemiesKilled: 0,
    damageDealt: 0,
    distanceTraveled: 0,
    combo: 0
  };
  
  xpDoublerActive = false;
  xpDoublerTime = 0;
  freezeActive = false;
  freezeTime = 0;
  magnetActive = false;
  magnetTime = 0;
  screenShake = 0;
  enemyDOTs = new Map();
  
  // Hide boss HP bar
  document.getElementById('bossHPContainer').classList.add('hidden');
  
  showScreen('gameContainer');
  lastTime = performance.now();
  gameLoop();
}

function restartGame() {
  startGame();
}

function returnToMainMenu() {
  showScreen('mainMenu');
  gameState = 'menu';
  displayMainMenuLeaderboard();
}

function showScreen(screenId) {
  document.getElementById('mainMenu').classList.add('hidden');
  document.getElementById('gameContainer').classList.add('hidden');
  document.getElementById('levelUpScreen').classList.add('hidden');
  document.getElementById('gameOverScreen').classList.add('hidden');
  document.getElementById('victoryScreen').classList.add('hidden');
  
  document.getElementById(screenId).classList.remove('hidden');
}

// Game Loop
function gameLoop() {
  const currentTime = performance.now();
  const deltaTime = Math.min((currentTime - lastTime) / 1000, 0.1);
  lastTime = currentTime;
  
  if (gameState === 'playing') {
    update(deltaTime);
  }
  
  render();
  
  if (gameState !== 'menu' && gameState !== 'gameover' && gameState !== 'victory') {
    requestAnimationFrame(gameLoop);
  }
}

function update(dt) {
  if (isPaused) return;
  
  gameTime += dt;
  
  // Update camera
  camera.x = player.x - canvas.width / 2;
  camera.y = player.y - canvas.height / 2;
  
  // Screen shake
  if (screenShake > 0) {
    screenShake -= dt * 10;
    if (screenShake < 0) screenShake = 0;
  }
  
  // XP Doubler effect
  if (xpDoublerActive) {
    xpDoublerTime -= dt;
    if (xpDoublerTime <= 0) {
      xpDoublerActive = false;
    }
  }
  
  // Freeze effect
  if (freezeActive) {
    freezeTime -= dt;
    if (freezeTime <= 0) {
      freezeActive = false;
    }
  }
  
  // Magnet effect
  if (magnetActive) {
    magnetTime -= dt;
    if (magnetTime <= 0) {
      magnetActive = false;
    }
  }
  
  // Update DOTs
  updateDOTs(dt);
  
  // Player invulnerability
  if (player.invulnerable) {
    player.invulnerableTime -= dt;
    if (player.invulnerableTime <= 0) {
      player.invulnerable = false;
    }
  }
  
  // Update player
  updatePlayer(dt);
  
  // Update weapons
  updateWeapons(dt);
  
  // Update projectiles
  updateProjectiles(dt);
  
  // Update enemies
  updateEnemies(dt);
  
  // Update XP gems
  updateXPGems(dt);
  
  // Update powerups
  updatePowerups(dt);
  
  // Update particles
  updateParticles(dt);
  
  // Update damage numbers
  updateDamageNumbers(dt);
  
  // Update floating texts
  updateFloatingTexts(dt);
  
  // Performance: Limit projectiles
  if (projectiles.length > MAX_PROJECTILES) {
    projectiles = projectiles.slice(-MAX_PROJECTILES);
  }
  
  // Performance: Limit particles
  if (particles.length > MAX_PARTICLES) {
    particles = particles.slice(-MAX_PARTICLES);
  }
  
  // Spawn enemies
  spawnEnemies(dt);
  
  // Check wave progression
  if (gameTime - lastWaveTime > 15) {
    wave++;
    lastWaveTime = gameTime;
    showWaveNotification(wave);
  }
  
  // Boss spawn
  if (gameTime >= BOSS_SPAWN_TIME && !boss) {
    spawnBoss();
  }
  
  // Victory condition
  if (gameTime >= VICTORY_TIME) {
    victory();
  }
  
  // Update HUD
  updateHUD();
}

function updatePlayer(dt) {
  let dx = 0;
  let dy = 0;
  
  if (keys['w'] || keys['arrowup']) dy -= 1;
  if (keys['s'] || keys['arrowdown']) dy += 1;
  if (keys['a'] || keys['arrowleft']) dx -= 1;
  if (keys['d'] || keys['arrowright']) dx += 1;
  
  if (dx !== 0 || dy !== 0) {
    const len = Math.sqrt(dx * dx + dy * dy);
    dx /= len;
    dy /= len;
    
    const speed = player.speed * player.moveSpeed;
    const oldX = player.x;
    const oldY = player.y;
    
    player.x += dx * speed * dt;
    player.y += dy * speed * dt;
    
    // Keep player in bounds
    player.x = Math.max(player.size, Math.min(GAME_WIDTH - player.size, player.x));
    player.y = Math.max(player.size, Math.min(GAME_HEIGHT - player.size, player.y));
    
    stats.distanceTraveled += Math.sqrt((player.x - oldX) ** 2 + (player.y - oldY) ** 2);
  }
  
  player.damageTaken = false;
}

function createWeapon(weaponId) {
  const data = WEAPONS_DATA.find(w => w.id === weaponId);
  if (!data) return null;
  
  return {
    ...data,
    cooldown: 0,
    angle: 0,
    currentAmmo: data.magSize || null,
    isReloading: false,
    reloadProgress: 0
  };
}

function togglePause() {
  if (gameState === 'playing') {
    isPaused = true;
    gameState = 'paused';
    document.getElementById('pauseButton').textContent = '▶️ Resume';
  } else if (gameState === 'paused') {
    isPaused = false;
    gameState = 'playing';
    document.getElementById('pauseButton').textContent = '⏸️ Pause';
    lastTime = performance.now();
    gameLoop();
  }
}

function updateWeapons(dt) {
  weapons.forEach(weapon => {
    // Handle reloading
    if (weapon.isReloading) {
      weapon.reloadProgress += dt;
      if (weapon.reloadProgress >= weapon.reloadTime) {
        weapon.isReloading = false;
        weapon.currentAmmo = weapon.magSize;
        weapon.reloadProgress = 0;
      }
      return;
    }
    
    weapon.cooldown -= dt;
    
    if (weapon.cooldown <= 0) {
      // Check ammo for weapons with magazines
      if (weapon.magSize !== undefined && weapon.magSize !== null) {
        if (weapon.currentAmmo <= 0) {
          weapon.isReloading = true;
          weapon.reloadProgress = 0;
          return;
        }
      }
      
      fireWeapon(weapon);
      weapon.cooldown = 1 / (weapon.attackSpeed * (1 + player.attackSpeed));
      
      // Consume ammo
      if (weapon.magSize !== undefined && weapon.magSize !== null) {
        weapon.currentAmmo -= 1;
      }
    }
    
    // Update orbital angle with speed multiplier
    if (weapon.type === 'orbital') {
      const baseSpeed = weapon.orbitSpeed || 2;
      weapon.angle += dt * baseSpeed * (1 + player.orbitalSpeed);
    }
  });
}

function fireWeapon(weapon) {
  const target = findNearestEnemy();
  
  if (weapon.type === 'orbital') {
    // Orbital weapons are always active, no projectiles needed initially
    return;
  }
  
  if (weapon.type === 'melee') {
    // Melee weapons use arc damage
    fireMeleeArc(weapon, target);
    return;
  }
  
  if (!target) return;
  
  const projectileCount = weapon.projectileCount + player.projectileCount;
  
  // Projectile weapons
  for (let i = 0; i < projectileCount; i++) {
    let angle;
    if (target) {
      const dx = target.x - player.x;
      const dy = target.y - player.y;
      angle = Math.atan2(dy, dx);
      
      // Spread pattern
      if (projectileCount > 1) {
        const spread = 0.3;
        angle += (i - (projectileCount - 1) / 2) * spread / projectileCount;
      }
    } else {
      angle = Math.random() * Math.PI * 2;
    }
    
    createProjectile(weapon, angle, target);
  }
}

function fireMeleeArc(weapon, target) {
  if (!target) return;
  
  // Get angle to target
  const dx = target.x - player.x;
  const dy = target.y - player.y;
  const targetAngle = Math.atan2(dy, dx);
  
  const arcRadius = weapon.arcRadius || 150;
  const arcAngle = (weapon.arcAngle || 120) * Math.PI / 180;
  const damage = weapon.baseDamage * (1 + player.damage);
  const stunDuration = weapon.stunDuration || 0.15;
  
  // Create visual arc
  createMeleeArcVisual(player.x, player.y, targetAngle, arcRadius, arcAngle, weapon.color, weapon.id);
  
  // Check all enemies in arc
  enemies.forEach(enemy => {
    if (enemy.dead) return;
    
    const edx = enemy.x - player.x;
    const edy = enemy.y - player.y;
    const dist = Math.sqrt(edx * edx + edy * edy);
    
    if (dist <= arcRadius) {
      const enemyAngle = Math.atan2(edy, edx);
      let angleDiff = Math.abs(enemyAngle - targetAngle);
      if (angleDiff > Math.PI) angleDiff = 2 * Math.PI - angleDiff;
      
      if (angleDiff <= arcAngle / 2) {
        damageEnemy(enemy, damage);
        applyStun(enemy, stunDuration);
        
        // Lightning bounce effect
        if (weapon.bouncing) {
          const nearbyEnemies = enemies.filter(e => {
            if (e.dead || e.id === enemy.id) return false;
            const d = Math.sqrt((e.x - enemy.x) ** 2 + (e.y - enemy.y) ** 2);
            return d < 150;
          });
          if (nearbyEnemies.length > 0) {
            const bounceTarget = nearbyEnemies[0];
            damageEnemy(bounceTarget, damage * 0.5);
            applyStun(bounceTarget, stunDuration);
            createParticles(bounceTarget.x, bounceTarget.y, weapon.color, 10);
          }
        }
      }
    }
  });
  
  // Check boss
  if (boss && !boss.dead) {
    const bdx = boss.x - player.x;
    const bdy = boss.y - player.y;
    const dist = Math.sqrt(bdx * bdx + bdy * bdy);
    
    if (dist <= arcRadius) {
      const bossAngle = Math.atan2(bdy, bdx);
      let angleDiff = Math.abs(bossAngle - targetAngle);
      if (angleDiff > Math.PI) angleDiff = 2 * Math.PI - angleDiff;
      
      if (angleDiff <= arcAngle / 2) {
        damageBoss(boss, damage);
      }
    }
  }
}

function createMeleeArcVisual(x, y, angle, radius, arcAngle, color, weaponId) {
  particles.push({
    x,
    y,
    type: 'meleeArc',
    angle,
    radius,
    arcAngle,
    color,
    weaponId,
    lifetime: 0.2,
    alpha: 1
  });
}

function applyStun(enemy, duration) {
  enemy.stunned = true;
  enemy.stunTimer = duration;
  enemy.stunFlash = 0.1;
}

function createProjectile(weapon, angle, target) {
  const size = 8 * player.size;
  
  projectiles.push({
    x: player.x,
    y: player.y,
    vx: Math.cos(angle) * weapon.projectileSpeed,
    vy: Math.sin(angle) * weapon.projectileSpeed,
    size: size,
    color: weapon.color,
    damage: weapon.baseDamage * (1 + player.damage),
    piercing: weapon.piercing || player.piercing > 0,
    bouncing: weapon.bouncing || player.bounce > 0,
    bounces: (weapon.bouncing ? 1 : 0) + player.bounce,
    type: weapon.type,
    lifetime: weapon.type === 'melee' ? 0.3 : 3,
    weapon: weapon,
    hitEnemies: new Set()
  });
}

function createFloatingText(x, y, text, color) {
  floatingTexts.push({
    x,
    y,
    text,
    color,
    lifetime: 1.5,
    vy: -80,
    alpha: 1
  });
}

function updateFloatingTexts(dt) {
  floatingTexts = floatingTexts.filter(text => {
    text.y += text.vy * dt;
    text.lifetime -= dt;
    text.alpha = text.lifetime / 1.5;
    return text.lifetime > 0;
  });
}

function updateProjectiles(dt) {
  // Handle orbital weapons with performance optimization
  weapons.forEach(weapon => {
    if (weapon.type === 'orbital') {
      const count = weapon.projectileCount + player.projectileCount + player.orbitalCount;
      const radius = weapon.orbitRadius || 60;
      const speedMult = 1 + player.orbitalSpeed;
      
      for (let i = 0; i < count; i++) {
        const angle = weapon.angle + (i / count) * Math.PI * 2;
        const orbitalX = player.x + Math.cos(angle) * radius;
        const orbitalY = player.y + Math.sin(angle) * radius;
        const orbitalDmg = weapon.baseDamage * (1 + player.damage + player.orbitalDamage);
        
        // Check collision with enemies (optimized viewport check)
        enemies.forEach(enemy => {
          if (!enemy.dead) {
            // Skip if enemy too far from orbital
            const dx = enemy.x - orbitalX;
            const dy = enemy.y - orbitalY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < enemy.size + 15) {
              damageEnemy(enemy, orbitalDmg, weapon.id === 'fireballorb');
            }
          }
        });
        
        // Check collision with boss
        if (boss && !boss.dead) {
          const dx = boss.x - orbitalX;
          const dy = boss.y - orbitalY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < boss.size + 15) {
            damageBoss(boss, orbitalDmg);
          }
        }
      }
    }
  });
  
  projectiles = projectiles.filter(proj => {
    proj.x += proj.vx * dt;
    proj.y += proj.vy * dt;
    proj.lifetime -= dt;
    
    if (proj.lifetime <= 0) return false;
    
    // Check collision with enemies
    let hit = false;
    enemies.forEach(enemy => {
      if (enemy.dead) return;
      if (proj.hitEnemies.has(enemy.id)) return;
      
      const dx = enemy.x - proj.x;
      const dy = enemy.y - proj.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < enemy.size + proj.size) {
        damageEnemy(enemy, proj.damage);
        proj.hitEnemies.add(enemy.id);
        hit = true;
        
        // Explosion for fire staff
        if (proj.weapon.id === 'firestaff') {
          enemies.forEach(e => {
            if (e.dead) return;
            const edx = e.x - proj.x;
            const edy = e.y - proj.y;
            const edist = Math.sqrt(edx * edx + edy * edy);
            if (edist < 80) {
              damageEnemy(e, proj.damage * 0.5);
            }
          });
          if (boss && !boss.dead) {
            const bdx = boss.x - proj.x;
            const bdy = boss.y - proj.y;
            const bdist = Math.sqrt(bdx * bdx + bdy * bdy);
            if (bdist < 80) {
              damageBoss(boss, proj.damage * 0.5);
            }
          }
          createParticles(proj.x, proj.y, proj.color, 20);
        }
        
        // Bouncing
        if (proj.bouncing && proj.bounces > 0) {
          const newTarget = findNearestEnemy(proj.x, proj.y, proj.hitEnemies);
          if (newTarget) {
            const angle = Math.atan2(newTarget.y - proj.y, newTarget.x - proj.x);
            proj.vx = Math.cos(angle) * proj.weapon.projectileSpeed;
            proj.vy = Math.sin(angle) * proj.weapon.projectileSpeed;
            proj.bounces--;
            hit = false;
          }
        }
        
        if (!proj.piercing && !proj.bouncing) {
          createParticles(proj.x, proj.y, proj.color, 5);
        }
      }
    });
    
    // Check collision with boss
    if (boss && !boss.dead && !proj.hitEnemies.has(boss.id)) {
      const dx = boss.x - proj.x;
      const dy = boss.y - proj.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < boss.size + proj.size) {
        damageBoss(boss, proj.damage);
        proj.hitEnemies.add(boss.id);
        hit = true;
        
        // Explosion for fire staff
        if (proj.weapon.id === 'firestaff') {
          createParticles(proj.x, proj.y, proj.color, 20);
        }
        
        if (!proj.piercing && !proj.bouncing) {
          createParticles(proj.x, proj.y, proj.color, 5);
        }
      }
    }
    
    if (hit && !proj.piercing && !proj.bouncing) return false;
    
    // Remove if out of bounds (strict border checking)
    const borderMargin = 20;
    if (proj.x < -borderMargin || proj.x > GAME_WIDTH + borderMargin || 
        proj.y < -borderMargin || proj.y > GAME_HEIGHT + borderMargin) {
      return false;
    }
    
    return true;
  });
}

function findNearestEnemy(fromX = player.x, fromY = player.y, excludeSet = new Set()) {
  let nearest = null;
  let minDist = Infinity;
  
  enemies.forEach(enemy => {
    if (enemy.dead) return;
    if (excludeSet.has(enemy.id)) return;
    
    const dx = enemy.x - fromX;
    const dy = enemy.y - fromY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist < minDist) {
      minDist = dist;
      nearest = enemy;
    }
  });
  
  if (boss && !boss.dead && !excludeSet.has(boss.id)) {
    const dx = boss.x - fromX;
    const dy = boss.y - fromY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < minDist) {
      nearest = boss;
    }
  }
  
  return nearest;
}

function spawnEnemies(dt) {
  // Calculate spawn rate based on wave (performance optimized)
  const baseSpawnRate = Math.min(2 + wave * 0.4, 5);
  const spawnChance = baseSpawnRate * dt;
  
  // Only spawn if under limit
  if (Math.random() < spawnChance && enemies.length < MAX_ENEMIES) {
    createEnemy();
  }
  
  // Cull off-screen enemies that are too far
  enemies = enemies.filter(enemy => {
    if (enemy.dead) return false;
    const dx = enemy.x - player.x;
    const dy = enemy.y - player.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist < 2000; // Remove if more than 2000px away
  });
}

function createEnemy() {
  // Select enemy type based on spawn weights
  const totalWeight = ENEMIES_DATA.reduce((sum, e) => sum + e.spawnWeight, 0);
  let random = Math.random() * totalWeight;
  let enemyData = ENEMIES_DATA[0];
  
  for (const data of ENEMIES_DATA) {
    random -= data.spawnWeight;
    if (random <= 0) {
      enemyData = data;
      break;
    }
  }
  
  // Difficulty scaling
  const difficultyMultiplier = Math.pow(1.15, Math.floor(gameTime / 10));
  
  // Spawn at random edge but INSIDE the borders (at least 5px inside)
  const edge = Math.floor(Math.random() * 4);
  const padding = enemyData.size + 5;
  let x, y;
  
  switch (edge) {
    case 0: // Top
      x = padding + Math.random() * (GAME_WIDTH - 2 * padding);
      y = padding;
      break;
    case 1: // Right
      x = GAME_WIDTH - padding;
      y = padding + Math.random() * (GAME_HEIGHT - 2 * padding);
      break;
    case 2: // Bottom
      x = padding + Math.random() * (GAME_WIDTH - 2 * padding);
      y = GAME_HEIGHT - padding;
      break;
    case 3: // Left
      x = padding;
      y = padding + Math.random() * (GAME_HEIGHT - 2 * padding);
      break;
  }
  
  enemies.push({
    id: Math.random(),
    ...enemyData,
    x,
    y,
    hp: enemyData.baseHP * difficultyMultiplier,
    maxHP: enemyData.baseHP * difficultyMultiplier,
    damage: enemyData.damage * difficultyMultiplier,
    dead: false
  });
}

function updateEnemies(dt) {
  enemies = enemies.filter(enemy => {
    if (enemy.dead) return false;
    
    // Update stun
    if (enemy.stunned) {
      enemy.stunTimer -= dt;
      if (enemy.stunFlash) {
        enemy.stunFlash -= dt;
        if (enemy.stunFlash <= 0) enemy.stunFlash = 0;
      }
      if (enemy.stunTimer <= 0) {
        enemy.stunned = false;
        enemy.stunTimer = 0;
      }
    }
    
    // Move towards player (if not stunned or frozen)
    if (!freezeActive && !enemy.stunned) {
      const dx = player.x - enemy.x;
      const dy = player.y - enemy.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist > 0) {
        enemy.x += (dx / dist) * enemy.speed * dt;
        enemy.y += (dy / dist) * enemy.speed * dt;
      }
      
      // Collision with player
      if (dist < enemy.size + player.size) {
        if (!player.invulnerable) {
          const damage = Math.max(1, enemy.damage - player.armor);
          player.hp -= damage;
          player.invulnerable = true;
          player.invulnerableTime = 0.5;
          player.damageTaken = true;
          screenShake = 1;
          stats.combo = 0;
          
          if (player.hp <= 0) {
            gameOver();
          }
        }
      }
    }
    
    return true;
  });
  
  // Update boss
  if (boss && !boss.dead) {
    // Update flash timer
    if (boss.flashTime > 0) {
      boss.flashTime -= dt;
    }
    
    if (!freezeActive) {
      const dx = player.x - boss.x;
      const dy = player.y - boss.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist > 0) {
        boss.x += (dx / dist) * boss.speed * dt;
        boss.y += (dy / dist) * boss.speed * dt;
      }
      
      // Collision with player
      if (dist < boss.size + player.size) {
        if (!player.invulnerable) {
          const damage = Math.max(1, boss.damage - player.armor);
          player.hp -= damage;
          player.invulnerable = true;
          player.invulnerableTime = 0.5;
          player.damageTaken = true;
          screenShake = 2;
          
          if (player.hp <= 0) {
            gameOver();
          }
        }
      }
    }
  }
}

function updateDOTs(dt) {
  enemyDOTs.forEach((dot, enemyId) => {
    dot.timer -= dt;
    dot.tickTimer -= dt;
    
    if (dot.tickTimer <= 0) {
      const enemy = enemies.find(e => e.id === enemyId);
      if (enemy && !enemy.dead) {
        enemy.hp -= dot.damage;
        stats.damageDealt += dot.damage;
        if (enemy.hp <= 0) {
          enemy.dead = true;
          stats.enemiesKilled++;
          const xpValue = enemy.xp * player.xpGain * (xpDoublerActive ? 2 : 1);
          for (let i = 0; i < Math.ceil(xpValue / 5); i++) {
            createXPGem(enemy.x, enemy.y, 5);
          }
          createParticles(enemy.x, enemy.y, enemy.color, 15);
        }
      }
      dot.tickTimer = 0.5;
    }
    
    if (dot.timer <= 0) {
      enemyDOTs.delete(enemyId);
    }
  });
}

function damageEnemy(enemy, baseDamage, applyDOT = false) {
  // Critical hit
  let damage = baseDamage;
  let isCrit = Math.random() < player.critChance;
  if (isCrit) {
    damage *= (1.5 + player.critDamage);
  }
  
  enemy.hp -= damage;
  stats.damageDealt += damage;
  
  // Apply DOT for fireball orbs
  if (applyDOT && !enemyDOTs.has(enemy.id)) {
    enemyDOTs.set(enemy.id, {
      damage: 3,
      timer: 2,
      tickTimer: 0.5
    });
  }
  
  createDamageNumber(enemy.x, enemy.y, Math.floor(damage), isCrit);
  createParticles(enemy.x, enemy.y, enemy.color, Math.min(3, MAX_PARTICLES / 20));
  
  // Lifesteal
  if (Math.random() < player.lifesteal) {
    player.hp = Math.min(player.maxHP, player.hp + 1);
  }
  
  if (enemy.hp <= 0) {
    enemy.dead = true;
    stats.enemiesKilled++;
    stats.combo++;
    
    // Drop XP
    const xpValue = enemy.xp * player.xpGain * (xpDoublerActive ? 2 : 1);
    for (let i = 0; i < Math.ceil(xpValue / 5); i++) {
      createXPGem(enemy.x, enemy.y, 5);
    }
    
    // Drop powerup
    if (Math.random() < 0.05) {
      createPowerup(enemy.x, enemy.y);
    }
    
    createParticles(enemy.x, enemy.y, enemy.color, 15);
  }
}

function damageBoss(boss, baseDamage) {
  // Critical hit
  let damage = baseDamage;
  let isCrit = Math.random() < player.critChance;
  if (isCrit) {
    damage *= (1.5 + player.critDamage);
  }
  
  boss.hp -= damage;
  boss.flashTime = 0.1;
  stats.damageDealt += damage;
  
  createDamageNumber(boss.x, boss.y, Math.floor(damage), isCrit);
  createParticles(boss.x, boss.y, '#8B008B', 5);
  
  // Lifesteal
  if (Math.random() < player.lifesteal) {
    player.hp = Math.min(player.maxHP, player.hp + 1);
  }
  
  if (boss.hp <= 0) {
    boss.dead = true;
    stats.enemiesKilled++;
    screenShake = 3;
    
    // Drop massive XP
    const xpValue = boss.xp * player.xpGain * (xpDoublerActive ? 2 : 1);
    for (let i = 0; i < Math.ceil(xpValue / 10); i++) {
      createXPGem(boss.x, boss.y, 10);
    }
    
    createParticles(boss.x, boss.y, boss.color, 50);
    createFloatingText(boss.x, boss.y - 50, 'BOSS DEFEATED!', '#FFD700');
    
    // Hide boss HP bar
    document.getElementById('bossHPContainer').classList.add('hidden');
  }
}

function spawnBoss() {
  boss = {
    id: 'boss',
    name: 'Boss',
    x: GAME_WIDTH / 2,
    y: -100,
    size: 60,
    color: '#4B0082',
    hp: 500,
    maxHP: 500,
    damage: 20,
    speed: 50,
    xp: 200,
    dead: false,
    flashTime: 0
  };
  
  showBossNotification();
  document.getElementById('bossHPContainer').classList.remove('hidden');
  screenShake = 2;
}

function createXPGem(x, y, value) {
  // Make sure XP gems spawn inside borders
  let gemX = x + (Math.random() - 0.5) * 30;
  let gemY = y + (Math.random() - 0.5) * 30;
  
  // Clamp to borders with padding
  const padding = 10;
  gemX = Math.max(padding, Math.min(GAME_WIDTH - padding, gemX));
  gemY = Math.max(padding, Math.min(GAME_HEIGHT - padding, gemY));
  
  xpGems.push({
    x: gemX,
    y: gemY,
    value,
    size: 8,
    color: '#00FF88',
    pulseTime: 0
  });
}

function updateXPGems(dt) {
  xpGems = xpGems.filter(gem => {
    gem.pulseTime += dt * 5;
    
    const dx = player.x - gem.x;
    const dy = player.y - gem.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    const pickupRange = player.pickupRange * (magnetActive ? 4.5 : 1.5);
    
    if (dist < pickupRange) {
      // Move towards player
      gem.x += (dx / dist) * 500 * dt;
      gem.y += (dy / dist) * 500 * dt;
      
      if (dist < player.size + gem.size) {
        player.xp += gem.value;
        createParticles(gem.x, gem.y, gem.color, 5);
        createFloatingText(gem.x, gem.y, `+${gem.value} XP`, '#00FF88');
        
        // Level up check
        const xpNeeded = getXPForLevel(player.level);
        if (player.xp >= xpNeeded) {
          player.xp -= xpNeeded;
          player.level++;
          levelUp();
        }
        
        return false;
      }
    }
    
    // Pull XP gems towards borders if they get too close
    const borderPadding = 15;
    if (gem.x < borderPadding) gem.x += 200 * dt;
    if (gem.x > GAME_WIDTH - borderPadding) gem.x -= 200 * dt;
    if (gem.y < borderPadding) gem.y += 200 * dt;
    if (gem.y > GAME_HEIGHT - borderPadding) gem.y -= 200 * dt;
    
    return true;
  });
}

function getXPForLevel(level) {
  if (level <= XP_TO_LEVEL.length) {
    return XP_TO_LEVEL[level - 1];
  }
  return XP_TO_LEVEL[XP_TO_LEVEL.length - 1] + (level - XP_TO_LEVEL.length) * 50;
}

function levelUp() {
  gameState = 'levelup';
  showUpgradeScreen();
  createParticles(player.x, player.y, '#FFD700', 30);
}

function showUpgradeScreen() {
  const upgradeCards = document.getElementById('upgradeCards');
  upgradeCards.innerHTML = '';
  
  // Determine if we should offer a weapon
  const shouldOfferWeapon = player.level % 6 === 0 && weapons.length < 6;
  
  // Check if player has orbital weapons
  const hasOrbitalWeapon = weapons.some(w => w.type === 'orbital');
  
  // Get 3 random upgrades (filter orbital upgrades if no orbital weapons)
  const availableUpgrades = UPGRADES_DATA.filter(upgrade => {
    // Filter out orbital upgrades if player has no orbital weapons
    if (!hasOrbitalWeapon && (upgrade.id === 'orbitalCount' || upgrade.id === 'orbitalSpeed' || upgrade.id === 'orbitalDamage')) {
      return false;
    }
    return true;
  });
  const selectedUpgrades = [];
  
  if (shouldOfferWeapon) {
    // Add a weapon as one option
    const availableWeapons = WEAPONS_DATA.filter(w => !weapons.find(ow => ow.id === w.id));
    if (availableWeapons.length > 0) {
      const weaponUpgrade = availableWeapons[Math.floor(Math.random() * availableWeapons.length)];
      selectedUpgrades.push({
        type: 'weapon',
        data: weaponUpgrade,
        rarity: 'rare'
      });
    }
  }
  
  // Fill remaining slots with stat upgrades
  while (selectedUpgrades.length < 3 && availableUpgrades.length > 0) {
    const index = Math.floor(Math.random() * availableUpgrades.length);
    selectedUpgrades.push({
      type: 'upgrade',
      data: availableUpgrades[index],
      rarity: availableUpgrades[index].rarity
    });
    availableUpgrades.splice(index, 1);
  }
  
  // Create cards
  selectedUpgrades.forEach(upgrade => {
    const card = document.createElement('div');
    card.className = `upgrade-card ${upgrade.rarity}`;
    
    if (upgrade.type === 'weapon') {
      const weaponIcon = getWeaponIcon(upgrade.data.id);
      card.innerHTML = `
        <div class="upgrade-icon-container">${weaponIcon}</div>
        <div class="upgrade-name">${upgrade.data.name}</div>
        <div class="upgrade-description">${upgrade.data.description}</div>
        <div class="upgrade-rarity ${upgrade.rarity}">New Weapon</div>
      `;
      card.addEventListener('click', () => {
        weapons.push(createWeapon(upgrade.data.id));
        resumeGame();
      });
    } else {
      const upgradeIcon = getUpgradeIcon(upgrade.data.id);
      card.innerHTML = `
        <div class="upgrade-icon-container">${upgradeIcon}</div>
        <div class="upgrade-name">${upgrade.data.name}</div>
        <div class="upgrade-description">${upgrade.data.desc}</div>
        <div class="upgrade-rarity ${upgrade.rarity}">${upgrade.rarity}</div>
      `;
      card.addEventListener('click', () => {
        applyUpgrade(upgrade.data);
        resumeGame();
      });
    }
    
    upgradeCards.appendChild(card);
  });
  
  document.getElementById('levelUpScreen').classList.remove('hidden');
}

function applyUpgrade(upgrade) {
  switch (upgrade.stat) {
    case 'damage':
      player.damage += upgrade.value;
      break;
    case 'attackSpeed':
      player.attackSpeed += upgrade.value;
      break;
    case 'projectileCount':
      player.projectileCount += upgrade.value;
      break;
    case 'critChance':
      player.critChance += upgrade.value;
      break;
    case 'critDamage':
      player.critDamage += upgrade.value;
      break;
    case 'maxHP':
      player.maxHP += upgrade.value;
      player.hp += upgrade.value;
      break;
    case 'moveSpeed':
      player.moveSpeed += upgrade.value;
      break;
    case 'pickupRange':
      player.pickupRange += player.pickupRange * upgrade.value;
      break;
    case 'xpGain':
      player.xpGain += upgrade.value;
      break;
    case 'lifesteal':
      player.lifesteal += upgrade.value;
      break;
    case 'armor':
      player.armor += upgrade.value;
      break;
    case 'piercing':
      player.piercing += upgrade.value;
      break;
    case 'bounce':
      player.bounce += upgrade.value;
      break;
    case 'size':
      player.size += upgrade.value;
      break;
    case 'orbitalCount':
      player.orbitalCount += upgrade.value;
      break;
    case 'orbitalSpeed':
      player.orbitalSpeed += upgrade.value;
      break;
    case 'orbitalDamage':
      player.orbitalDamage += upgrade.value;
      break;
  }
}

function resumeGame() {
  document.getElementById('levelUpScreen').classList.add('hidden');
  gameState = 'playing';
  lastTime = performance.now();
  gameLoop();
}

function createPowerup(x, y) {
  const powerupData = POWERUPS_DATA[Math.floor(Math.random() * POWERUPS_DATA.length)];
  
  powerups.push({
    ...powerupData,
    x,
    y,
    size: 20,
    lifetime: 10,
    pulseTime: 0
  });
}

function updatePowerups(dt) {
  powerups = powerups.filter(powerup => {
    powerup.lifetime -= dt;
    powerup.pulseTime += dt * 3;
    
    if (powerup.lifetime <= 0) return false;
    
    const dx = player.x - powerup.x;
    const dy = player.y - powerup.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist < player.size + powerup.size) {
      activatePowerup(powerup);
      return false;
    }
    
    return true;
  });
}

function activatePowerup(powerup) {
  switch (powerup.effect) {
    case 'heal':
      const healAmount = powerup.value;
      player.hp = Math.min(player.maxHP, player.hp + healAmount);
      createParticles(player.x, player.y, powerup.color, 20);
      createFloatingText(player.x, player.y, `+${healAmount} HP`, powerup.color);
      break;
    case 'double-xp':
      xpDoublerActive = true;
      xpDoublerTime = powerup.value;
      createParticles(player.x, player.y, powerup.color, 30);
      createFloatingText(player.x, player.y, '2X XP!', powerup.color);
      break;
    case 'damage':
      enemies.forEach(enemy => {
        if (!enemy.dead) {
          damageEnemy(enemy, powerup.value);
        }
      });
      if (boss && !boss.dead) {
        damageBoss(boss, powerup.value);
      }
      createParticles(player.x, player.y, powerup.color, 50);
      screenShake = 2;
      break;
    case 'attract':
      magnetActive = true;
      magnetTime = powerup.value;
      createParticles(player.x, player.y, powerup.color, 30);
      createFloatingText(player.x, player.y, 'MAGNET!', powerup.color);
      // Instantly pull all XP
      xpGems.forEach(gem => {
        gem.x = player.x;
        gem.y = player.y;
      });
      break;
  }
}

function createParticles(x, y, color, count) {
  // Performance: reduce particle count if too many active
  const actualCount = particles.length > MAX_PARTICLES * 0.8 ? Math.ceil(count * 0.5) : count;
  
  for (let i = 0; i < actualCount; i++) {
    if (particles.length >= MAX_PARTICLES) break;
    const angle = Math.random() * Math.PI * 2;
    const speed = 50 + Math.random() * 100;
    
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 3 + Math.random() * 4,
      color,
      lifetime: 0.5 + Math.random() * 0.5,
      alpha: 1
    });
  }
}

function updateParticles(dt) {
  particles = particles.filter(particle => {
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.lifetime -= dt;
    particle.alpha = particle.lifetime;
    
    return particle.lifetime > 0;
  });
}

function createDamageNumber(x, y, damage, isCrit) {
  damageNumbers.push({
    x,
    y,
    damage,
    isCrit,
    lifetime: 1,
    vy: -50
  });
}

function updateDamageNumbers(dt) {
  damageNumbers = damageNumbers.filter(num => {
    num.y += num.vy * dt;
    num.lifetime -= dt;
    
    return num.lifetime > 0;
  });
}

function showWaveNotification(wave) {
  const notification = document.getElementById('waveNotification');
  notification.querySelector('.wave-text').textContent = `WAVE ${wave}`;
  notification.classList.remove('hidden');
  
  setTimeout(() => {
    notification.classList.add('hidden');
  }, 2000);
}

function showBossNotification() {
  const notification = document.getElementById('bossNotification');
  notification.classList.remove('hidden');
  screenShake = 3;
  
  setTimeout(() => {
    notification.classList.add('hidden');
  }, 3000);
}

function updateHUD() {
  // HP Bar
  const hpPercent = (player.hp / player.maxHP) * 100;
  document.getElementById('hpBar').style.width = `${hpPercent}%`;
  document.getElementById('hpText').textContent = `${Math.max(0, Math.floor(player.hp))} / ${player.maxHP}`;
  
  // XP Bar
  const xpNeeded = getXPForLevel(player.level);
  const xpPercent = (player.xp / xpNeeded) * 100;
  document.getElementById('xpBar').style.width = `${xpPercent}%`;
  document.getElementById('xpText').textContent = `${Math.floor(player.xp)} / ${xpNeeded}`;
  document.getElementById('levelDisplay').textContent = `Level ${player.level}`;
  
  // Timer
  const minutes = Math.floor(gameTime / 60);
  const seconds = Math.floor(gameTime % 60);
  document.getElementById('timer').textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  // Stats
  document.getElementById('damageBonus').textContent = `+${Math.floor(player.damage * 100)}%`;
  document.getElementById('speedBonus').textContent = `+${Math.floor(player.attackSpeed * 100)}%`;
  document.getElementById('weaponCount').textContent = weapons.length;
  
  // Boss HP
  if (boss && !boss.dead) {
    const bossHPPercent = (boss.hp / boss.maxHP) * 100;
    document.getElementById('bossHPBar').style.width = `${bossHPPercent}%`;
    document.getElementById('bossHPText').textContent = `${Math.floor(boss.hp)} / ${boss.maxHP}`;
  }
}

function gameOver() {
  gameState = 'gameover';
  
  const minutes = Math.floor(gameTime / 60);
  const seconds = Math.floor(gameTime % 60);
  const timeString = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  document.getElementById('finalTime').textContent = timeString;
  document.getElementById('finalLevel').textContent = player.level;
  document.getElementById('finalKills').textContent = stats.enemiesKilled;
  document.getElementById('finalDamage').textContent = Math.floor(stats.damageDealt);
  
  // Reset name input and show submit button
  document.getElementById('playerNameInput').value = '';
  document.getElementById('playerNameInput').disabled = false;
  document.getElementById('submitScoreButton').disabled = false;
  document.getElementById('submitScoreButton').style.display = 'inline-flex';
  document.getElementById('submitMessage').classList.add('hidden');
  
  // Don't save to leaderboard yet - wait for user to submit
  displayGameOverLeaderboard();
  showScreen('gameOverScreen');
}

function submitScore() {
  const nameInput = document.getElementById('playerNameInput');
  const submitButton = document.getElementById('submitScoreButton');
  const submitMessage = document.getElementById('submitMessage');
  
  const playerName = nameInput.value.trim() || 'Anonymous';
  
  const minutes = Math.floor(gameTime / 60);
  const seconds = Math.floor(gameTime % 60);
  const timeString = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  // Save to leaderboard
  saveToLeaderboard({
    name: playerName,
    survivalTime: gameTime,
    timeString: timeString,
    level: player.level,
    enemiesKilled: stats.enemiesKilled,
    bossDefeated: boss && boss.dead,
    totalDamage: Math.floor(stats.damageDealt),
    timestamp: Date.now()
  });
  
  // Disable input and button, show confirmation
  nameInput.disabled = true;
  submitButton.disabled = true;
  submitButton.style.display = 'none';
  submitMessage.classList.remove('hidden');
  
  // Update leaderboard display
  displayGameOverLeaderboard();
}

function victory() {
  gameState = 'victory';
  
  const minutes = Math.floor(gameTime / 60);
  const seconds = Math.floor(gameTime % 60);
  document.getElementById('victoryTime').textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  document.getElementById('victoryLevel').textContent = player.level;
  document.getElementById('victoryKills').textContent = stats.enemiesKilled;
  
  showScreen('victoryScreen');
}

function render() {
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  ctx.save();
  
  // Camera and screen shake
  const shakeX = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 10 : 0;
  const shakeY = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 10 : 0;
  ctx.translate(-camera.x + shakeX, -camera.y + shakeY);
  
  // Draw grid background
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.lineWidth = 1;
  const gridSize = 50;
  for (let x = 0; x < GAME_WIDTH; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, GAME_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y < GAME_HEIGHT; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(GAME_WIDTH, y);
    ctx.stroke();
  }
  
  // Draw arena bounds
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  
  // Draw XP gems
  xpGems.forEach(gem => {
    const pulse = 1 + Math.sin(gem.pulseTime) * 0.2;
    ctx.fillStyle = gem.color;
    ctx.beginPath();
    ctx.arc(gem.x, gem.y, gem.size * pulse, 0, Math.PI * 2);
    ctx.fill();
  });
  
  // Draw powerups with custom shapes
  powerups.forEach(powerup => {
    const pulse = 1 + Math.sin(powerup.pulseTime) * 0.3;
    const size = powerup.size * pulse;
    
    ctx.save();
    ctx.translate(powerup.x, powerup.y);
    
    // Pulsing border
    ctx.strokeStyle = powerup.color;
    ctx.lineWidth = 3;
    ctx.shadowBlur = 20;
    ctx.shadowColor = powerup.color;
    
    ctx.beginPath();
    
    switch (powerup.shape) {
      case 'heart':
        // Heart shape
        ctx.fillStyle = powerup.color;
        ctx.moveTo(0, -size * 0.3);
        ctx.bezierCurveTo(-size * 0.6, -size * 0.8, -size, -size * 0.3, 0, size * 0.5);
        ctx.bezierCurveTo(size, -size * 0.3, size * 0.6, -size * 0.8, 0, -size * 0.3);
        ctx.fill();
        ctx.stroke();
        break;
        
      case 'coin':
        // Gold coin with 2X
        ctx.fillStyle = powerup.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.9, size * 0.75, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Inner circle
        ctx.strokeStyle = '#FFA500';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.65, size * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        // 2X text
        ctx.fillStyle = '#8B4513';
        ctx.font = `bold ${size * 0.8}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('2X', 0, 0);
        break;
        
      case 'bomb':
        // Cartoon bomb
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Fuse
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(size * 0.5, -size * 0.5);
        ctx.lineTo(size * 0.7, -size * 0.9);
        ctx.stroke();
        // Spark
        ctx.fillStyle = '#FF4500';
        ctx.beginPath();
        ctx.arc(size * 0.7, -size * 0.9, size * 0.2 * pulse, 0, Math.PI * 2);
        ctx.fill();
        break;
        
      case 'magnet':
        // U-shaped horseshoe magnet
        ctx.lineWidth = size * 0.25;
        ctx.lineCap = 'round';
        
        // Left side (red)
        ctx.strokeStyle = '#FF0000';
        ctx.beginPath();
        ctx.arc(-size * 0.15, 0, size * 0.6, Math.PI * 0.7, Math.PI * 1.3);
        ctx.stroke();
        
        // Right side (blue)
        ctx.strokeStyle = '#0000FF';
        ctx.beginPath();
        ctx.arc(size * 0.15, 0, size * 0.6, -Math.PI * 0.3, Math.PI * 0.3);
        ctx.stroke();
        
        // Sparkle particles around magnet
        for (let i = 0; i < 4; i++) {
          const angle = (gameTime * 3 + i * Math.PI / 2) % (Math.PI * 2);
          const dist = size * 0.9;
          const sx = Math.cos(angle) * dist;
          const sy = Math.sin(angle) * dist;
          ctx.fillStyle = '#00CED1';
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#00CED1';
          ctx.beginPath();
          ctx.arc(sx, sy, size * 0.12 * pulse, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
        break;
    }
    
    ctx.shadowBlur = 0;
    ctx.restore();
  });
  
  // Draw melee arc visuals
  particles.filter(p => p.type === 'meleeArc').forEach(arc => {
    ctx.save();
    ctx.translate(arc.x, arc.y);
    ctx.rotate(arc.angle);
    
    ctx.globalAlpha = arc.alpha;
    
    // Create gradient for arc
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, arc.radius);
    gradient.addColorStop(0, arc.color);
    gradient.addColorStop(0.5, arc.color + '80');
    gradient.addColorStop(1, arc.color + '00');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, arc.radius, -arc.arcAngle / 2, arc.arcAngle / 2);
    ctx.closePath();
    ctx.fill();
    
    // Add slash effect
    if (arc.weaponId === 'sword') {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 0, arc.radius * 0.7, -arc.arcAngle / 3, arc.arcAngle / 3);
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else if (arc.weaponId === 'lightning') {
      // Lightning effect
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 15;
      ctx.shadowColor = arc.color;
      for (let i = 0; i < 3; i++) {
        const angle = -arc.arcAngle / 2 + (arc.arcAngle / 3) * i;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * arc.radius, Math.sin(angle) * arc.radius);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    } else if (arc.weaponId === 'firestaff') {
      // Flame particles
      for (let i = 0; i < 8; i++) {
        const angle = -arc.arcAngle / 2 + (arc.arcAngle * i / 8);
        const dist = arc.radius * (0.5 + Math.random() * 0.5);
        const px = Math.cos(angle) * dist;
        const py = Math.sin(angle) * dist;
        ctx.fillStyle = i % 2 === 0 ? '#FFD700' : '#FF4500';
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    ctx.globalAlpha = 1;
    ctx.restore();
  });
  
  // Draw enemies
  enemies.forEach(enemy => {
    // Stun visual effect
    if (enemy.stunned) {
      ctx.save();
      ctx.translate(enemy.x, enemy.y - enemy.size - 15);
      ctx.fillStyle = '#FFFF00';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.shadowBlur = 5;
      ctx.shadowColor = '#FFFF00';
      ctx.fillText('⭐', 0, 0);
      ctx.shadowBlur = 0;
      ctx.restore();
    }
    
    ctx.save();
    ctx.translate(enemy.x, enemy.y);
    
    // Darken if stunned
    if (enemy.stunned) {
      ctx.globalAlpha = 0.6;
    }
    
    const frozen = freezeActive;
    const stunFlashing = enemy.stunFlash && enemy.stunFlash > 0;
    
    switch (enemy.id) {
      case 'goblin':
        drawGoblin(ctx, enemy.size, frozen);
        break;
      case 'skeleton':
        drawSkeleton(ctx, enemy.size, frozen);
        break;
      case 'bat':
        drawBat(ctx, enemy.size, frozen, gameTime);
        break;
      case 'orc':
        drawOrc(ctx, enemy.size, frozen);
        break;
      case 'elite':
        drawElite(ctx, enemy.size, frozen, gameTime);
        break;
      default:
        // Fallback simple circle
        ctx.fillStyle = frozen ? '#87CEEB' : enemy.color;
        ctx.beginPath();
        ctx.arc(0, 0, enemy.size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    ctx.restore();
    
    // HP bar
    if (enemy.hp < enemy.maxHP) {
      const barWidth = enemy.size * 2;
      const barHeight = 4;
      const barX = enemy.x - barWidth / 2;
      const barY = enemy.y - enemy.size - 10;
      
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillRect(barX, barY, barWidth, barHeight);
      
      ctx.fillStyle = '#ff4444';
      const hpPercent = enemy.hp / enemy.maxHP;
      ctx.fillRect(barX, barY, barWidth * hpPercent, barHeight);
    }
  });
  
  // Draw boss
  if (boss && !boss.dead) {
    ctx.save();
    ctx.translate(boss.x, boss.y);
    drawBossDemon(ctx, boss.size, freezeActive, boss.flashTime > 0, gameTime);
    ctx.restore();
  }
  
  // Draw projectiles
  projectiles.forEach(proj => {
    ctx.fillStyle = proj.color;
    ctx.beginPath();
    ctx.arc(proj.x, proj.y, proj.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Glow for magic projectiles
    if (proj.type === 'magic') {
      ctx.shadowBlur = 15;
      ctx.shadowColor = proj.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  });
  
  // Draw orbital weapons with unique visuals
  weapons.forEach(weapon => {
    if (weapon.type === 'orbital') {
      const count = weapon.projectileCount + player.projectileCount + player.orbitalCount;
      const radius = weapon.orbitRadius || 60;
      
      for (let i = 0; i < count; i++) {
        const angle = weapon.angle + (i / count) * Math.PI * 2;
        const x = player.x + Math.cos(angle) * radius;
        const y = player.y + Math.sin(angle) * radius;
        
        ctx.save();
        ctx.translate(x, y);
        
        // Draw based on weapon type
        if (weapon.id === 'sawblade') {
          // Spinning saw blade
          ctx.rotate(weapon.angle * 3);
          ctx.fillStyle = weapon.color;
          ctx.beginPath();
          for (let j = 0; j < 8; j++) {
            const a = (j / 8) * Math.PI * 2;
            const r = j % 2 === 0 ? 12 : 8;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (j === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#888';
          ctx.lineWidth = 2;
          ctx.stroke();
          // Center hole
          ctx.fillStyle = '#444';
          ctx.beginPath();
          ctx.arc(0, 0, 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (weapon.id === 'spikeball') {
          // Spiked ball
          ctx.fillStyle = weapon.color;
          ctx.beginPath();
          ctx.arc(0, 0, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#1C2833';
          ctx.lineWidth = 2;
          ctx.stroke();
          // Spikes
          ctx.fillStyle = '#778899';
          for (let s = 0; s < 6; s++) {
            const sa = (s / 6) * Math.PI * 2 + gameTime * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(sa) * 6, Math.sin(sa) * 6);
            ctx.lineTo(Math.cos(sa) * 14, Math.sin(sa) * 14);
            ctx.lineTo(Math.cos(sa + 0.3) * 6, Math.sin(sa + 0.3) * 6);
            ctx.closePath();
            ctx.fill();
          }
        } else if (weapon.id === 'fireballorb') {
          // Fireball orb with particles
          const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 12);
          gradient.addColorStop(0, '#FFFF00');
          gradient.addColorStop(0.5, '#FF4500');
          gradient.addColorStop(1, '#8B0000');
          ctx.fillStyle = gradient;
          ctx.shadowBlur = 15;
          ctx.shadowColor = '#FF4500';
          ctx.beginPath();
          ctx.arc(0, 0, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          // Flame trail
          for (let t = 1; t <= 2; t++) {
            const ta = angle + Math.PI;
            const tx = Math.cos(ta) * t * 8;
            const ty = Math.sin(ta) * t * 8;
            ctx.fillStyle = `rgba(255, 69, 0, ${0.5 - t * 0.2})`;
            ctx.beginPath();
            ctx.arc(tx, ty, 8 - t * 2, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Default axe or other orbital
          ctx.fillStyle = weapon.color;
          ctx.beginPath();
          ctx.arc(0, 0, 10, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();
      }
    }
  });
  
  // Draw player with enhanced visuals
  const pulsePhase = gameTime * 2;
  const pulseScale = 1 + Math.sin(pulsePhase) * 0.1;
  
  // Draw shadow trail
  ctx.fillStyle = 'rgba(0, 20, 60, 0.3)';
  ctx.beginPath();
  ctx.arc(player.x + 3, player.y + 3, player.size * 1.1, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw pulsing aura
  const auraSize = player.size + 15 + Math.sin(pulsePhase) * 5;
  const auraGradient = ctx.createRadialGradient(player.x, player.y, player.size, player.x, player.y, auraSize);
  auraGradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
  auraGradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.2)');
  auraGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = auraGradient;
  ctx.beginPath();
  ctx.arc(player.x, player.y, auraSize, 0, Math.PI * 2);
  ctx.fill();
  
  // Invulnerability flash
  if (player.invulnerable && Math.floor(gameTime * 10) % 2 === 0) {
    ctx.globalAlpha = 0.5;
  }
  
  // Main player body
  if (player.damageTaken) {
    ctx.fillStyle = '#ff4444';
  } else {
    ctx.fillStyle = player.color;
  }
  
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.size * pulseScale, 0, Math.PI * 2);
  ctx.fill();
  
  // Gold outline
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 4;
  ctx.stroke();
  
  // Inner glow
  ctx.shadowBlur = 15;
  ctx.shadowColor = '#FFD700';
  ctx.stroke();
  ctx.shadowBlur = 0;
  
  // Center diamond glyph
  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✦', player.x, player.y);
  
  ctx.globalAlpha = 1;
  
  // XP Doubler visualization
  if (xpDoublerActive) {
    ctx.save();
    ctx.globalAlpha = 0.6 + Math.sin(gameTime * 3) * 0.4;
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.strokeText('2X', player.x, player.y - player.size - 25);
    ctx.fillText('2X', player.x, player.y - player.size - 25);
    ctx.restore();
  }
  
  // Draw particles
  particles.forEach(particle => {
    ctx.globalAlpha = particle.alpha;
    ctx.fillStyle = particle.color;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  
  // Draw damage numbers
  damageNumbers.forEach(num => {
    ctx.globalAlpha = num.lifetime;
    ctx.fillStyle = num.isCrit ? '#FFD700' : '#ffffff';
    ctx.font = `${num.isCrit ? '24' : '16'}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText(num.damage, num.x, num.y);
    if (num.isCrit) {
      ctx.font = '12px Arial';
      ctx.fillText('CRIT!', num.x, num.y - 20);
    }
  });
  ctx.globalAlpha = 1;
  
  // Draw floating texts
  floatingTexts.forEach(text => {
    ctx.globalAlpha = text.alpha;
    ctx.fillStyle = text.color;
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.lineWidth = 3;
    ctx.strokeText(text.text, text.x, text.y);
    ctx.fillText(text.text, text.x, text.y);
  });
  ctx.globalAlpha = 1;
  
  ctx.restore();
}

// Enemy Drawing Functions
function drawGoblin(ctx, size, frozen) {
  // Small green humanoid
  const baseColor = frozen ? '#87CEEB' : '#00FF00';
  const darkColor = frozen ? '#6495ED' : '#008800';
  
  // Body (square-ish)
  ctx.fillStyle = baseColor;
  ctx.fillRect(-size * 0.4, -size * 0.2, size * 0.8, size * 0.8);
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 2;
  ctx.strokeRect(-size * 0.4, -size * 0.2, size * 0.8, size * 0.8);
  
  // Head (circle)
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.arc(0, -size * 0.5, size * 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  
  // Pointy ears
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.moveTo(-size * 0.4, -size * 0.5);
  ctx.lineTo(-size * 0.6, -size * 0.7);
  ctx.lineTo(-size * 0.35, -size * 0.6);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(size * 0.4, -size * 0.5);
  ctx.lineTo(size * 0.6, -size * 0.7);
  ctx.lineTo(size * 0.35, -size * 0.6);
  ctx.fill();
  ctx.stroke();
  
  // Angry eyes
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.arc(-size * 0.15, -size * 0.5, size * 0.08, 0, Math.PI * 2);
  ctx.arc(size * 0.15, -size * 0.5, size * 0.08, 0, Math.PI * 2);
  ctx.fill();
  
  // Frown
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -size * 0.3, size * 0.15, 0.2, Math.PI - 0.2);
  ctx.stroke();
  
  // Arms
  ctx.fillStyle = baseColor;
  ctx.fillRect(-size * 0.6, 0, size * 0.15, size * 0.5);
  ctx.fillRect(size * 0.45, 0, size * 0.15, size * 0.5);
  ctx.strokeRect(-size * 0.6, 0, size * 0.15, size * 0.5);
  ctx.strokeRect(size * 0.45, 0, size * 0.15, size * 0.5);
}

function drawSkeleton(ctx, size, frozen) {
  // Bone-white skeleton
  const baseColor = frozen ? '#87CEEB' : '#FFFFFF';
  const darkColor = frozen ? '#4682B4' : '#CCCCCC';
  
  // Body (spine)
  ctx.fillStyle = baseColor;
  ctx.fillRect(-size * 0.15, -size * 0.3, size * 0.3, size * 0.9);
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 2;
  ctx.strokeRect(-size * 0.15, -size * 0.3, size * 0.3, size * 0.9);
  
  // Ribs
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const y = -size * 0.1 + i * size * 0.2;
    ctx.beginPath();
    ctx.moveTo(-size * 0.15, y);
    ctx.lineTo(-size * 0.4, y + size * 0.05);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.15, y);
    ctx.lineTo(size * 0.4, y + size * 0.05);
    ctx.stroke();
  }
  
  // Skull head
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.arc(0, -size * 0.6, size * 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  
  // Eye sockets (dark)
  ctx.fillStyle = frozen ? '#000080' : '#000000';
  ctx.beginPath();
  ctx.arc(-size * 0.15, -size * 0.65, size * 0.12, 0, Math.PI * 2);
  ctx.arc(size * 0.15, -size * 0.65, size * 0.12, 0, Math.PI * 2);
  ctx.fill();
  
  // Glowing eyes inside sockets
  ctx.fillStyle = frozen ? '#00FFFF' : '#FF0000';
  ctx.beginPath();
  ctx.arc(-size * 0.15, -size * 0.65, size * 0.06, 0, Math.PI * 2);
  ctx.arc(size * 0.15, -size * 0.65, size * 0.06, 0, Math.PI * 2);
  ctx.fill();
  
  // Bony arms
  ctx.strokeStyle = baseColor;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-size * 0.15, -size * 0.2);
  ctx.lineTo(-size * 0.5, size * 0.2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(size * 0.15, -size * 0.2);
  ctx.lineTo(size * 0.5, size * 0.2);
  ctx.stroke();
}

function drawBat(ctx, size, frozen, time) {
  // Flying bat with flapping wings
  const baseColor = frozen ? '#87CEEB' : '#8B008B';
  const darkColor = frozen ? '#4682B4' : '#4B0082';
  
  const flapPhase = Math.sin(time * 10) * 0.3;
  
  // Body (small oval)
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.3, size * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 2;
  ctx.stroke();
  
  // Wings
  ctx.fillStyle = baseColor;
  
  // Left wing
  ctx.beginPath();
  ctx.moveTo(-size * 0.2, 0);
  ctx.quadraticCurveTo(-size * 0.6, -size * 0.4 + flapPhase, -size * 0.8, -size * 0.2);
  ctx.quadraticCurveTo(-size * 0.7, size * 0.1, -size * 0.3, size * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  // Right wing
  ctx.beginPath();
  ctx.moveTo(size * 0.2, 0);
  ctx.quadraticCurveTo(size * 0.6, -size * 0.4 + flapPhase, size * 0.8, -size * 0.2);
  ctx.quadraticCurveTo(size * 0.7, size * 0.1, size * 0.3, size * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  // Head (small circle on body)
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.arc(0, -size * 0.3, size * 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  
  // Pointy ears
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.moveTo(-size * 0.2, -size * 0.4);
  ctx.lineTo(-size * 0.25, -size * 0.6);
  ctx.lineTo(-size * 0.15, -size * 0.45);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(size * 0.2, -size * 0.4);
  ctx.lineTo(size * 0.25, -size * 0.6);
  ctx.lineTo(size * 0.15, -size * 0.45);
  ctx.fill();
  ctx.stroke();
  
  // Glowing red eyes
  ctx.fillStyle = frozen ? '#00FFFF' : '#FF0000';
  ctx.shadowBlur = 5;
  ctx.shadowColor = frozen ? '#00FFFF' : '#FF0000';
  ctx.beginPath();
  ctx.arc(-size * 0.1, -size * 0.3, size * 0.08, 0, Math.PI * 2);
  ctx.arc(size * 0.1, -size * 0.3, size * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
}

function drawOrc(ctx, size, frozen) {
  // Large muscular orc
  const baseColor = frozen ? '#87CEEB' : '#8B0000';
  const darkColor = frozen ? '#4682B4' : '#4B0000';
  
  // Large body
  ctx.fillStyle = baseColor;
  ctx.fillRect(-size * 0.5, -size * 0.2, size, size * 1.1);
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(-size * 0.5, -size * 0.2, size, size * 1.1);
  
  // Big head
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.arc(0, -size * 0.5, size * 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  
  // Tusks
  ctx.fillStyle = frozen ? '#E0FFFF' : '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-size * 0.25, -size * 0.3);
  ctx.lineTo(-size * 0.3, -size * 0.05);
  ctx.lineTo(-size * 0.2, -size * 0.25);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#CCCCCC';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(size * 0.25, -size * 0.3);
  ctx.lineTo(size * 0.3, -size * 0.05);
  ctx.lineTo(size * 0.2, -size * 0.25);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  // Angry eyes with thick brows
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.arc(-size * 0.15, -size * 0.55, size * 0.1, 0, Math.PI * 2);
  ctx.arc(size * 0.15, -size * 0.55, size * 0.1, 0, Math.PI * 2);
  ctx.fill();
  
  // Thick eyebrows
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-size * 0.28, -size * 0.65);
  ctx.lineTo(-size * 0.05, -size * 0.68);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(size * 0.28, -size * 0.65);
  ctx.lineTo(size * 0.05, -size * 0.68);
  ctx.stroke();
  
  // Bulky arms
  ctx.fillStyle = baseColor;
  ctx.fillRect(-size * 0.75, 0, size * 0.25, size * 0.7);
  ctx.fillRect(size * 0.5, 0, size * 0.25, size * 0.7);
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(-size * 0.75, 0, size * 0.25, size * 0.7);
  ctx.strokeRect(size * 0.5, 0, size * 0.25, size * 0.7);
}

function getWeaponIcon(weaponId) {
  const icons = {
    revolver: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M10 30 L25 25 L40 25 L45 22 L50 22 L50 28 L45 28 L40 25 L25 30 L10 35 Z" fill="#FFD700" stroke="#000" stroke-width="2"/><circle cx="48" cy="25" r="3" fill="#333"/><rect x="8" y="28" width="8" height="6" rx="2" fill="#8B4513"/></svg>',
    sword: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M15 45 L20 40 L40 20 L45 15 L50 20 L45 25 L25 45 L20 50 Z" fill="#C0C0C0" stroke="#000" stroke-width="2"/><path d="M43 17 L47 21 L45 23 L41 19 Z" fill="#FFD700"/><rect x="12" y="42" width="10" height="4" rx="1" fill="#8B4513" transform="rotate(-45 17 44)"/></svg>',
    lightning: '<svg width="60" height="60" viewBox="0 0 60 60"><rect x="28" y="10" width="4" height="25" fill="#8B4513"/><circle cx="30" cy="10" r="6" fill="#00BFFF"/><path d="M35 20 L30 30 L33 30 L28 45 L32 32 L28 32 Z" fill="#00BFFF" stroke="#FFF" stroke-width="1"/></svg>',
    bow: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M15 10 Q10 30 15 50" fill="none" stroke="#8B4513" stroke-width="3"/><path d="M15 15 L15 45" stroke="#DDD" stroke-width="1"/><path d="M20 30 L45 30" stroke="#8B4513" stroke-width="2"/><path d="M43 28 L50 30 L43 32 Z" fill="#666"/></svg>',
    firestaff: '<svg width="60" height="60" viewBox="0 0 60 60"><rect x="28" y="15" width="4" height="30" fill="#8B4513"/><circle cx="30" cy="12" r="8" fill="#FF4500"/><path d="M30 8 L27 12 L30 18 L33 12 Z" fill="#FFD700"/><circle cx="30" cy="12" r="4" fill="#FFFF00"/></svg>',
    axe: '<svg width="60" height="60" viewBox="0 0 60 60"><rect x="28" y="20" width="4" height="28" fill="#8B4513"/><path d="M20 18 L30 12 L40 18 L38 25 L30 22 L22 25 Z" fill="#696969" stroke="#000" stroke-width="2"/><path d="M20 32 L30 38 L40 32 L38 25 L30 28 L22 25 Z" fill="#696969" stroke="#000" stroke-width="2"/></svg>',
    uzi: '<svg width="60" height="60" viewBox="0 0 60 60"><rect x="15" y="22" width="30" height="8" rx="2" fill="#3434fc" stroke="#000" stroke-width="2"/><rect x="38" y="20" width="8" height="12" rx="1" fill="#2424cc"/><rect x="12" y="28" width="10" height="6" rx="2" fill="#1a1a88"/><circle cx="43" cy="26" r="2" fill="#000"/></svg>',
    ak47: '<svg width="60" height="60" viewBox="0 0 60 60"><rect x="15" y="23" width="32" height="7" rx="1" fill="#6b4920" stroke="#000" stroke-width="2"/><rect x="40" y="20" width="6" height="13" rx="1" fill="#5a3a15"/><rect x="12" y="28" width="8" height="8" rx="1" fill="#4a2a10"/><path d="M20 26 L20 30 L25 28 Z" fill="#8B4513"/></svg>',
    sawblade: '<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="20" fill="#C0C0C0" stroke="#666" stroke-width="2"/><circle cx="30" cy="30" r="8" fill="#888"/><path d="M30 10 L32 18 L28 18 Z M50 30 L42 32 L42 28 Z M30 50 L28 42 L32 42 Z M10 30 L18 28 L18 32 Z" fill="#666"/><path d="M40 15 L38 20 L35 17 Z M45 40 L42 38 L43 35 Z M20 45 L22 40 L25 43 Z M15 20 L18 22 L17 25 Z" fill="#666"/><circle cx="30" cy="30" r="4" fill="#444"/></svg>',
    spikeball: '<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="15" fill="#2F4F4F" stroke="#000" stroke-width="2"/><path d="M30 10 L32 20 L28 20 Z M50 30 L40 32 L40 28 Z M30 50 L28 40 L32 40 Z M10 30 L20 28 L20 32 Z" fill="#778899"/><path d="M42 18 L36 24 L38 26 Z M42 42 L38 34 L36 36 Z M18 42 L24 36 L22 34 Z M18 18 L22 26 L24 24 Z" fill="#778899"/><circle cx="30" cy="30" r="10" fill="#1C2833"/></svg>',
    fireballorb: '<svg width="60" height="60" viewBox="0 0 60 60"><defs><radialGradient id="fireGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:#FFFF00;stop-opacity:1" /><stop offset="50%" style="stop-color:#FF4500;stop-opacity:1" /><stop offset="100%" style="stop-color:#8B0000;stop-opacity:0.8" /></radialGradient></defs><circle cx="30" cy="30" r="18" fill="url(#fireGrad)"/><path d="M30 15 L28 20 L30 25 L32 20 Z" fill="#FFD700" opacity="0.8"/><path d="M38 22 L35 25 L38 28 L40 25 Z" fill="#FFD700" opacity="0.7"/><path d="M22 22 L20 25 L22 28 L25 25 Z" fill="#FFD700" opacity="0.7"/><circle cx="30" cy="30" r="10" fill="#FFFF00" opacity="0.6"/></svg>'
  };
  return icons[weaponId] || '<div style="font-size:48px">🔫</div>';
}

function getUpgradeIcon(upgradeId) {
  const icons = {
    damage: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M25 45 L30 40 L40 30 L45 25 L40 20 L30 30 L20 40 L15 45 L20 50 Z" fill="#C0C0C0" stroke="#000" stroke-width="2"/><circle cx="35" cy="30" r="8" fill="#FF4500" opacity="0.7"/><path d="M32 27 L35 30 L38 27 M35 30 L35 33" stroke="#FFD700" stroke-width="2" fill="none"/></svg>',
    attackSpeed: '<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="18" fill="none" stroke="#4169E1" stroke-width="3"/><path d="M30 30 L30 18" stroke="#4169E1" stroke-width="2"/><path d="M30 30 L38 26" stroke="#4169E1" stroke-width="2"/><path d="M42 25 L48 22 L45 28 Z" fill="#FFD700"/><path d="M42 35 L48 38 L45 32 Z" fill="#FFD700"/></svg>',
    projectiles: '<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="20" cy="30" r="5" fill="#FFD700" stroke="#000" stroke-width="2"/><circle cx="30" cy="20" r="5" fill="#FFD700" stroke="#000" stroke-width="2"/><circle cx="30" cy="40" r="5" fill="#FFD700" stroke="#000" stroke-width="2"/><circle cx="40" cy="30" r="5" fill="#FFD700" stroke="#000" stroke-width="2"/><path d="M18 28 L12 25" stroke="#FF4500" stroke-width="2"/><path d="M28 18 L25 12" stroke="#FF4500" stroke-width="2"/><path d="M28 42 L25 48" stroke="#FF4500" stroke-width="2"/><path d="M42 28 L48 25" stroke="#FF4500" stroke-width="2"/></svg>',
    crit: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M30 10 L35 25 L50 28 L38 38 L42 53 L30 45 L18 53 L22 38 L10 28 L25 25 Z" fill="#FFD700" stroke="#FFA500" stroke-width="2"/><circle cx="30" cy="30" r="8" fill="#FF4500"/><path d="M28 28 L32 32 M32 28 L28 32" stroke="#FFF" stroke-width="2"/></svg>',
    critDamage: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M30 10 L33 25 L28 40 L25 45 L30 50 L35 45 L32 40 L37 25 Z" fill="#FFFF00" stroke="#FFA500" stroke-width="2"/><circle cx="30" cy="35" r="10" fill="#FF0000" opacity="0.6"/><path d="M30 32 L30 38 M27 35 L33 35" stroke="#FFF" stroke-width="2"/></svg>',
    health: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M30 50 L15 35 Q10 25 15 18 Q20 12 27 15 L30 17 L33 15 Q40 12 45 18 Q50 25 45 35 Z" fill="#FF1493" stroke="#C71585" stroke-width="2"/><path d="M30 25 L30 35 M25 30 L35 30" stroke="#FFF" stroke-width="3"/></svg>',
    speed: '<svg width="60" height="60" viewBox="0 0 60 60"><defs><linearGradient id="shoeGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#00CED1;stop-opacity:1" /><stop offset="100%" style="stop-color:#4169E1;stop-opacity:1" /></linearGradient></defs><ellipse cx="25" cy="35" rx="18" ry="12" fill="url(#shoeGrad)" stroke="#000" stroke-width="2"/><path d="M10 35 L15 32 L20 35 L18 38 L12 38 Z" fill="#333"/><rect x="35" y="30" width="3" height="10" rx="1" fill="#00CED1" opacity="0.5"/><rect x="40" y="28" width="3" height="12" rx="1" fill="#00CED1" opacity="0.4"/><rect x="45" y="26" width="3" height="14" rx="1" fill="#00CED1" opacity="0.3"/><path d="M50 30 L55 28 L53 32 Z" fill="#00CED1" opacity="0.5"/></svg>',
    pickup: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M20 15 L25 10 L30 12 L35 10 L40 15 L40 25 L35 30 L30 28 L25 30 L20 25 Z" fill="#00CED1" stroke="#008B8B" stroke-width="2"/><circle cx="25" cy="35" r="4" fill="#00FF88"/><circle cx="30" cy="40" r="4" fill="#00FF88"/><circle cx="35" cy="35" r="4" fill="#00FF88"/><path d="M25 32 L30 18 M35 32 L30 18" stroke="#00CED1" stroke-width="2"/></svg>',
    xp: '<svg width="60" height="60" viewBox="0 0 60 60"><rect x="15" y="15" width="30" height="35" rx="2" fill="#8B4513" stroke="#000" stroke-width="2"/><rect x="18" y="18" width="24" height="29" fill="#DEB887"/><path d="M22 25 L28 32 L22 39 M32 25 L38 39" stroke="#4169E1" stroke-width="2" fill="none"/><path d="M25 45 L30 40 L35 45" fill="#FFD700"/></svg>',
    lifesteal: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M30 50 L15 35 Q10 25 15 18 Q20 12 27 15 L30 17 L33 15 Q40 12 45 18 Q50 25 45 35 Z" fill="#DC143C" stroke="#8B0000" stroke-width="2"/><path d="M25 22 L22 28 L28 25 L25 22 M35 22 L32 28 L38 25 L35 22" fill="#FFF"/><path d="M27 32 L30 38 L33 32" stroke="#FFF" stroke-width="2" fill="none"/></svg>',
    armor: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M30 10 L15 18 L15 32 Q15 45 30 50 Q45 45 45 32 L45 18 Z" fill="#4682B4" stroke="#000" stroke-width="2"/><path d="M30 15 L20 21 L20 32 Q20 42 30 46 Q40 42 40 32 L40 21 Z" fill="#87CEEB"/><path d="M25 28 L28 32 L35 23" stroke="#FFD700" stroke-width="3" fill="none"/></svg>',
    pierce: '<svg width="60" height="60" viewBox="0 0 60 60"><path d="M10 30 L35 30 L40 28 L50 30 L40 32 L35 30 L10 30" fill="#8B4513" stroke="#000" stroke-width="2"/><path d="M48 28 L55 30 L48 32 Z" fill="#C0C0C0" stroke="#000" stroke-width="1"/><circle cx="20" cy="30" r="6" fill="#FF6347" opacity="0.7"/><circle cx="30" cy="30" r="6" fill="#FF6347" opacity="0.7"/><path d="M35 30 L50 30" stroke="#FFD700" stroke-width="2" stroke-dasharray="2,2"/></svg>',
    bounce: '<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="15" cy="40" r="5" fill="#FFD700" stroke="#000" stroke-width="2"/><path d="M20 38 Q30 20 40 38" stroke="#4169E1" stroke-width="3" fill="none" stroke-dasharray="3,3"/><circle cx="40" cy="40" r="5" fill="#FFD700" stroke="#000" stroke-width="2"/><path d="M12 42 L8 46" stroke="#4169E1" stroke-width="2"/><path d="M43 38 L47 34" stroke="#4169E1" stroke-width="2"/><path d="M30 20 L30 15 L28 17 L32 17 L30 15" fill="#FF4500"/></svg>',
    size: '<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="8" fill="#4169E1" stroke="#000" stroke-width="2"/><circle cx="30" cy="30" r="15" fill="none" stroke="#4169E1" stroke-width="2" stroke-dasharray="3,3"/><path d="M15 30 L10 30 L12 28 L12 32 Z" fill="#FFD700"/><path d="M45 30 L50 30 L48 28 L48 32 Z" fill="#FFD700"/><path d="M30 15 L30 10 L28 12 L32 12 Z" fill="#FFD700"/><path d="M30 45 L30 50 L28 48 L32 48 Z" fill="#FFD700"/></svg>',
    orbitalCount: '<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="8" fill="#4169E1" stroke="#000" stroke-width="2"/><circle cx="30" cy="15" r="5" fill="#FFD700" stroke="#000" stroke-width="1.5"/><circle cx="45" cy="30" r="5" fill="#FFD700" stroke="#000" stroke-width="1.5"/><circle cx="30" cy="45" r="5" fill="#FFD700" stroke="#000" stroke-width="1.5"/><circle cx="15" cy="30" r="5" fill="#FFD700" stroke="#000" stroke-width="1.5"/><path d="M30 22 Q22 22 22 30" fill="none" stroke="#00CED1" stroke-width="1.5" stroke-dasharray="2,2"/><path d="M38 30 Q38 38 30 38" fill="none" stroke="#00CED1" stroke-width="1.5" stroke-dasharray="2,2"/><text x="30" y="33" font-size="10" fill="#FFF" text-anchor="middle">+1</text></svg>',
    orbitalSpeed: '<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="8" fill="#4169E1" stroke="#000" stroke-width="2"/><circle cx="30" cy="12" r="4" fill="#FF4500"/><path d="M30 20 Q45 25 42 38" fill="none" stroke="#FF4500" stroke-width="2"/><path d="M40 36 L42 38 L44 35 Z" fill="#FF4500"/><path d="M48 22 L52 20 L50 25 Z" fill="#FFD700"/><path d="M48 30 L52 28 L50 33 Z" fill="#FFD700"/><path d="M48 38 L52 36 L50 41 Z" fill="#FFD700"/></svg>',
    orbitalDamage: '<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="8" fill="#4169E1" stroke="#000" stroke-width="2"/><circle cx="15" cy="25" r="6" fill="#C0C0C0" stroke="#000" stroke-width="1.5"/><circle cx="45" cy="35" r="6" fill="#C0C0C0" stroke="#000" stroke-width="1.5"/><path d="M18 22 L22 18 L24 22 L20 20 Z" fill="#FF0000"/><path d="M42 32 L38 36 L36 32 L40 34 Z" fill="#FF0000"/><path d="M22 28 L28 28 L25 23 Z" fill="#FFD700"/><path d="M38 32 L32 32 L35 37 Z" fill="#FFD700"/></svg>'
  };
  return icons[upgradeId] || '<div style="font-size:48px">' + UPGRADES_DATA.find(u => u.id === upgradeId).icon + '</div>';
}

function saveToLeaderboard(entry) {
  leaderboard.push(entry);
  leaderboard.sort((a, b) => b.survivalTime - a.survivalTime);
  if (leaderboard.length > 10) {
    leaderboard = leaderboard.slice(0, 10);
  }
}

function loadLeaderboard() {
  // Leaderboard is stored in memory only (can't use localStorage in sandbox)
  // Initialize with empty array
  leaderboard = [];
}

function displayMainMenuLeaderboard() {
  const tbody = document.getElementById('mainMenuLeaderboardBody');
  tbody.innerHTML = '';
  
  const topEntries = leaderboard.slice(0, 5);
  
  if (topEntries.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: var(--color-text-secondary); padding: 20px;">No runs yet. Start playing to set records!</td></tr>';
    return;
  }
  
  topEntries.forEach((entry, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${entry.name}</td>
      <td>${entry.timeString}</td>
      <td>Lv.${entry.level} | ${entry.enemiesKilled} kills</td>
    `;
    tbody.appendChild(row);
  });
}

function displayGameOverLeaderboard() {
  const tbody = document.getElementById('gameOverLeaderboardBody');
  tbody.innerHTML = '';
  
  const currentTime = gameTime;
  
  leaderboard.forEach((entry, index) => {
    const row = document.createElement('tr');
    const isCurrentRun = Math.abs(entry.survivalTime - currentTime) < 0.1;
    if (isCurrentRun) {
      row.className = 'current-run';
    }
    
    const bossStatus = entry.bossDefeated ? '✓ Boss' : '✗ Boss';
    
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${entry.name}</td>
      <td>${entry.timeString}</td>
      <td>Lv.${entry.level}</td>
      <td>${entry.enemiesKilled}</td>
      <td>${bossStatus}</td>
    `;
    tbody.appendChild(row);
  });
}

function drawBossDemon(ctx, size, frozen, flashing, time) {
  // Massive demon boss
  const baseColor = frozen ? '#87CEEB' : (flashing ? '#FF0000' : '#4B0082');
  const darkColor = frozen ? '#4682B4' : (flashing ? '#8B0000' : '#1a001a');
  
  // Pulsing red aura
  const auraPulse = 1 + Math.sin(time * 2) * 0.15;
  const auraGradient = ctx.createRadialGradient(0, 0, size * 0.7, 0, 0, size * auraPulse * 1.3);
  auraGradient.addColorStop(0, 'rgba(139, 0, 139, 0)');
  auraGradient.addColorStop(0.7, flashing ? 'rgba(255, 0, 0, 0.4)' : 'rgba(139, 0, 139, 0.3)');
  auraGradient.addColorStop(1, 'rgba(139, 0, 139, 0)');
  ctx.fillStyle = auraGradient;
  ctx.beginPath();
  ctx.arc(0, 0, size * auraPulse * 1.3, 0, Math.PI * 2);
  ctx.fill();
  
  // Shadow underneath
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.beginPath();
  ctx.ellipse(0, size * 0.9, size * 0.8, size * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Main body (large, muscular)
  ctx.fillStyle = baseColor;
  ctx.fillRect(-size * 0.6, -size * 0.3, size * 1.2, size * 1.3);
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(-size * 0.6, -size * 0.3, size * 1.2, size * 1.3);
  
  // Gradient shading on body
  const bodyGradient = ctx.createLinearGradient(-size * 0.6, -size * 0.3, size * 0.6, size);
  bodyGradient.addColorStop(0, baseColor);
  bodyGradient.addColorStop(1, darkColor);
  ctx.fillStyle = bodyGradient;
  ctx.fillRect(-size * 0.6, -size * 0.3, size * 1.2, size * 1.3);
  
  // Head
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.arc(0, -size * 0.6, size * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 4;
  ctx.stroke();
  
  // Curved horns
  ctx.strokeStyle = frozen ? '#E0FFFF' : '#8B0000';
  ctx.fillStyle = frozen ? '#E0FFFF' : '#8B0000';
  ctx.lineWidth = 5;
  
  // Left horn
  ctx.beginPath();
  ctx.moveTo(-size * 0.35, -size * 0.85);
  ctx.quadraticCurveTo(-size * 0.6, -size * 1.2, -size * 0.5, -size * 1.4);
  ctx.lineTo(-size * 0.45, -size * 1.35);
  ctx.quadraticCurveTo(-size * 0.55, -size * 1.15, -size * 0.32, -size * 0.82);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  // Right horn
  ctx.beginPath();
  ctx.moveTo(size * 0.35, -size * 0.85);
  ctx.quadraticCurveTo(size * 0.6, -size * 1.2, size * 0.5, -size * 1.4);
  ctx.lineTo(size * 0.45, -size * 1.35);
  ctx.quadraticCurveTo(size * 0.55, -size * 1.15, size * 0.32, -size * 0.82);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  // Glowing red eyes
  ctx.fillStyle = frozen ? '#00FFFF' : (flashing ? '#FFFF00' : '#FF0000');
  ctx.shadowBlur = 20;
  ctx.shadowColor = frozen ? '#00FFFF' : '#FF0000';
  ctx.beginPath();
  ctx.arc(-size * 0.2, -size * 0.65, size * 0.12, 0, Math.PI * 2);
  ctx.arc(size * 0.2, -size * 0.65, size * 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  
  // Evil grin
  ctx.strokeStyle = frozen ? '#000080' : '#000000';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -size * 0.45, size * 0.25, 0.2, Math.PI - 0.2);
  ctx.stroke();
  
  // Teeth
  ctx.fillStyle = frozen ? '#E0FFFF' : '#FFFFFF';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * size * 0.12 - size * 0.05, -size * 0.3);
    ctx.lineTo(i * size * 0.12, -size * 0.4);
    ctx.lineTo(i * size * 0.12 + size * 0.05, -size * 0.3);
    ctx.closePath();
    ctx.fill();
  }
  
  // Massive arms
  ctx.fillStyle = baseColor;
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 4;
  
  ctx.fillRect(-size * 0.95, -size * 0.1, size * 0.35, size * 0.9);
  ctx.strokeRect(-size * 0.95, -size * 0.1, size * 0.35, size * 0.9);
  ctx.fillRect(size * 0.6, -size * 0.1, size * 0.35, size * 0.9);
  ctx.strokeRect(size * 0.6, -size * 0.1, size * 0.35, size * 0.9);
  
  // Claws
  ctx.fillStyle = frozen ? '#E0FFFF' : '#8B0000';
  for (let i = 0; i < 3; i++) {
    // Left hand claws
    ctx.beginPath();
    ctx.moveTo(-size * 0.95 + i * size * 0.12, size * 0.8);
    ctx.lineTo(-size * 0.92 + i * size * 0.12, size * 1.0);
    ctx.lineTo(-size * 0.89 + i * size * 0.12, size * 0.8);
    ctx.closePath();
    ctx.fill();
    
    // Right hand claws
    ctx.beginPath();
    ctx.moveTo(size * 0.6 + i * size * 0.12, size * 0.8);
    ctx.lineTo(size * 0.63 + i * size * 0.12, size * 1.0);
    ctx.lineTo(size * 0.66 + i * size * 0.12, size * 0.8);
    ctx.closePath();
    ctx.fill();
  }
}

function drawElite(ctx, size, frozen, time) {
  // Elite with golden crown and aura
  const baseColor = frozen ? '#87CEEB' : '#FFD700';
  const darkColor = frozen ? '#4682B4' : '#DAA520';
  
  // Pulsing golden aura
  const auraPulse = 1 + Math.sin(time * 3) * 0.2;
  ctx.strokeStyle = baseColor;
  ctx.lineWidth = 3;
  ctx.shadowBlur = 20;
  ctx.shadowColor = baseColor;
  ctx.beginPath();
  ctx.arc(0, 0, size * auraPulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  
  // Base body (using orc as template but golden)
  ctx.fillStyle = baseColor;
  ctx.fillRect(-size * 0.5, -size * 0.2, size, size * 1.1);
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(-size * 0.5, -size * 0.2, size, size * 1.1);
  
  // Head
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.arc(0, -size * 0.5, size * 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  
  // Crown on head
  ctx.fillStyle = '#FFD700';
  ctx.strokeStyle = '#FFA500';
  ctx.lineWidth = 2;
  
  // Crown base
  ctx.beginPath();
  ctx.moveTo(-size * 0.4, -size * 0.85);
  ctx.lineTo(-size * 0.35, -size * 0.75);
  ctx.lineTo(size * 0.35, -size * 0.75);
  ctx.lineTo(size * 0.4, -size * 0.85);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  // Crown points
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * size * 0.25 - size * 0.1, -size * 0.75);
    ctx.lineTo(i * size * 0.25, -size * 1.0);
    ctx.lineTo(i * size * 0.25 + size * 0.1, -size * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Gem on crown point
    ctx.fillStyle = '#FF00FF';
    ctx.beginPath();
    ctx.arc(i * size * 0.25, -size * 0.95, size * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFD700';
  }
  
  // Glowing eyes
  ctx.fillStyle = frozen ? '#00FFFF' : '#FF4500';
  ctx.shadowBlur = 10;
  ctx.shadowColor = frozen ? '#00FFFF' : '#FF4500';
  ctx.beginPath();
  ctx.arc(-size * 0.15, -size * 0.5, size * 0.1, 0, Math.PI * 2);
  ctx.arc(size * 0.15, -size * 0.5, size * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  
  // Sparkle particles around elite
  for (let i = 0; i < 3; i++) {
    const angle = time * 2 + i * (Math.PI * 2 / 3);
    const dist = size * 1.2;
    const sparkleX = Math.cos(angle) * dist;
    const sparkleY = Math.sin(angle) * dist;
    
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(sparkleX, sparkleY, size * 0.08, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Start the game
init();