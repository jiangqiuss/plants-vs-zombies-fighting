/**
 * 植物大战僵尸 - 游戏主引擎
 * 游戏循环、状态管理、输入系统、碰撞检测
 */

class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;

        // 子系统
        this.renderer = new Renderer(canvas);
        this.ui = new GameUI(canvas);

        // 游戏状态
        this.state = 'menu'; // menu, select, battle, roundStart, roundResult, finalResult
        this.frame = 0;

        // 战斗相关
        this.fighters = [null, null];
        this.projectiles = [];
        this.round = 1;
        this.maxRounds = 3;
        this.roundTimer = 99;
        this.roundStartTimer = 0;
        this.roundResultTimer = 0;
        this.roundResultShown = false;
        this.lastRoundWinner = -1;

        // 地面位置
        this.groundY = this.height - 100;

        // 输入系统
        this.keys = {};
        this.keyJustPressed = {};
        this.setupInput();

        // 帧率控制
        this.lastTime = 0;
        this.deltaTime = 0;
        this.fps = 60;

        // 音效提示（文字形式，因为没有音频文件）
        this.soundEffects = [];

        // 按钮
        this.buttons = {};
    }

    /**
     * 设置输入系统（支持多种按键格式）
     */
    setupInput() {
        // e.code 映射（物理按键位置，最可靠）
        this.codeMap = {
            'KeyA': 'p1_left', 'KeyD': 'p1_right', 'KeyW': 'p1_jump',
            'KeyS': 'p1_block',
            'KeyJ': 'p1_attack', 'KeyK': 'p1_special', 'KeyL': 'p1_ultimate',
            'ArrowLeft': 'p2_left', 'ArrowRight': 'p2_right', 'ArrowUp': 'p2_jump',
            'ArrowDown': 'p2_block',
            'Digit1': 'p2_attack', 'Digit2': 'p2_special', 'Digit3': 'p2_ultimate',
            'Numpad1': 'p2_attack', 'Numpad2': 'p2_special', 'Numpad3': 'p2_ultimate',
            'Enter': 'confirm', 'Space': 'confirm'
        };

        // e.key 映射（字符值，作为备用）
        this.keyMap = {
            'a': 'p1_left', 'A': 'p1_left',
            'd': 'p1_right', 'D': 'p1_right',
            'w': 'p1_jump', 'W': 'p1_jump',
            's': 'p1_block', 'S': 'p1_block',
            'j': 'p1_attack', 'J': 'p1_attack',
            'k': 'p1_special', 'K': 'p1_special',
            'l': 'p1_ultimate', 'L': 'p1_ultimate',
            '1': 'p2_attack', '2': 'p2_special', '3': 'p2_ultimate',
            'Enter': 'confirm', ' ': 'confirm'
        };

        window.addEventListener('keydown', (e) => {
            // 优先用 e.code，找不到再用 e.key
            const mapped = this.codeMap[e.code] || this.keyMap[e.key];
            if (mapped) {
                if (!this.keys[mapped]) {
                    this.keyJustPressed[mapped] = true;
                }
                this.keys[mapped] = true;
                e.preventDefault();
            }
        });

        window.addEventListener('keyup', (e) => {
            const mapped = this.codeMap[e.code] || this.keyMap[e.key];
            if (mapped) {
                this.keys[mapped] = false;
                e.preventDefault();
            }
        });

        // 鼠标点击
        this.canvas.addEventListener('click', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const mx = (e.clientX - rect.left) * (this.width / rect.width);
            const my = (e.clientY - rect.top) * (this.height / rect.height);
            this.handleClick(mx, my);
        });
    }

    /**
     * 处理鼠标点击
     */
    handleClick(mx, my) {
        if (this.state === 'menu') {
            const btn = this.ui.checkButtonClick(mx, my);
            if (btn === 'start') {
                this.state = 'select';
                this.ui.confirmed = [false, false];
                this.ui.selectedChar = [0, 0];
            }
        } else if (this.state === 'finalResult') {
            const btn = this.ui.checkButtonClick(mx, my);
            if (btn === 'restart') {
                this.state = 'menu';
            }
        }
    }

    /**
     * 主游戏循环
     */
    gameLoop(timestamp) {
        // 计算deltaTime（秒）
        if (this.lastTime === 0) this.lastTime = timestamp;
        this.deltaTime = Math.min((timestamp - this.lastTime) / 1000, 0.05); // 最大50ms
        this.lastTime = timestamp;
        this.fps = this.deltaTime > 0 ? 1 / this.deltaTime : 60;

        this.update();
        this.render();
        this.keyJustPressed = {};
        this.frame++;
        requestAnimationFrame((ts) => this.gameLoop(ts));
    }

    /**
     * 启动游戏
     */
    start() {
        requestAnimationFrame((ts) => this.gameLoop(ts));
    }

    /**
     * 更新逻辑
     */
    update() {
        switch (this.state) {
            case 'menu':
                this.updateMenu();
                break;
            case 'select':
                this.updateSelect();
                break;
            case 'roundStart':
                this.updateRoundStart();
                break;
            case 'battle':
                this.updateBattle();
                break;
            case 'roundResult':
                this.updateRoundResult();
                break;
            case 'finalResult':
                // 等待点击
                break;
        }
    }

    /**
     * 更新菜单
     */
    updateMenu() {
        if (this.keyJustPressed['confirm'] || this.keyJustPressed['p1_attack'] || this.keyJustPressed['p2_attack']) {
            this.state = 'select';
            this.ui.confirmed = [false, false];
            this.ui.selectedChar = [0, 0];
        }
    }

    /**
     * 更新选人界面
     */
    updateSelect() {
        // 玩家1选择（A/D移动，J确认）
        if (!this.ui.confirmed[0]) {
            if (this.keyJustPressed['p1_left']) {
                this.ui.selectedChar[0] = (this.ui.selectedChar[0] - 1 + PLANT_IDS.length) % PLANT_IDS.length;
            }
            if (this.keyJustPressed['p1_right']) {
                this.ui.selectedChar[0] = (this.ui.selectedChar[0] + 1) % PLANT_IDS.length;
            }
            if (this.keyJustPressed['p1_attack']) {
                this.ui.confirmed[0] = true;
            }
        }

        // 玩家2选择（←/→移动，1确认）
        if (!this.ui.confirmed[1]) {
            if (this.keyJustPressed['p2_left']) {
                this.ui.selectedChar[1] = (this.ui.selectedChar[1] - 1 + ZOMBIE_IDS.length) % ZOMBIE_IDS.length;
            }
            if (this.keyJustPressed['p2_right']) {
                this.ui.selectedChar[1] = (this.ui.selectedChar[1] + 1) % ZOMBIE_IDS.length;
            }
            if (this.keyJustPressed['p2_attack']) {
                this.ui.confirmed[1] = true;
            }
        }

        // 双方都确认后，按攻击键开始战斗
        if (this.ui.confirmed[0] && this.ui.confirmed[1]) {
            if (this.keyJustPressed['p1_attack'] || this.keyJustPressed['p2_attack'] || this.keyJustPressed['confirm']) {
                this.startBattle();
            }
        }

        // ESC返回菜单
        if (this.keyJustPressed['Escape']) {
            this.state = 'menu';
        }
    }

    /**
     * 开始战斗
     */
    startBattle() {
        const char1 = PLANT_IDS[this.ui.selectedChar[0]];
        const char2 = ZOMBIE_IDS[this.ui.selectedChar[1]];

        this.fighters[0] = new Fighter(char1, 0, this.width * 0.3, this.groundY);
        this.fighters[1] = new Fighter(char2, 1, this.width * 0.7, this.groundY);

        this.fighters[0].groundY = this.groundY;
        this.fighters[1].groundY = this.groundY;

        this.fighters[0].y = this.groundY;
        this.fighters[1].y = this.groundY;

        this.projectiles = [];
        this.round = 1;
        this.roundTimer = 99;
        this.startRound();
    }

    /**
     * 开始新回合
     */
    startRound() {
        this.roundStartTimer = 90; // 1.5秒
        this.state = 'roundStart';

        // 重置战斗者位置
        this.fighters[0].reset(this.width * 0.3);
        this.fighters[1].reset(this.width * 0.7);
        this.fighters[0].groundY = this.groundY;
        this.fighters[1].groundY = this.groundY;

        this.projectiles = [];
        this.roundTimer = 99;
        this.roundResultShown = false;
    }

    /**
     * 更新回合开始
     */
    updateRoundStart() {
        this.roundStartTimer -= this.deltaTime * 60;
        if (this.roundStartTimer <= 0) {
            this.state = 'battle';
        }
    }

    /**
     * 更新战斗
     */
    updateBattle() {
        const f1 = this.fighters[0];
        const f2 = this.fighters[1];

        // 处理输入
        this.handlePlayerInput(0);
        this.handlePlayerInput(1);

        // 面向对手
        f1.faceOpponent(f2.x);
        f2.faceOpponent(f1.x);

        // 更新战斗者
        f1.update(this.width, this.height);
        f2.update(this.width, this.height);

        // 更新投射物
        this.updateProjectiles();

        // 碰撞检测
        this.checkCombat();

        // 计时器（使用deltaTime保证帧率无关）
        this.roundTimer -= this.deltaTime;
        if (this.roundTimer <= 0) {
            this.roundTimer = 0;
            this.endRound();
        }

        // 检查胜负
        if (!f1.isAlive() || !f2.isAlive()) {
            this.endRound();
        }
    }

    /**
     * 处理玩家输入
     */
    handlePlayerInput(playerIndex) {
        const fighter = this.fighters[playerIndex];
        if (!fighter) return;

        const prefix = playerIndex === 0 ? 'p1' : 'p2';
        const facingRight = fighter.facing === 1;

        // 获取方向状态
        const holdLeft = this.keys[prefix + '_left'];
        const holdRight = this.keys[prefix + '_right'];
        const holdUp = this.keys[prefix + '_jump']; // 跳跃键=上
        const holdDown = this.keys[prefix + '_block']; // 防御键=下

        // 判断"前"和"后"（相对于角色朝向）
        const holdForward = facingRight ? holdRight : holdLeft;
        const holdBack = facingRight ? holdLeft : holdRight;

        // ===== 防御 =====
        if (holdDown && !holdLeft && !holdRight && !holdUp) {
            fighter.handleInput('block');
        } else if (fighter.blocking) {
            fighter.handleInput('unblock');
        }

        // ===== 移动输入 =====
        let moving = false;
        if (holdLeft) {
            fighter.handleInput('left');
            moving = true;
        }
        if (holdRight) {
            fighter.handleInput('right');
            moving = true;
        }
        if (!moving && fighter.state === 'walk') {
            fighter.handleInput('stop');
        }

        // ===== 跳跃 =====
        if (this.keyJustPressed[prefix + '_jump']) {
            fighter.handleInput('jump');
        }

        // ===== 攻击键处理（含方向组合） =====
        const attackPressed = this.keyJustPressed[prefix + '_attack'];
        const specialPressed = this.keyJustPressed[prefix + '_special'];
        const ultimatePressed = this.keyJustPressed[prefix + '_ultimate'];

        // 普通攻击（含方向组合）
        if (attackPressed) {
            if (holdForward && !holdDown) {
                fighter.handleInput('forwardAttack');
            } else if (holdDown) {
                fighter.handleInput('downAttack');
            } else if (holdUp) {
                fighter.handleInput('upAttack');
            } else if (holdBack) {
                fighter.handleInput('backAttack');
            } else {
                fighter.handleInput('attack');
            }
        }

        // 投射物检查
        const proj1 = fighter.getProjectile();
        if (proj1) {
            proj1.forEach(p => {
                this.projectiles.push(new Projectile(
                    p.x, p.y, p.vx, p.vy,
                    p.damage, p.knockback, p.owner, p.effect, p.size
                ));
            });
        }

        // 特殊技（含方向组合）
        if (specialPressed) {
            if (holdForward) {
                fighter.handleInput('forwardSpecial');
            } else if (holdDown) {
                fighter.handleInput('downSpecial');
            } else {
                fighter.handleInput('special');
            }
        }

        // 投射物检查
        const proj2 = fighter.getProjectile();
        if (proj2) {
            proj2.forEach(p => {
                this.projectiles.push(new Projectile(
                    p.x, p.y, p.vx, p.vy,
                    p.damage, p.knockback, p.owner, p.effect, p.size
                ));
            });
        }

        // 必杀技
        if (ultimatePressed) {
            fighter.handleInput('ultimate');
        }
    }

    /**
     * 更新投射物
     */
    updateProjectiles() {
        this.projectiles = this.projectiles.filter(proj => {
            proj.update();

            // 边界检测
            if (proj.x < -50 || proj.x > this.width + 50 || proj.y < -50 || proj.y > this.height + 50) {
                return false;
            }

            return proj.active;
        });
    }

    /**
     * 战斗碰撞检测
     */
    checkCombat() {
        const f1 = this.fighters[0];
        const f2 = this.fighters[1];

        // 近战攻击判定
        this.checkMeleeHit(f1, f2);
        this.checkMeleeHit(f2, f1);

        // 必杀技判定（特殊处理）
        this.checkUltimateHit(f1, f2);
        this.checkUltimateHit(f2, f1);

        // 投射物判定
        this.projectiles.forEach(proj => {
            const target = proj.owner === 0 ? f2 : f1;
            const attacker = proj.owner === 0 ? f1 : f2;

            if (this.aabbCollision(proj.getBounds(), target.getBounds())) {
                const hitbox = {
                    damage: proj.damage,
                    knockback: proj.knockback,
                    effect: proj.effect
                };

                if (target.takeDamage(hitbox, proj.vx > 0 ? 1 : -1)) {
                    // 命中特效
                    this.renderer.addParticles(target.x, target.y - target.height / 2, proj.effect === 'ice' ? 'ice' : 'hit', 8);
                    this.renderer.shake(3, 8);

                    // 浮动伤害数字
                    this.ui.addFloatingText(target.x, target.y - target.height - 10, `-${hitbox.damage}`, '#FF5252');

                    // 给攻击者能量（从攻击数据获取）
                    const attackType = attacker.currentAttack || 'normal';
                    const energyGain = attacker.data.attacks[attackType]?.energyGain || 6;
                    attacker.addEnergy(energyGain);

                    proj.active = false;
                }
            }
        });

        // 特殊技处理（治疗等）
        this.checkSpecialAbilities(f1);
        this.checkSpecialAbilities(f2);
    }

    /**
     * 检测近战攻击命中
     */
    checkMeleeHit(attacker, target) {
        if (!attacker.attackState || attacker.attackState.phase !== 'active') return;
        if (attacker.attackState.hitTargets.has(target.playerIndex)) return;

        const hitbox = attacker.getAttackHitbox();
        if (!hitbox) return;

        if (this.aabbCollision(hitbox, target.getBounds())) {
            if (target.takeDamage(hitbox, attacker.facing)) {
                attacker.attackState.hitTargets.add(target.playerIndex);

                // 特效
                const particleType = hitbox.effect === 'slow' ? 'ice' :
                    hitbox.effect === 'freeze' ? 'ice' : 'hit';
                this.renderer.addParticles(target.x, target.y - target.height / 2, particleType, 10);
                this.renderer.shake(4 + hitbox.knockback, 8);

                // 浮动伤害数字
                this.ui.addFloatingText(target.x, target.y - target.height - 10, `-${hitbox.damage}`, '#FF5252');

                // 给攻击者能量（从攻击数据获取）
                const attackType = attacker.currentAttack || 'normal';
                const energyGain = attacker.data.attacks[attackType]?.energyGain || 8;
                attacker.addEnergy(energyGain);
            }
        }
    }

    /**
     * 检测必杀技命中
     */
    checkUltimateHit(attacker, target) {
        if (!attacker.attackState || attacker.attackState.type !== 'ultimate') return;
        if (attacker.attackState.phase !== 'active') return;
        if (attacker.attackState.hitTargets.has(target.playerIndex)) return;

        const attackData = attacker.data.attacks.ultimate;
        const range = attackData.range;
        const dist = Math.abs(attacker.x - target.x);

        if (dist < range + 30) {
            const hitbox = {
                damage: attackData.damage,
                knockback: attackData.knockback,
                effect: attackData.effect || null
            };

            if (target.takeDamage(hitbox, attacker.facing)) {
                attacker.attackState.hitTargets.add(target.playerIndex);

                // 大量特效
                this.renderer.addParticles(target.x, target.y - target.height / 2, 'ultimate', 20);
                this.renderer.shake(8, 15);

                // 浮动伤害数字
                this.ui.addFloatingText(target.x, target.y - target.height - 20, `-${hitbox.damage}`, '#E040FB');

                // 必杀技命中也给少量能量（为下局准备）
                attacker.addEnergy(5);
            }
        }
    }

    /**
     * 检测特殊能力（如治疗）
     */
    checkSpecialAbilities(fighter) {
        if (!fighter.attackState || fighter.attackState.type !== 'special') return;
        if (fighter.attackState.phase !== 'active') return;
        if (fighter.attackState.hitTargets.has('self')) return;

        const attackData = fighter.data.attacks.special;
        if (attackData.type === 'heal' && attackData.healAmount) {
            fighter.heal(attackData.healAmount);
            fighter.attackState.hitTargets.add('self');

            // 治愈特效
            this.renderer.addParticles(fighter.x, fighter.y - fighter.height / 2, 'heal', 15);
            this.ui.addFloatingText(fighter.x, fighter.y - fighter.height - 10, `+${attackData.healAmount}`, '#4CAF50');
        }
    }

    /**
     * AABB碰撞检测
     */
    aabbCollision(a, b) {
        return a.x < b.x + b.width &&
            a.x + a.width > b.x &&
            a.y < b.y + b.height &&
            a.y + a.height > b.y;
    }

    /**
     * 结束回合
     */
    endRound() {
        if (this.roundResultShown) return;
        this.roundResultShown = true;

        const f1 = this.fighters[0];
        const f2 = this.fighters[1];

        // 判定胜负
        if (!f1.isAlive() && !f2.isAlive()) {
            // 双方同时死亡 - 判定为平局，不加分
            this.lastRoundWinner = -1;
        } else if (!f2.isAlive()) {
            this.lastRoundWinner = 0;
            f1.wins++;
        } else if (!f1.isAlive()) {
            this.lastRoundWinner = 1;
            f2.wins++;
        } else {
            // 时间到，血量多的赢
            if (f1.hp > f2.hp) {
                this.lastRoundWinner = 0;
                f1.wins++;
            } else if (f2.hp > f1.hp) {
                this.lastRoundWinner = 1;
                f2.wins++;
            } else {
                // 血量也相同 - 平局
                this.lastRoundWinner = -1;
            }
        }

        this.roundResultTimer = 0;
        this.state = 'roundResult';
    }

    /**
     * 更新回合结算
     */
    updateRoundResult() {
        this.roundResultTimer += this.deltaTime * 60;

        // 等待一段时间后可按键继续
        if (this.roundResultTimer > 90) {
            const anyKey = this.keyJustPressed['p1_attack'] || this.keyJustPressed['p2_attack'] ||
                this.keyJustPressed['confirm'] || this.keyJustPressed['p1_jump'] || this.keyJustPressed['p2_jump'];
            if (anyKey || this.roundResultTimer > 240) {
                this.nextRound();
            }
        }
    }

    /**
     * 下一回合
     */
    nextRound() {
        const f1 = this.fighters[0];
        const f2 = this.fighters[1];

        // 检查是否有人赢了（Bo3）
        const winsNeeded = Math.ceil(this.maxRounds / 2);
        if (f1.wins >= winsNeeded || f2.wins >= winsNeeded) {
            this.state = 'finalResult';
            this.frame = 0;
            return;
        }

        // 下一回合
        this.round++;
        this.startRound();
    }

    /**
     * 渲染
     */
    render() {
        const ctx = this.ctx;

        // 清空
        this.renderer.clear();

        // 屏幕震动
        ctx.save();
        this.renderer.updateShake();

        switch (this.state) {
            case 'menu':
                this.renderer.drawBackground(this.frame);
                this.ui.drawMainMenu(this.frame);
                break;

            case 'select':
                this.ui.drawCharacterSelect(this.frame);
                break;

            case 'roundStart':
                this.renderer.drawBackground(this.frame);
                this.drawFighters();
                this.ui.drawBattleHUD(this.fighters, this.roundTimer, this.round);
                this.ui.drawRoundStart(this.round, 90 - this.roundStartTimer);
                break;

            case 'battle':
                this.renderer.drawBackground(this.frame);
                this.drawProjectiles();
                this.drawFighters();
                this.renderer.updateAndDrawParticles();
                this.ui.drawBattleHUD(this.fighters, this.roundTimer, this.round);
                this.ui.updateAndDrawFloatingTexts();
                break;

            case 'roundResult':
                this.renderer.drawBackground(this.frame);
                this.drawFighters();
                this.renderer.updateAndDrawParticles();
                this.ui.drawBattleHUD(this.fighters, this.roundTimer, this.round);
                this.ui.drawRoundResult(this.lastRoundWinner, this.roundResultTimer);
                break;

            case 'finalResult':
                this.ui.drawFinalResult(
                    this.fighters[0].wins > this.fighters[1].wins ? 0 : 1,
                    this.fighters,
                    this.frame
                );
                break;
        }

        ctx.restore();
    }

    /**
     * 绘制战斗者
     */
    drawFighters() {
        if (this.fighters[0]) this.renderer.drawFighter(this.fighters[0], this.frame);
        if (this.fighters[1]) this.renderer.drawFighter(this.fighters[1], this.frame);
    }

    /**
     * 绘制投射物
     */
    drawProjectiles() {
        this.projectiles.forEach(proj => {
            // 根据owner确定角色ID
            const charId = proj.owner === 0 ?
                this.fighters[0]?.charId :
                this.fighters[1]?.charId;
            this.renderer.drawProjectile(proj, charId);
        });
    }
}

// ========== 游戏初始化 ==========

window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) {
        console.error('找不到游戏画布!');
        return;
    }

    // 设置画布大小
    canvas.width = 900;
    canvas.height = 500;

    // 创建游戏实例
    const game = new Game(canvas);

    // 响应式缩放
    function resizeCanvas() {
        const container = canvas.parentElement;
        const maxWidth = container.clientWidth - 20;
        const maxHeight = window.innerHeight - 40;
        const ratio = canvas.width / canvas.height;

        let w = maxWidth;
        let h = w / ratio;

        if (h > maxHeight) {
            h = maxHeight;
            w = h * ratio;
        }

        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // 启动游戏
    game.start();
    console.log('🎮 植物大战僵尸双人对战 已启动!');
});
