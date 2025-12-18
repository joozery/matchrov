import React, { useState, useEffect, useRef } from 'react';
import { IoArrowBack, IoGameController, IoRefresh, IoTrophy, IoHeart, IoFlash, IoSkull } from 'react-icons/io5';

const PIXEL_FONT = "'Courier New', monospace";

// --- Sprites ---
const HERO_SPRITE = [
    [0, 0, 0, 1, 1, 1, 1, 0], [0, 0, 1, 1, 1, 1, 1, 1], [0, 0, 1, 2, 2, 1, 2, 1], [0, 0, 1, 2, 2, 2, 1, 1],
    [0, 1, 1, 1, 1, 1, 1, 0], [1, 1, 1, 1, 1, 1, 1, 1], [1, 0, 1, 1, 1, 1, 0, 1], [0, 0, 1, 0, 0, 1, 0, 0]
];
const SLIME_SPRITE = [
    [0, 0, 0, 1, 1, 0, 0, 0], [0, 0, 1, 1, 1, 1, 0, 0], [0, 1, 1, 1, 1, 1, 1, 0], [1, 1, 0, 1, 1, 0, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1], [0, 1, 1, 1, 1, 1, 1, 0]
];
const BOSS_SPRITE = [
    [0, 0, 1, 1, 1, 1, 0, 0], [0, 1, 1, 1, 1, 1, 1, 0], [1, 1, 3, 1, 1, 3, 1, 1], [1, 1, 3, 1, 1, 3, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 0, 1, 1, 0, 1, 1], [1, 1, 0, 0, 0, 0, 1, 1], [0, 1, 1, 1, 1, 1, 1, 0]
];

const MiniGame = ({ onBack }) => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [score, setScore] = useState(0);
    const [level, setLevel] = useState(1);
    const [hp, setHp] = useState(3);
    const [maxHp] = useState(3);
    const [gameOver, setGameOver] = useState(false);
    const [bossActive, setBossActive] = useState(false);

    // Skill Cooldowns (Visual Only, Logic in Ref)
    const [dashCd, setDashCd] = useState(0);
    const [ultCharge, setUltCharge] = useState(0); // 0-100

    const gameState = useRef({
        player: {
            x: 100, y: 100, size: 32, speed: 4, color: '#3b82f6', facingRight: true,
            invulnerableUntil: 0, flashTick: 0,
            isDashing: false, dashUntil: 0, dashCooldownUntil: 0,
            isAttacking: false, attackUntil: 0, attackCooldownUntil: 0
        },
        enemies: [],
        projectiles: [],
        particles: [],
        coins: [],
        keys: { w: false, a: false, s: false, d: false, space: false, j: false, k: false },
        lastTime: 0,
        boss: null
    });

    const mouseRef = useRef({ x: 0, y: 0, isDown: false, isRightClick: false });

    // --- INPUT PROXY STRATEGY ---
    const inputRef = useRef(null);

    useEffect(() => {
        // Global Key Store
        window.miniGameKeys = { w: false, a: false, s: false, d: false, space: false, j: false, k: false };

        const handleInputKey = (e, isDown) => {
            const k = (e.key || '').toLowerCase();
            const c = e.code || '';

            // Debug Log
            const debugEl = document.getElementById('debug-key-display');
            if (debugEl) debugEl.innerText = `${isDown ? 'DOWN' : 'UP'}: ${c}/${k}`;

            // Map Logic
            if (c === 'KeyW' || c === 'ArrowUp' || k === 'w' || k === 'ไ') window.miniGameKeys.w = isDown;
            if (c === 'KeyA' || c === 'ArrowLeft' || k === 'a' || k === 'ฟ') window.miniGameKeys.a = isDown;
            if (c === 'KeyS' || c === 'ArrowDown' || k === 's' || k === 'ห') window.miniGameKeys.s = isDown;
            if (c === 'KeyD' || c === 'ArrowRight' || k === 'd' || k === 'ก') window.miniGameKeys.d = isDown;
            if (c === 'Space' || c === ' ') window.miniGameKeys.space = isDown;
            if (c === 'KeyJ' || k === 'j') window.miniGameKeys.j = isDown;
            if (c === 'KeyK' || k === 'k') window.miniGameKeys.k = isDown;
        };

        const handleDown = (e) => handleInputKey(e, true);
        const handleUp = (e) => handleInputKey(e, false);

        // 1. Window Capture (First line of defense)
        window.addEventListener('keydown', handleDown, { capture: true });
        window.addEventListener('keyup', handleUp, { capture: true });

        // Force Focus Loop ensures we never lose focus
        const focusInterval = setInterval(() => {
            if (inputRef.current && document.activeElement !== inputRef.current) {
                // Only auto-focus if user hasn't deliberately focused something else outside
                // But since this is full screen overlay, we grab it.
                inputRef.current.focus({ preventScroll: true });
            }
        }, 500);

        return () => {
            window.removeEventListener('keydown', handleDown, { capture: true });
            window.removeEventListener('keyup', handleUp, { capture: true });
            clearInterval(focusInterval);
            delete window.miniGameKeys;
        };
    }, []);

    // --- MAIN GAME LOOP ---
    useEffect(() => {
        if (containerRef.current) containerRef.current.focus();

        // Canvas Resize Logic (Restored)
        const resize = () => {
            const canvas = canvasRef.current;
            if (canvas && containerRef.current) {
                canvas.width = containerRef.current.clientWidth;
                canvas.height = containerRef.current.clientHeight;
            }
        };
        window.addEventListener('resize', resize);
        resize(); // Initial call

        const spawnParticles = (x, y, color, count, speed = 4) => {
            for (let i = 0; i < count; i++) {
                gameState.current.particles.push({
                    x, y, vx: (Math.random() - 0.5) * speed, vy: (Math.random() - 0.5) * speed,
                    life: 1.0, color, size: Math.random() * 3 + 1
                });
            }
        };

        const spawnEnemy = (isBoss = false) => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            if (isBoss) {
                gameState.current.boss = {
                    x: canvas.width / 2 - 64, y: -100, size: 128,
                    hp: 50 + (level * 10), maxHp: 50 + (level * 10),
                    color: '#a855f7', speed: 1.5, type: 'boss',
                    attackCooldown: 0
                };
                setBossActive(true);
            } else {
                const angle = Math.random() * Math.PI * 2;
                const dist = Math.max(canvas.width, canvas.height);
                gameState.current.enemies.push({
                    x: canvas.width / 2 + Math.cos(angle) * dist,
                    y: canvas.height / 2 + Math.sin(angle) * dist,
                    size: 32, hp: 1 + Math.floor(level / 2),
                    color: Math.random() > 0.5 ? '#ef4444' : '#22c55e',
                    speed: 1 + Math.random(), type: 'slime',
                    bounceOffset: Math.random() * 10
                });
            }
        };

        // Update Logic (Reads window.miniGameKeys)
        const update = (timestamp) => {
            // Sync Ref with Global Keys
            if (window.miniGameKeys) {
                gameState.current.keys = { ...window.miniGameKeys };
            }

            const state = gameState.current;
            const { player, enemies, boss, projectiles, coins, particles, keys } = state;
            const canvas = canvasRef.current;

            // --- Player Control ---
            // Dash (Space)
            if (keys.space && timestamp > player.dashCooldownUntil) {
                player.isDashing = true;
                player.dashUntil = timestamp + 200; // 0.2s Dash
                player.dashCooldownUntil = timestamp + 1000; // 1s Cooldown
                spawnParticles(player.x + 16, player.y + 16, '#38bdf8', 10, 8);
                // Visual Update (We can't set state in update loop efficiently, but for CD it's okay-ish or better use ref)
                // setDashCd(100); setTimeout(...) => moved to render/ref logic usually, but kept simple here
            }
            if (timestamp > player.dashUntil) player.isDashing = false;

            // Attack (J / Click)
            if ((keys.j || mouseRef.current.isDown) && timestamp > player.attackCooldownUntil) {
                player.isAttacking = true;
                player.attackUntil = timestamp + 200;
                player.attackCooldownUntil = timestamp + 400;

                // Create Attack Hitbox
                const attackRange = 60;
                const attackX = player.x + (player.facingRight ? 20 : -20);
                const attackY = player.y;

                // Attack FX
                particles.push({
                    x: attackX + 16, y: attackY + 16, size: 40, isAttackFX: true, life: 0.3,
                    facingRight: player.facingRight
                });

                // Hit Logic
                [boss, ...enemies].forEach(e => {
                    if (!e) return;
                    const dx = (e.x + e.size / 2) - (player.x + player.size / 2);
                    const dy = (e.y + e.size / 2) - (player.y + player.size / 2);
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < attackRange + e.size / 2) {
                        e.hp -= 3; // Damage
                        e.knockback = { x: dx / dist * 10, y: dy / dist * 10 };
                        spawnParticles(e.x + e.size / 2, e.y + e.size / 2, '#ffffff', 5);

                        // Note: setState in loop is risky for perf, but okay for game logic events rarely happening
                        setUltCharge(prev => Math.min(100, prev + 5));
                    }
                });
            }
            if (timestamp > player.attackUntil) player.isAttacking = false;

            // Ultimate (K)
            if (keys.k && ultCharge >= 100) {
                setUltCharge(0);
                spawnParticles(player.x + 16, player.y + 16, '#facc15', 50, 15);
                // Kill all
                state.enemies.forEach(e => { e.hp = 0; spawnParticles(e.x, e.y, e.color, 10); });
                if (boss) { boss.hp -= 20; spawnParticles(boss.x + 64, boss.y + 64, '#a855f7', 20); }
            }

            // Movement
            let speed = player.isDashing ? player.speed * 3 : player.speed;
            let dx = 0, dy = 0;
            if (keys.w) dy -= speed; if (keys.s) dy += speed;
            if (keys.a) dx -= speed; if (keys.d) dx += speed;

            player.x += dx; player.y += dy;
            player.x = Math.max(0, Math.min(canvas.width - player.size, player.x));
            player.y = Math.max(0, Math.min(canvas.height - player.size, player.y));
            if (dx > 0) player.facingRight = true;
            if (dx < 0) player.facingRight = false;

            // --- Enemies & Game Logic ---
            // Spawn
            if (state.enemies.length < level + 2 && !boss) {
                if (Math.random() < 0.02) spawnEnemy();
            }
            if (level % 5 === 0 && !boss && !bossActive && state.coins.length === 0) {
                spawnEnemy(true);
            }

            // Process Enemies
            for (let i = state.enemies.length - 1; i >= 0; i--) {
                let e = state.enemies[i];
                const edx = player.x - e.x, edy = player.y - e.y;
                const dist = Math.sqrt(edx * edx + edy * edy);

                if (e.knockback) {
                    e.x += e.knockback.x; e.y += e.knockback.y;
                    e.knockback.x *= 0.8; e.knockback.y *= 0.8;
                    if (Math.abs(e.knockback.x) < 0.1) e.knockback = null;
                } else {
                    e.x += (edx / dist) * e.speed;
                    e.y += (edy / dist) * e.speed;
                }

                if (dist < 20 && !player.isDashing && timestamp > player.invulnerableUntil) {
                    player.invulnerableUntil = timestamp + 1000;
                    setHp(prev => {
                        const newHp = prev - 1;
                        if (newHp <= 0) setGameOver(true);
                        return newHp;
                    });
                    spawnParticles(player.x, player.y, '#ef4444', 10);
                }

                if (e.hp <= 0) {
                    state.enemies.splice(i, 1);
                    setScore(s => s + 10);
                    spawnParticles(e.x, e.y, e.color, 8);
                    if (Math.random() > 0.5) state.coins.push({ x: e.x, y: e.y, size: 12, color: '#fbbf24' });
                }
            }

            // Boss
            if (boss) {
                const bdx = player.x - (boss.x + 48), bdy = player.y - (boss.y + 48);
                boss.x += (bdx / Math.sqrt(bdx * bdx + bdy * bdy)) * boss.speed;
                boss.y += (bdy / Math.sqrt(bdx * bdx + bdy * bdy)) * boss.speed;

                if (boss.hp <= 0) {
                    state.boss = null; setBossActive(false); setLevel(l => l + 1); setScore(s => s + 500);
                    spawnParticles(boss.x + 64, boss.y + 64, '#a855f7', 50);
                    for (let k = 0; k < 10; k++) state.coins.push({ x: boss.x + Math.random() * 100, y: boss.y + Math.random() * 100, size: 15, color: '#fbbf24' });
                }
                const dist = Math.sqrt(bdx * bdx + bdy * bdy);
                if (dist < 60 && !player.isDashing && timestamp > player.invulnerableUntil) {
                    player.invulnerableUntil = timestamp + 1000;
                    setHp(prev => { const newHp = prev - 2; if (newHp <= 0) setGameOver(true); return newHp; });
                }
            } else if (!boss && state.enemies.length === 0 && state.coins.length === 0 && !bossActive) {
                // Potential logic for next level trigger...
            }

            // Coins & Particles
            for (let i = state.coins.length - 1; i >= 0; i--) {
                const c = state.coins[i];
                if (Math.sqrt(Math.pow((player.x + 16) - c.x, 2) + Math.pow((player.y + 16) - c.y, 2)) < 30) {
                    state.coins.splice(i, 1); setScore(s => s + 10); spawnParticles(c.x, c.y, '#fbbf24', 5);
                    if ((score + 10) % 100 === 0 && level % 5 !== 0) setLevel(l => l + 1);
                }
            }
            for (let i = state.particles.length - 1; i >= 0; i--) {
                const p = state.particles[i]; p.x += p.vx; p.y += p.vy; p.life -= 0.05;
                if (p.life <= 0) state.particles.splice(i, 1);
            }
        };

        const drawPixelSprite = (ctx, spriteMap, x, y, size, color, facingRight) => {
            const pixelSize = size / spriteMap.length;
            ctx.save();
            if (!facingRight) { ctx.translate(x + size, y); ctx.scale(-1, 1); x = 0; }
            else { ctx.translate(x, y); x = 0; }
            for (let r = 0; r < spriteMap.length; r++) {
                for (let c = 0; c < spriteMap[r].length; c++) {
                    const p = spriteMap[r][c];
                    if (p !== 0) {
                        ctx.fillStyle = p === 1 ? color : (p === 2 ? '#f8fafc' : (p === 3 ? '#4ade80' : '#cbd5e1')); // 3=Boss Eye
                        ctx.fillRect(c * pixelSize, r * pixelSize, pixelSize, pixelSize);
                    }
                }
            }
            ctx.restore();
        };

        const draw = (timestamp) => {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            const { player, enemies, boss, coins, particles } = gameState.current;

            // Clear & BG
            ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, canvas.width, canvas.height);
            // Grid
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
            for (let i = 0; i < canvas.width; i += 64) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke(); }
            for (let i = 0; i < canvas.height; i += 64) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke(); }

            // Shadows
            ctx.fillStyle = 'rgba(0,0,0,0.4)';
            [player, ...enemies, ...(boss ? [boss] : []), ...coins].forEach(e => {
                ctx.beginPath(); ctx.ellipse(e.x + e.size / 2, e.y + e.size, e.size / 2, e.size / 4, 0, 0, Math.PI * 2); ctx.fill();
            });

            // Particles
            particles.forEach(p => {
                if (p.isAttackFX) {
                    ctx.save(); ctx.translate(p.x, p.y); if (!p.facingRight) ctx.scale(-1, 1);
                    ctx.fillStyle = `rgba(255, 255, 255, ${p.life})`;
                    ctx.beginPath(); ctx.arc(0, 0, p.size, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.restore();
                } else {
                    ctx.fillStyle = p.color; ctx.globalAlpha = p.life; ctx.fillRect(p.x, p.y, p.size, p.size); ctx.globalAlpha = 1.0;
                }
            });

            // Entities
            if (!(timestamp < player.invulnerableUntil && timestamp % 200 < 100))
                drawPixelSprite(ctx, HERO_SPRITE, player.x, player.y, player.size, player.color, player.facingRight);

            enemies.forEach(e => {
                const bounce = Math.sin(timestamp * 0.01 + e.bounceOffset) * 2;
                drawPixelSprite(ctx, SLIME_SPRITE, e.x, e.y - bounce, e.size, e.color, (player.x - e.x) > 0);
                if (e.hp < 1 + Math.floor(level / 2)) {
                    ctx.fillStyle = 'red'; ctx.fillRect(e.x, e.y - 10, e.size, 4);
                    ctx.fillStyle = '#22c55e'; ctx.fillRect(e.x, e.y - 10, e.size * (e.hp / (1 + Math.floor(level / 2))), 4);
                }
            });

            if (boss) {
                const bounce = Math.sin(timestamp * 0.005) * 5;
                drawPixelSprite(ctx, BOSS_SPRITE, boss.x, boss.y - bounce, boss.size, boss.color, (player.x - boss.x) > 0);
                ctx.fillStyle = '#ef4444'; ctx.font = "bold 16px monospace"; ctx.textAlign = "center";
                ctx.fillText("DARK SLIME KING", boss.x + boss.size / 2, boss.y - 20);
                ctx.fillStyle = '#1f2937'; ctx.fillRect(boss.x, boss.y - 15, boss.size, 8);
                ctx.fillStyle = '#a855f7'; ctx.fillRect(boss.x, boss.y - 15, boss.size * (boss.hp / boss.maxHp), 8);
            }

            coins.forEach(c => {
                ctx.fillStyle = c.color; ctx.beginPath(); ctx.arc(c.x + c.size / 2, c.y + c.size / 2 - Math.sin(timestamp * 0.005) * 3, c.size / 2, 0, Math.PI * 2); ctx.fill();
            });

            // Vignette
            const gradient = ctx.createRadialGradient(player.x + player.size / 2, player.y + player.size / 2, 100, player.x + player.size / 2, player.y + player.size / 2, 600);
            gradient.addColorStop(0, 'rgba(0,0,0,0)'); gradient.addColorStop(1, 'rgba(0,0,0,0.8)');
            ctx.fillStyle = gradient; ctx.fillRect(0, 0, canvas.width, canvas.height);
        };

        // Initialize Loop Variable
        let animationFrameId;

        const loop = (timestamp) => {
            if (!gameState.current.lastTime) gameState.current.lastTime = timestamp;
            if (!gameOver) {
                // Safety Check
                if (canvasRef.current) {
                    update(timestamp);
                    draw(timestamp);
                }
                animationFrameId = requestAnimationFrame(loop);
            }
        };
        animationFrameId = requestAnimationFrame(loop);

        return () => cancelAnimationFrame(animationFrameId);
    }, [gameOver, level]);

    // --- DEBUG & INPUT ---
    const [lastInput, setLastInput] = useState("Waiting for input...");

    useEffect(() => {
        const handleKeyDown = (e) => {
            const info = `Code:${e.code} / Key:${e.key}`;
            setLastInput(info); // Update Debug UI

            const c = e.code;
            const k = e.key;

            // Direct Key Mapping (No sophisticated logic, just raw checks)
            if (c === 'KeyW' || c === 'ArrowUp' || k === 'w' || k === 'W' || k === 'ไ') gameState.current.keys.w = true;
            if (c === 'KeyA' || c === 'ArrowLeft' || k === 'a' || k === 'A' || k === 'ฟ') gameState.current.keys.a = true;
            if (c === 'KeyS' || c === 'ArrowDown' || k === 's' || k === 'S' || k === 'ห') gameState.current.keys.s = true;
            if (c === 'KeyD' || c === 'ArrowRight' || k === 'd' || k === 'D' || k === 'ก') gameState.current.keys.d = true;

            if (c === 'Space') gameState.current.keys.space = true;
            if (c === 'KeyJ' || k === 'j') gameState.current.keys.j = true;
            if (c === 'KeyK' || k === 'k') gameState.current.keys.k = true;
        };

        const handleKeyUp = (e) => {
            const c = e.code;
            const k = e.key;
            if (c === 'KeyW' || c === 'ArrowUp' || k === 'w' || k === 'W' || k === 'ไ') gameState.current.keys.w = false;
            if (c === 'KeyA' || c === 'ArrowLeft' || k === 'a' || k === 'A' || k === 'ฟ') gameState.current.keys.a = false;
            if (c === 'KeyS' || c === 'ArrowDown' || k === 's' || k === 'S' || k === 'ห') gameState.current.keys.s = false;
            if (c === 'KeyD' || c === 'ArrowRight' || k === 'd' || k === 'D' || k === 'ก') gameState.current.keys.d = false;

            if (c === 'Space') gameState.current.keys.space = false;
            if (c === 'KeyJ' || k === 'j') gameState.current.keys.j = false;
            if (c === 'KeyK' || k === 'k') gameState.current.keys.k = false;
        };

        // Attach to DOCUMENT to ensure we catch everything
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('keyup', handleKeyUp);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    const restart = () => {
        setLevel(1); setScore(0); setHp(3); setGameOver(false); setBossActive(false); setUltCharge(0);
        gameState.current.player.x = 200;
        gameState.current.player.y = 200;
        gameState.current.enemies = [];
        gameState.current.boss = null;
        gameState.current.coins = [];
        gameState.current.lastTime = 0;
    };

    return (
        <div
            ref={containerRef}
            tabIndex="0"
            className="fixed inset-0 z-[9999] bg-[#1e293b] select-none focus:outline-none"
            onMouseDown={() => { if (containerRef.current) containerRef.current.focus(); gameState.current.keys.j = true; }}
            onMouseUp={() => gameState.current.keys.j = false}
        >
            {/* HEARTBEAT INDICATOR (Proof of Life) */}
            <div className="absolute top-2 right-2 w-3 h-3 bg-green-500 rounded-full animate-ping pointer-events-none z-[10000]"></div>

            {/* DEBUG OVERLAY */}
            <div className="absolute top-20 left-4 bg-black/80 text-green-400 p-2 text-xs font-mono border border-green-500 rounded z-50 pointer-events-none">
                INPUT TEST: {lastInput} <br />
                KEYS: {JSON.stringify(gameState.current.keys)}
            </div>
            {/* INPUT PROXY (Hidden but Focusable) */}
            <input
                ref={inputRef}
                type="text"
                className="absolute opacity-0 w-1 h-1 top-0 left-0 pointer-events-none"
                autoFocus
                onBlur={(e) => e.target.focus()} // Aggressive re-focus
            />

            {/* Header / HUD */}
            <div className="absolute top-0 w-full p-4 flex justify-between z-20 pointer-events-none">
                <div className="flex gap-4">
                    <button onClick={onBack} className="w-10 h-10 bg-black/50 text-white rounded-lg pointer-events-auto"><IoArrowBack /></button>
                    <div className="bg-black/50 p-2 rounded-lg flex items-center gap-2">
                        {[...Array(maxHp)].map((_, i) => <IoHeart key={i} className={i < hp ? 'text-red-500' : 'text-gray-500'} />)}
                    </div>
                </div>
                <div className="bg-black/50 p-2 rounded-lg text-yellow-400 font-bold flex items-center gap-2 text-xl">
                    <IoTrophy /> {score}
                </div>
            </div>

            {/* Boss Health Bar (Top Center) */}
            {gameState.current.boss && (
                <div className="absolute top-16 left-1/2 -translate-x-1/2 w-64 h-8 bg-black/60 border-2 border-red-900 rounded-full overflow-hidden z-20">
                    <div className="h-full bg-red-600 transition-all duration-200" style={{ width: `${(gameState.current.boss.hp / gameState.current.boss.maxHp) * 100}%` }}></div>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white shadow-black drop-shadow-md">DARK SLIME KING</span>
                </div>
            )}

            {/* Skills HUD (Bottom) */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-20">
                {/* Attack */}
                <div className="relative group">
                    <div className="w-16 h-16 bg-black/50 border-2 border-white/20 rounded-xl flex items-center justify-center text-white text-2xl active:scale-95 transition-transform cursor-pointer pointer-events-auto" onMouseDown={() => gameState.current.keys.j = true} onMouseUp={() => gameState.current.keys.j = false}>
                        ⚔️
                    </div>
                    <span className="absolute -top-4 w-full text-center text-[10px] text-gray-400 font-bold bg-black/50 rounded px-1">J / Click</span>
                </div>

                {/* Dash */}
                <div className="relative group">
                    <div className={`w-16 h-16 bg-black/50 border-2 ${dashCd > 0 ? 'border-gray-600 text-gray-600' : 'border-cyan-400 text-cyan-400'} rounded-xl flex items-center justify-center text-2xl active:scale-95 transition-transform cursor-pointer pointer-events-auto`}
                        onClick={() => gameState.current.keys.space = true}
                    >
                        💨
                        {dashCd > 0 && <div className="absolute inset-0 bg-black/60 rounded-xl animate-pulse"></div>}
                    </div>
                    <span className="absolute -top-4 w-full text-center text-[10px] text-gray-400 font-bold bg-black/50 rounded px-1">Space</span>
                </div>

                {/* Ultimate */}
                <div className="relative group">
                    <div className={`w-16 h-16 bg-black/50 border-2 ${ultCharge >= 100 ? 'border-yellow-400 text-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.5)] animate-pulse' : 'border-gray-600 text-gray-600'} rounded-xl flex items-center justify-center text-2xl active:scale-95 transition-transform cursor-pointer pointer-events-auto`}
                        onClick={() => { if (ultCharge >= 100) gameState.current.keys.k = true; }}
                    >
                        ⚡
                        <div className="absolute bottom-0 left-0 h-1 bg-yellow-400 transition-all duration-300" style={{ width: `${ultCharge}%` }}></div>
                    </div>
                    <span className="absolute -top-4 w-full text-center text-[10px] text-gray-400 font-bold bg-black/50 rounded px-1">K (Ult)</span>
                </div>
            </div>

            <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />

            {/* Game Over */}
            {gameOver && (
                <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-50 animate-fade-in pointer-events-auto">
                    <h1 className="text-6xl font-black text-red-600 mb-4 tracking-tighter">YOU DIED</h1>
                    <div className="text-2xl text-white mb-8">Score: {score}</div>
                    <button onClick={restart} className="px-8 py-3 bg-white text-black font-bold text-xl rounded-full hover:scale-105 transition-transform">
                        TRY AGAIN
                    </button>
                </div>
            )}
        </div>
    );
};

export default MiniGame;
