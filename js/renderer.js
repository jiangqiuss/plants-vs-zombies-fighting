/**
 * 植物大战僵尸 - 渲染引擎
 * Canvas渲染：背景、角色、特效、粒子
 */

class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;

        // 粒子系统
        this.particles = [];
        this.screenShake = { x: 0, y: 0, intensity: 0, duration: 0 };

        // 背景元素（生成一次）
        this.bgClouds = [];
        this.bgGrass = [];
        this.bgFlowers = [];
        this.generateBackground();
    }

    /**
     * 生成背景装饰
     */
    generateBackground() {
        // 云朵
        for (let i = 0; i < 5; i++) {
            this.bgClouds.push({
                x: Math.random() * this.width,
                y: 30 + Math.random() * 80,
                size: 30 + Math.random() * 40,
                speed: 0.2 + Math.random() * 0.3
            });
        }
        // 草丛
        for (let i = 0; i < 20; i++) {
            this.bgGrass.push({
                x: Math.random() * this.width,
                height: 8 + Math.random() * 12,
                blades: 2 + Math.floor(Math.random() * 3)
            });
        }
        // 花朵
        for (let i = 0; i < 8; i++) {
            this.bgFlowers.push({
                x: Math.random() * this.width,
                color: ['#FF5252', '#FF4081', '#FFD740', '#69F0AE', '#40C4FF'][Math.floor(Math.random() * 5)],
                size: 3 + Math.random() * 4
            });
        }
    }

    /**
     * 清空画布
     */
    clear() {
        this.ctx.clearRect(0, 0, this.width, this.height);
    }

    /**
     * 绘制背景
     */
    drawBackground(frame) {
        const ctx = this.ctx;

        // 天空渐变
        const skyGrad = ctx.createLinearGradient(0, 0, 0, this.height);
        skyGrad.addColorStop(0, '#87CEEB');
        skyGrad.addColorStop(0.6, '#B3E5FC');
        skyGrad.addColorStop(1, '#E8F5E9');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, this.width, this.height);

        // 太阳
        ctx.fillStyle = '#FFF9C4';
        ctx.beginPath();
        ctx.arc(this.width - 80, 60, 35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFEE58';
        ctx.beginPath();
        ctx.arc(this.width - 80, 60, 28, 0, Math.PI * 2);
        ctx.fill();
        // 太阳光芒
        ctx.strokeStyle = '#FFF9C4';
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2 + frame * 0.01;
            ctx.beginPath();
            ctx.moveTo(this.width - 80 + Math.cos(angle) * 32, 60 + Math.sin(angle) * 32);
            ctx.lineTo(this.width - 80 + Math.cos(angle) * 42, 60 + Math.sin(angle) * 42);
            ctx.stroke();
        }

        // 远景山丘
        ctx.fillStyle = '#A5D6A7';
        ctx.beginPath();
        ctx.moveTo(0, this.height - 120);
        ctx.quadraticCurveTo(this.width * 0.25, this.height - 180, this.width * 0.5, this.height - 130);
        ctx.quadraticCurveTo(this.width * 0.75, this.height - 90, this.width, this.height - 140);
        ctx.lineTo(this.width, this.height - 100);
        ctx.lineTo(0, this.height - 100);
        ctx.closePath();
        ctx.fill();

        // 云朵
        this.bgClouds.forEach(cloud => {
            cloud.x += cloud.speed;
            if (cloud.x > this.width + 60) cloud.x = -60;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.beginPath();
            ctx.arc(cloud.x, cloud.y, cloud.size * 0.6, 0, Math.PI * 2);
            ctx.arc(cloud.x + cloud.size * 0.4, cloud.y - cloud.size * 0.1, cloud.size * 0.5, 0, Math.PI * 2);
            ctx.arc(cloud.x - cloud.size * 0.3, cloud.y + cloud.size * 0.05, cloud.size * 0.4, 0, Math.PI * 2);
            ctx.fill();
        });

        // 草坪地面
        const groundY = this.height - 100;
        const grassGrad = ctx.createLinearGradient(0, groundY, 0, this.height);
        grassGrad.addColorStop(0, '#66BB6A');
        grassGrad.addColorStop(0.3, '#4CAF50');
        grassGrad.addColorStop(1, '#388E3C');
        ctx.fillStyle = grassGrad;
        ctx.fillRect(0, groundY, this.width, this.height - groundY);

        // 草地纹理线
        ctx.strokeStyle = '#43A047';
        ctx.lineWidth = 1;
        for (let i = 0; i < this.width; i += 30) {
            ctx.beginPath();
            ctx.moveTo(i, groundY);
            ctx.lineTo(i + 15, groundY + 8);
            ctx.stroke();
        }

        // 草丛
        this.bgGrass.forEach(g => {
            ctx.fillStyle = '#4CAF50';
            for (let b = 0; b < g.blades; b++) {
                const bx = g.x + b * 5 - (g.blades * 2.5);
                const sway = Math.sin(frame * 0.03 + g.x * 0.1) * 3;
                ctx.beginPath();
                ctx.moveTo(bx, groundY);
                ctx.quadraticCurveTo(bx + sway, groundY - g.height * 0.6, bx + sway * 1.5, groundY - g.height);
                ctx.lineTo(bx + 2 + sway * 1.5, groundY - g.height + 2);
                ctx.quadraticCurveTo(bx + 2 + sway, groundY - g.height * 0.6, bx + 3, groundY);
                ctx.fill();
            }
        });

        // 花朵
        this.bgFlowers.forEach(f => {
            const sway = Math.sin(frame * 0.02 + f.x * 0.1) * 2;
            // 茎
            ctx.strokeStyle = '#388E3C';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(f.x, groundY);
            ctx.quadraticCurveTo(f.x + sway, groundY - 12, f.x + sway * 1.2, groundY - 18);
            ctx.stroke();
            // 花
            ctx.fillStyle = f.color;
            ctx.beginPath();
            ctx.arc(f.x + sway * 1.2, groundY - 18, f.size, 0, Math.PI * 2);
            ctx.fill();
        });

        // 场景边界标记
        ctx.fillStyle = 'rgba(0,0,0,0.1)';
        ctx.fillRect(0, groundY, 15, this.height - groundY);
        ctx.fillRect(this.width - 15, groundY, 15, this.height - groundY);
    }

    /**
     * 绘制战斗者
     */
    drawFighter(fighter, frame) {
        const ctx = this.ctx;

        // 无敌闪烁
        if (fighter.invincible > 0 && Math.floor(fighter.invincible / 3) % 2 === 0) {
            ctx.globalAlpha = 0.5;
        }

        // 冻结效果
        if (fighter.freezeTimer > 0) {
            ctx.globalAlpha = 0.7;
        }

        // 绘制角色
        CharacterRenderer.draw(
            ctx,
            fighter.charId,
            fighter.x,
            fighter.y,
            fighter.facing,
            fighter.animFrame,
            fighter.state,
            fighter.width,
            fighter.height
        );

        // 冻结冰块效果
        if (fighter.freezeTimer > 0) {
            ctx.fillStyle = 'rgba(173, 216, 230, 0.4)';
            ctx.fillRect(
                fighter.x - fighter.width / 2 - 5,
                fighter.y - fighter.height - 5,
                fighter.width + 10,
                fighter.height + 10
            );
            ctx.strokeStyle = '#81D4FA';
            ctx.lineWidth = 2;
            ctx.strokeRect(
                fighter.x - fighter.width / 2 - 5,
                fighter.y - fighter.height - 5,
                fighter.width + 10,
                fighter.height + 10
            );
        }

        // 减速效果指示
        if (fighter.slowTimer > 0) {
            ctx.fillStyle = 'rgba(41, 182, 246, 0.3)';
            ctx.beginPath();
            ctx.arc(fighter.x, fighter.y - fighter.height / 2, 25, 0, Math.PI * 2);
            ctx.fill();
        }

        // 防御护盾效果
        if (fighter.blocking) {
            ctx.strokeStyle = 'rgba(100, 200, 255, 0.8)';
            ctx.lineWidth = 3;
            ctx.shadowColor = '#64C8FF';
            ctx.shadowBlur = 12;
            // 护盾弧线
            const shieldX = fighter.x + fighter.facing * 15;
            const shieldY = fighter.y - fighter.height / 2;
            ctx.beginPath();
            ctx.arc(shieldX, shieldY, 35, -Math.PI * 0.6, Math.PI * 0.6);
            ctx.stroke();
            ctx.shadowBlur = 0;
        }

        ctx.globalAlpha = 1;

        // 攻击特效
        if (fighter.attackState) {
            const atk = fighter.attackState;
            const attackData = fighter.data.attacks[atk.type];
            if (attackData.type === 'projectile' && atk.phase === 'active') {
                // 投射物在别处绘制
            } else {
                CharacterRenderer.drawAttackEffect(
                    ctx,
                    fighter.charId,
                    atk.type,
                    fighter.x,
                    fighter.y,
                    fighter.facing,
                    atk.frame,
                    atk.activeFrames
                );
            }
        }
    }

    /**
     * 绘制投射物
     */
    drawProjectile(proj, charId) {
        const ctx = this.ctx;
        // 根据charId绘制不同样式的投射物
        const colors = {
            peashooter: '#4CAF50',
            snowpea: '#29B6F6',
            zombie_conehead: '#FF8F00',
            zombie_buckethead: '#90A4AE'
        };

        const color = colors[charId] || '#FFD600';

        // 发光效果
        ctx.shadowColor = color;
        ctx.shadowBlur = 8;

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, proj.size, 0, Math.PI * 2);
        ctx.fill();

        // 高光
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.beginPath();
        ctx.arc(proj.x - 1, proj.y - 2, proj.size * 0.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
    }

    /**
     * 添加粒子
     */
    addParticles(x, y, type, count) {
        const configs = {
            hit: { colors: ['#FF5252', '#FF8A80', '#FFD740'], speed: 4, life: 20, size: 4 },
            heal: { colors: ['#FFD600', '#FFEB3B', '#FFF9C4'], speed: 2, life: 30, size: 3, vy: -2 },
            explosion: { colors: ['#FF5722', '#FF9800', '#FFEB3B', '#FFF3E0'], speed: 6, life: 25, size: 6 },
            ice: { colors: ['#B3E5FC', '#81D4FA', '#4FC3F7', '#E1F5FE'], speed: 3, life: 30, size: 4 },
            ultimate: { colors: ['#E040FB', '#EA80FC', '#FFD740', '#FF5252'], speed: 5, life: 35, size: 5 },
            pea: { colors: ['#4CAF50', '#81C784', '#A5D6A7'], speed: 3, life: 15, size: 3 },
            zombie: { colors: ['#78909C', '#90A4AE', '#546E7A'], speed: 3, life: 15, size: 3 }
        };

        const config = configs[type] || configs.hit;

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = config.speed * (0.5 + Math.random() * 0.5);
            this.particles.push({
                x: x + (Math.random() - 0.5) * 20,
                y: y + (Math.random() - 0.5) * 20,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed + (config.vy || 0),
                life: config.life + Math.floor(Math.random() * 10),
                maxLife: config.life + 10,
                size: config.size * (0.5 + Math.random() * 0.5),
                color: config.colors[Math.floor(Math.random() * config.colors.length)],
                type: type
            });
        }
    }

    /**
     * 更新和绘制粒子
     */
    updateAndDrawParticles() {
        const ctx = this.ctx;

        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // 微重力
            p.life--;

            if (p.life <= 0) return false;

            const alpha = p.life / p.maxLife;
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;

            if (p.type === 'ice') {
                // 冰晶形状
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.life * 0.1);
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            } else if (p.type === 'ultimate') {
                // 发光球
                ctx.shadowColor = p.color;
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
            } else {
                // 普通圆形粒子
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.globalAlpha = 1;
            return true;
        });
    }

    /**
     * 屏幕震动（支持叠加）
     */
    shake(intensity, duration) {
        // 如果新震动更强，或者当前没有震动，则替换
        if (intensity > this.screenShake.intensity || this.screenShake.duration <= 0) {
            this.screenShake.intensity = intensity;
            this.screenShake.duration = duration;
        } else {
            // 否则累加强度（取较大值）和持续时间
            this.screenShake.intensity = Math.max(this.screenShake.intensity, intensity * 0.7);
            this.screenShake.duration = Math.max(this.screenShake.duration, duration * 0.8);
        }
    }

    /**
     * 更新屏幕震动
     */
    updateShake() {
        if (this.screenShake.duration > 0) {
            this.screenShake.duration--;
            // 震动强度随时间衰减
            const decay = this.screenShake.duration / 15; // 15帧内衰减
            const currentIntensity = this.screenShake.intensity * Math.min(1, decay);
            this.screenShake.x = (Math.random() - 0.5) * currentIntensity;
            this.screenShake.y = (Math.random() - 0.5) * currentIntensity;
            this.ctx.translate(this.screenShake.x, this.screenShake.y);
        } else {
            this.screenShake.x = 0;
            this.screenShake.y = 0;
            this.screenShake.intensity = 0;
        }
    }

    /**
     * 绘制伤害数字
     */
    drawDamageNumber(x, y, damage, isHeal) {
        const ctx = this.ctx;
        ctx.save();
        ctx.font = 'bold 20px Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = isHeal ? '#4CAF50' : '#FF5252';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        const text = isHeal ? `+${damage}` : `-${damage}`;
        ctx.strokeText(text, x, y);
        ctx.fillText(text, x, y);
        ctx.restore();
    }
}
