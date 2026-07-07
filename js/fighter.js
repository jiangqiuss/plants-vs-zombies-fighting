/**
 * 植物大战僵尸 - 战斗者系统
 * Fighter类：物理引擎、状态机、攻击判定
 */

class Fighter {
    constructor(charId, playerIndex, x, y) {
        this.charId = charId;
        this.playerIndex = playerIndex; // 0 或 1
        this.data = CHARACTER_DATA[charId];

        // 位置与物理
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.grounded = false;
        this.facing = playerIndex === 0 ? 1 : -1;

        // 状态机
        this.state = 'idle'; // idle, walk, jump, attack, special, ultimate, hit, block, down, heal
        this.stateTimer = 0;
        this.animFrame = 0;

        // 战斗属性
        this.hp = this.data.hp;
        this.maxHp = this.data.hp;
        this.energy = 0;
        this.maxEnergy = 100;
        this.defense = this.data.defense;

        // 攻击系统
        this.attackState = null;
        this.currentAttack = null;
        this.attackHit = false;
        this.attackCooldown = 0;

        // 防御系统
        this.blocking = false;
        this.blockRecovery = 0;

        // 状态效果
        this.effects = []; // { type, duration, ... }
        this.hitstun = 0;
        this.invincible = 0;
        this.slowTimer = 0;
        this.freezeTimer = 0;

        // 回合计数
        this.wins = 0;

        // 输入缓冲
        this.inputBuffer = [];

        // 尺寸
        this.width = this.data.width;
        this.height = this.data.height;

        // 地面Y坐标（会在game.js中设置）
        this.groundY = 0;
    }

    /**
     * 重置战斗者状态（新回合）
     */
    reset(x) {
        this.x = x;
        this.y = this.groundY;
        this.vx = 0;
        this.vy = 0;
        this.hp = this.maxHp;
        this.energy = 0;
        this.state = 'idle';
        this.stateTimer = 0;
        this.attackState = null;
        this.currentAttack = null;
        this.attackCooldown = 0;
        this.effects = [];
        this.hitstun = 0;
        this.invincible = 60;
        this.slowTimer = 0;
        this.freezeTimer = 0;
        this.grounded = true;
        this.animFrame = 0;
    }

    /**
     * 更新物理和状态
     */
    update(stageWidth, stageHeight) {
        // 更新无敌帧
        if (this.invincible > 0) this.invincible--;

        // 更新攻击冷却
        if (this.attackCooldown > 0) this.attackCooldown--;

        // 更新防御恢复
        if (this.blockRecovery > 0) this.blockRecovery--;

        // 更新状态效果
        this.updateEffects();

        // 冻结状态不能行动
        if (this.freezeTimer > 0) {
            this.freezeTimer--;
            this.vy += 0.6; // 重力
            this.y += this.vy;
            if (this.y >= this.groundY) {
                this.y = this.groundY;
                this.vy = 0;
                this.grounded = true;
            }
            this.animFrame++;
            return;
        }

        // 受击硬直
        if (this.hitstun > 0) {
            this.hitstun--;
            if (this.hitstun <= 0 && this.state === 'hit') {
                this.state = 'idle';
            }
        }

        // 攻击状态更新
        if (this.attackState) {
            this.updateAttack();
        }

        // 物理更新
        this.updatePhysics(stageWidth, stageHeight);

        // 动画帧
        this.animFrame++;
    }

    /**
     * 物理系统
     */
    updatePhysics(stageWidth, stageHeight) {
        // 重力
        if (!this.grounded) {
            this.vy += 0.6;
        }

        // 速度衰减（所有状态都衰减，防止滑行/飞太远）
        this.vx *= 0.8;
        if (Math.abs(this.vx) < 0.2) this.vx = 0;

        // 速度限制
        const maxSpeed = this.getEffectiveSpeed();
        if (Math.abs(this.vx) > maxSpeed) {
            this.vx = Math.sign(this.vx) * maxSpeed;
        }

        // 位置更新
        this.x += this.vx;
        this.y += this.vy;

        // 地面碰撞
        if (this.y >= this.groundY) {
            this.y = this.groundY;
            this.vy = 0;
            this.grounded = true;
        }

        // 边界限制
        const halfW = this.width / 2;
        if (this.x - halfW < 20) {
            this.x = 20 + halfW;
            this.vx = 0;
        }
        if (this.x + halfW > stageWidth - 20) {
            this.x = stageWidth - 20 - halfW;
            this.vx = 0;
        }
    }

    /**
     * 获取有效速度（考虑减速）
     */
    getEffectiveSpeed() {
        let speed = this.data.speed;
        if (this.slowTimer > 0) speed *= 0.5;
        return speed;
    }

    /**
     * 更新状态效果
     */
    updateEffects() {
        if (this.slowTimer > 0) this.slowTimer--;
        // 其他效果在effects数组中管理
        this.effects = this.effects.filter(e => {
            e.duration--;
            return e.duration > 0;
        });
    }

    /**
     * 处理输入
     */
    handleInput(action) {
        // 冻结/硬直中不能行动
        if (this.freezeTimer > 0 || this.hitstun > 0) return;
        if (this.state === 'hit' || this.state === 'down') return;

        // 判断是否在攻击的recovery阶段（允许移动）
        const inRecovery = this.attackState && this.attackState.phase === 'recovery';
        const inAttack = this.attackState && !inRecovery;

        switch (action) {
            case 'left':
                if (!inAttack && !this.blocking) {
                    this.vx = -this.getEffectiveSpeed();
                    if (this.grounded && !this.attackState) this.state = 'walk';
                    this.facing = -1;
                }
                break;
            case 'right':
                if (!inAttack && !this.blocking) {
                    this.vx = this.getEffectiveSpeed();
                    if (this.grounded && !this.attackState) this.state = 'walk';
                    this.facing = 1;
                }
                break;
            case 'stop':
                if (this.state === 'walk' && !this.attackState && !this.blocking) {
                    this.state = 'idle';
                }
                break;
            case 'jump':
                if (this.grounded && !inAttack && !this.blocking) {
                    this.vy = -this.data.jumpForce;
                    this.grounded = false;
                    this.state = 'jump';
                    if (inRecovery) {
                        this.attackState = null;
                        this.currentAttack = null;
                        this.attackCooldown = 8;
                    }
                }
                break;
            // ===== 防御 =====
            case 'block':
                if (!inAttack && this.blockRecovery <= 0 && this.grounded) {
                    this.blocking = true;
                    this.state = 'block';
                    this.vx *= 0.5;
                }
                break;
            case 'unblock':
                if (this.blocking) {
                    this.blocking = false;
                    this.blockRecovery = 6;
                    this.state = this.grounded ? 'idle' : 'jump';
                }
                break;
            // ===== 普通攻击 =====
            case 'attack':
                if (!this.attackState && this.attackCooldown <= 0 && !this.blocking) {
                    this.startAttack('normal');
                }
                break;
            case 'special':
                if (!this.attackState && this.attackCooldown <= 0 && !this.blocking) {
                    this.startAttack('special');
                }
                break;
            case 'ultimate':
                if (!this.attackState && this.attackCooldown <= 0 && this.energy >= this.maxEnergy && !this.blocking) {
                    this.startAttack('ultimate');
                }
                break;
            // ===== 方向组合攻击 =====
            case 'forwardAttack':
                if (!this.attackState && this.attackCooldown <= 0 && !this.blocking && this.data.attacks.forwardAttack) {
                    this.startAttack('forwardAttack');
                }
                break;
            case 'downAttack':
                if (!this.attackState && this.attackCooldown <= 0 && !this.blocking && this.data.attacks.downAttack) {
                    this.startAttack('downAttack');
                }
                break;
            case 'upAttack':
                if (!this.attackState && this.attackCooldown <= 0 && !this.blocking && this.data.attacks.upAttack) {
                    this.startAttack('upAttack');
                }
                break;
            case 'backAttack':
                if (!this.attackState && this.attackCooldown <= 0 && !this.blocking && this.data.attacks.backAttack) {
                    this.startAttack('backAttack');
                }
                break;
            case 'forwardSpecial':
                if (!this.attackState && this.attackCooldown <= 0 && !this.blocking && this.data.attacks.forwardSpecial) {
                    this.startAttack('forwardSpecial');
                }
                break;
            case 'downSpecial':
                if (!this.attackState && this.attackCooldown <= 0 && !this.blocking && this.data.attacks.downSpecial) {
                    this.startAttack('downSpecial');
                }
                break;
        }
    }

    /**
     * 开始攻击
     */
    startAttack(type) {
        const attackData = this.data.attacks[type];
        if (!attackData) return;

        // 必杀技需要满能量
        if (type === 'ultimate' && this.energy < this.maxEnergy) return;

        this.state = type === 'ultimate' ? 'ultimate' : (type === 'special' ? 'special' : 'attack');
        this.currentAttack = type;
        this.attackState = {
            type: type,
            phase: 'startup', // startup -> active -> recovery
            frame: 0,
            totalFrames: attackData.startup + attackData.active + attackData.recovery,
            startupFrames: attackData.startup,
            activeFrames: attackData.active,
            recoveryFrames: attackData.recovery,
            hitTargets: new Set()
        };
        this.attackHit = false;

        // 必杀技消耗能量
        if (type === 'ultimate') {
            this.energy = 0;
        }

        // 冲锋类攻击给予初速度
        if (attackData.type === 'dash') {
            this.vx = this.facing * 10;
        }
    }

    /**
     * 更新攻击状态
     */
    updateAttack() {
        if (!this.attackState) return;

        const atk = this.attackState;
        atk.frame++;

        // 判断当前攻击阶段
        if (atk.frame <= atk.startupFrames) {
            atk.phase = 'startup';
        } else if (atk.frame <= atk.startupFrames + atk.activeFrames) {
            atk.phase = 'active';
        } else {
            atk.phase = 'recovery';
        }

        // 攻击结束
        if (atk.frame >= atk.totalFrames) {
            this.attackState = null;
            this.currentAttack = null;
            this.attackCooldown = 8; // 8帧冷却
            // 恢复到正确状态
            this.state = this.grounded ? 'idle' : 'jump';
        }
    }

    /**
     * 获取当前攻击的命中框
     */
    getAttackHitbox() {
        if (!this.attackState || this.attackState.phase !== 'active') return null;

        const atk = this.attackState;
        const attackData = this.data.attacks[atk.type];
        if (!attackData) return null;

        // 投射物类型不生成近身hitbox
        if (attackData.type === 'projectile') return null;

        const range = attackData.range;
        const hbX = this.x + this.facing * (this.width / 2);
        const hbY = this.y - this.height / 2;

        return {
            x: this.facing === 1 ? hbX : hbX - range,
            y: hbY - 10,
            width: range,
            height: this.height + 20,
            damage: attackData.damage,
            knockback: attackData.knockback,
            type: atk.type,
            effect: attackData.effect || null,
            healAmount: attackData.healAmount || 0
        };
    }

    /**
     * 获取投射物信息
     */
    getProjectile() {
        if (!this.attackState || this.attackState.phase !== 'active') return null;
        if (this.attackHit) return null;

        const atk = this.attackState;
        const attackData = this.data.attacks[atk.type];
        if (!attackData || attackData.type !== 'projectile') return null;

        this.attackHit = true; // 标记已发射

        const hits = attackData.hits || 1;
        const projectiles = [];
        for (let i = 0; i < hits; i++) {
            projectiles.push({
                x: this.x + this.facing * 30,
                y: this.y - this.height / 2,
                vx: this.facing * 8,
                vy: i * 2 - (hits - 1),
                damage: attackData.damage,
                knockback: attackData.knockback,
                owner: this.playerIndex,
                effect: attackData.effect || null,
                life: 60,
                size: 6
            });
        }
        return projectiles;
    }

    /**
     * 受到伤害
     */
    takeDamage(hitbox, attackerFacing) {
        if (this.invincible > 0) return false;

        // 防御中：减伤70%，不被击退
        if (this.blocking) {
            let damage = Math.max(1, Math.floor((hitbox.damage - this.defense) * 0.3));
            this.hp = Math.max(0, this.hp - damage);
            this.blocking = false;
            this.blockRecovery = 10;
            this.state = 'idle';
            this.invincible = 8;
            return true;
        }

        // 计算实际伤害（考虑防御）
        let damage = Math.max(1, hitbox.damage - this.defense);
        this.hp = Math.max(0, this.hp - damage);

        // 击退（只水平推，不弹起）
        const knockbackForce = Math.min(hitbox.knockback, 3);
        this.vx = attackerFacing * knockbackForce;
        this.vy = 0;

        // 受击硬直
        this.state = 'hit';
        this.hitstun = 8;
        this.attackState = null;
        this.currentAttack = null;
        this.attackCooldown = 0;

        // 效果
        if (hitbox.effect === 'slow') {
            this.slowTimer = 60;
        } else if (hitbox.effect === 'freeze') {
            this.freezeTimer = 30;
        }

        // 无敌帧
        this.invincible = 20;

        return true;
    }

    /**
     * 自我治疗
     */
    heal(amount) {
        this.hp = Math.min(this.maxHp, this.hp + amount);
    }

    /**
     * 增加能量
     */
    addEnergy(amount) {
        this.energy = Math.min(this.maxEnergy, this.energy + amount);
    }

    /**
     * 获取碰撞框
     */
    getBounds() {
        return {
            x: this.x - this.width / 2,
            y: this.y - this.height,
            width: this.width,
            height: this.height
        };
    }

    /**
     * 是否存活
     */
    isAlive() {
        return this.hp > 0;
    }

    /**
     * 面向对手
     */
    faceOpponent(opponentX) {
        if (!this.attackState) {
            this.facing = opponentX > this.x ? 1 : -1;
        }
    }

    /**
     * 是否在攻击中（非recovery）
     */
    isInActiveAttack() {
        return this.attackState && this.attackState.phase !== 'recovery';
    }
}

// ========== 投射物类 ==========

class Projectile {
    constructor(x, y, vx, vy, damage, knockback, owner, effect, size) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy || 0;
        this.damage = damage;
        this.knockback = knockback;
        this.owner = owner;
        this.effect = effect;
        this.life = 60;
        this.size = size || 6;
        this.active = true;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
        if (this.life <= 0) this.active = false;
    }

    getBounds() {
        return {
            x: this.x - this.size,
            y: this.y - this.size,
            width: this.size * 2,
            height: this.size * 2
        };
    }
}
