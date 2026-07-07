/**
 * 植物大战僵尸 - 角色数据定义
 * 包含10个角色的属性、招式和Canvas绘制函数
 */

// ========== 角色基础数据 ==========

const CHARACTER_DATA = {
    // ===== 植物阵营 =====
    peashooter: {
        name: '豌豆射手',
        faction: 'plant',
        description: '均衡型远程攻击手',
        color: '#4CAF50',
        colorDark: '#2E7D32',
        hp: 100,
        speed: 4.5,
        jumpForce: 12,
        defense: 0,
        width: 50,
        height: 70,
        attacks: {
            normal: { name: '豌豆射击', damage: 8, range: 280, startup: 8, active: 6, recovery: 12, knockback: 1, energyGain: 8, type: 'projectile' },
            special: { name: '三连豌豆', damage: 6, range: 300, startup: 10, active: 20, recovery: 18, knockback: 2, energyGain: 12, type: 'projectile', hits: 3 },
            ultimate: { name: '豌豆暴雨', damage: 45, range: 350, startup: 15, active: 40, recovery: 25, knockback: 4, energyCost: 100, type: 'ultimate' },
            forwardAttack: { name: '穿透豌豆', damage: 10, range: 200, startup: 6, active: 8, recovery: 10, knockback: 2, energyGain: 8, type: 'projectile' },
            downAttack: { name: '低射豌豆', damage: 9, range: 250, startup: 7, active: 6, recovery: 10, knockback: 1, energyGain: 7, type: 'projectile' },
            upAttack: { name: '高射豌豆', damage: 9, range: 240, startup: 7, active: 6, recovery: 10, knockback: 1, energyGain: 7, type: 'projectile' },
            backAttack: { name: '后撤射击', damage: 7, range: 260, startup: 6, active: 6, recovery: 8, knockback: 1, energyGain: 6, type: 'projectile' },
            forwardSpecial: { name: '火焰豌豆', damage: 14, range: 280, startup: 8, active: 10, recovery: 14, knockback: 3, energyGain: 12, type: 'projectile' },
            downSpecial: { name: '毒液豌豆', damage: 12, range: 260, startup: 9, active: 8, recovery: 12, knockback: 2, energyGain: 10, type: 'projectile', effect: 'slow' }
        }
    },
    sunflower: {
        name: '向日葵',
        faction: 'plant',
        description: '辅助型，可回复生命',
        color: '#FFD600',
        colorDark: '#F9A825',
        hp: 90,
        speed: 4,
        jumpForce: 11,
        defense: 0,
        width: 45,
        height: 65,
        attacks: {
            normal: { name: '花瓣攻击', damage: 7, range: 60, startup: 6, active: 5, recovery: 10, knockback: 1, energyGain: 10, type: 'melee' },
            special: { name: '阳光治愈', damage: 0, range: 0, startup: 15, active: 30, recovery: 10, knockback: 0, energyGain: 5, type: 'heal', healAmount: 20 },
            ultimate: { name: '向日葵风暴', damage: 40, range: 200, startup: 12, active: 35, recovery: 20, knockback: 4, energyCost: 100, type: 'ultimate' },
            forwardAttack: { name: '花瓣冲刺', damage: 9, range: 100, startup: 5, active: 8, recovery: 10, knockback: 2, energyGain: 9, type: 'dash' },
            downAttack: { name: '低扫花瓣', damage: 8, range: 70, startup: 5, active: 6, recovery: 8, knockback: 1, energyGain: 8, type: 'melee' },
            upAttack: { name: '花瓣上挑', damage: 8, range: 65, startup: 5, active: 6, recovery: 8, knockback: 2, energyGain: 8, type: 'melee' },
            backAttack: { name: '后撤花瓣', damage: 6, range: 60, startup: 5, active: 5, recovery: 8, knockback: 1, energyGain: 6, type: 'melee' },
            forwardSpecial: { name: '阳光冲刺', damage: 13, range: 120, startup: 7, active: 10, recovery: 12, knockback: 3, energyGain: 12, type: 'dash' },
            downSpecial: { name: '治愈之光', damage: 0, range: 0, startup: 12, active: 20, recovery: 8, knockback: 0, energyGain: 5, type: 'heal', healAmount: 12 }
        }
    },
    wallnut: {
        name: '坚果墙',
        faction: 'plant',
        description: '重装坦克，高防低速',
        color: '#8D6E63',
        colorDark: '#5D4037',
        hp: 130,
        speed: 3,
        jumpForce: 9,
        defense: 5,
        width: 60,
        height: 65,
        attacks: {
            normal: { name: '坚果拳', damage: 12, range: 55, startup: 10, active: 6, recovery: 14, knockback: 3, energyGain: 10, type: 'melee' },
            special: { name: '坚果滚动', damage: 18, range: 200, startup: 12, active: 20, recovery: 16, knockback: 4, energyGain: 15, type: 'dash' },
            ultimate: { name: '坚果堡垒', damage: 50, range: 120, startup: 18, active: 30, recovery: 20, knockback: 6, energyCost: 100, type: 'ultimate' },
            forwardAttack: { name: '坚果冲撞', damage: 14, range: 100, startup: 8, active: 8, recovery: 12, knockback: 4, energyGain: 10, type: 'dash' },
            downAttack: { name: '低滚碾压', damage: 12, range: 80, startup: 7, active: 8, recovery: 10, knockback: 3, energyGain: 8, type: 'melee' },
            upAttack: { name: '上砸', damage: 13, range: 60, startup: 8, active: 6, recovery: 12, knockback: 4, energyGain: 9, type: 'melee' },
            backAttack: { name: '后撤坚果', damage: 10, range: 55, startup: 7, active: 6, recovery: 10, knockback: 2, energyGain: 7, type: 'melee' },
            forwardSpecial: { name: '坚果冲锋', damage: 20, range: 140, startup: 10, active: 12, recovery: 14, knockback: 6, energyGain: 14, type: 'dash' },
            downSpecial: { name: '大地震击', damage: 18, range: 100, startup: 10, active: 10, recovery: 14, knockback: 5, energyGain: 12, type: 'melee' }
        }
    },
    cherrybomb: {
        name: '樱桃炸弹',
        faction: 'plant',
        description: '爆发型近战，高伤害',
        color: '#D32F2F',
        colorDark: '#B71C1C',
        hp: 85,
        speed: 4.5,
        jumpForce: 12,
        defense: 0,
        width: 50,
        height: 60,
        attacks: {
            normal: { name: '爆炸拳', damage: 10, range: 55, startup: 7, active: 5, recovery: 12, knockback: 2, energyGain: 10, type: 'melee' },
            special: { name: '连锁爆炸', damage: 22, range: 130, startup: 14, active: 10, recovery: 20, knockback: 5, energyGain: 18, type: 'melee' },
            ultimate: { name: '双子核爆', damage: 60, range: 200, startup: 20, active: 25, recovery: 30, knockback: 8, energyCost: 100, type: 'ultimate' },
            forwardAttack: { name: '爆炸突进', damage: 13, range: 100, startup: 6, active: 8, recovery: 10, knockback: 3, energyGain: 10, type: 'dash' },
            downAttack: { name: '低爆冲击', damage: 11, range: 70, startup: 6, active: 6, recovery: 10, knockback: 2, energyGain: 8, type: 'melee' },
            upAttack: { name: '上挑爆炸', damage: 12, range: 65, startup: 6, active: 6, recovery: 10, knockback: 3, energyGain: 9, type: 'melee' },
            backAttack: { name: '后撤爆破', damage: 9, range: 60, startup: 5, active: 5, recovery: 8, knockback: 2, energyGain: 7, type: 'melee' },
            forwardSpecial: { name: '樱桃冲刺', damage: 18, range: 120, startup: 8, active: 10, recovery: 14, knockback: 5, energyGain: 14, type: 'dash' },
            downSpecial: { name: '地雷爆炸', damage: 20, range: 100, startup: 10, active: 10, recovery: 14, knockback: 4, energyGain: 12, type: 'melee' }
        }
    },
    snowpea: {
        name: '寒冰射手',
        faction: 'plant',
        description: '控制型，减速敌人',
        color: '#29B6F6',
        colorDark: '#0277BD',
        hp: 95,
        speed: 4.5,
        jumpForce: 12,
        defense: 0,
        width: 50,
        height: 70,
        attacks: {
            normal: { name: '冰豌豆', damage: 7, range: 260, startup: 8, active: 6, recovery: 12, knockback: 1, energyGain: 8, type: 'projectile', effect: 'slow' },
            special: { name: '冰冻波', damage: 15, range: 150, startup: 12, active: 12, recovery: 16, knockback: 3, energyGain: 14, type: 'melee', effect: 'freeze' },
            ultimate: { name: '暴风雪', damage: 42, range: 300, startup: 15, active: 35, recovery: 22, knockback: 4, energyCost: 100, type: 'ultimate', effect: 'freeze' },
            forwardAttack: { name: '冰锥突刺', damage: 10, range: 140, startup: 6, active: 8, recovery: 10, knockback: 2, energyGain: 8, type: 'projectile', effect: 'slow' },
            downAttack: { name: '冰面滑射', damage: 8, range: 220, startup: 7, active: 6, recovery: 10, knockback: 1, energyGain: 7, type: 'projectile', effect: 'slow' },
            upAttack: { name: '冰棱上射', damage: 9, range: 200, startup: 7, active: 6, recovery: 10, knockback: 2, energyGain: 7, type: 'projectile' },
            backAttack: { name: '后撤冰弹', damage: 6, range: 240, startup: 6, active: 6, recovery: 8, knockback: 1, energyGain: 6, type: 'projectile', effect: 'slow' },
            forwardSpecial: { name: '冰冻突进', damage: 14, range: 160, startup: 8, active: 10, recovery: 12, knockback: 3, energyGain: 12, type: 'projectile', effect: 'freeze' },
            downSpecial: { name: '冰霜新星', damage: 16, range: 120, startup: 10, active: 10, recovery: 14, knockback: 2, energyGain: 10, type: 'melee', effect: 'freeze' }
        }
    },

    // ===== 僵尸阵营 =====
    zombie_basic: {
        name: '普通僵尸',
        faction: 'zombie',
        description: '均衡型，标准战斗',
        color: '#78909C',
        colorDark: '#455A64',
        hp: 110,
        speed: 4.5,
        jumpForce: 11,
        defense: 0,
        width: 48,
        height: 72,
        attacks: {
            normal: { name: '咬击', damage: 10, range: 120, startup: 4, active: 8, recovery: 8, knockback: 3, energyGain: 10, type: 'melee' },
            special: { name: '手臂伸长', damage: 16, range: 200, startup: 5, active: 12, recovery: 10, knockback: 4, energyGain: 14, type: 'melee' },
            ultimate: { name: '僵尸群袭', damage: 48, range: 220, startup: 10, active: 30, recovery: 15, knockback: 6, energyCost: 100, type: 'ultimate' },
            forwardAttack: { name: '前冲咬', damage: 12, range: 130, startup: 4, active: 8, recovery: 8, knockback: 3, energyGain: 10, type: 'dash' },
            downAttack: { name: '低扑', damage: 11, range: 100, startup: 4, active: 7, recovery: 8, knockback: 2, energyGain: 9, type: 'melee' },
            upAttack: { name: '上抓', damage: 11, range: 100, startup: 4, active: 7, recovery: 8, knockback: 3, energyGain: 9, type: 'melee' },
            backAttack: { name: '后撤咬', damage: 8, range: 100, startup: 4, active: 6, recovery: 7, knockback: 2, energyGain: 7, type: 'melee' },
            forwardSpecial: { name: '僵尸扑击', damage: 18, range: 160, startup: 5, active: 12, recovery: 10, knockback: 4, energyGain: 14, type: 'dash' },
            downSpecial: { name: '地面撕咬', damage: 20, range: 120, startup: 6, active: 10, recovery: 12, knockback: 3, energyGain: 12, type: 'melee' }
        }
    },
    zombie_conehead: {
        name: '路障僵尸',
        faction: 'zombie',
        description: '中等防御，路障攻击',
        color: '#FF8F00',
        colorDark: '#E65100',
        hp: 120,
        speed: 4.2,
        jumpForce: 10,
        defense: 3,
        width: 50,
        height: 75,
        attacks: {
            normal: { name: '路障投掷', damage: 11, range: 200, startup: 5, active: 10, recovery: 10, knockback: 3, energyGain: 10, type: 'projectile' },
            special: { name: '路障旋风', damage: 18, range: 130, startup: 6, active: 15, recovery: 12, knockback: 5, energyGain: 14, type: 'melee' },
            ultimate: { name: '路障碾压', damage: 50, range: 200, startup: 10, active: 28, recovery: 15, knockback: 8, energyCost: 100, type: 'ultimate' },
            forwardAttack: { name: '路障冲撞', damage: 13, range: 130, startup: 5, active: 8, recovery: 10, knockback: 3, energyGain: 10, type: 'dash' },
            downAttack: { name: '低投路障', damage: 12, range: 180, startup: 5, active: 8, recovery: 10, knockback: 2, energyGain: 9, type: 'projectile' },
            upAttack: { name: '路障上挥', damage: 12, range: 110, startup: 5, active: 7, recovery: 10, knockback: 3, energyGain: 9, type: 'melee' },
            backAttack: { name: '后撤投掷', damage: 9, range: 180, startup: 5, active: 8, recovery: 8, knockback: 2, energyGain: 7, type: 'projectile' },
            forwardSpecial: { name: '路障冲锋', damage: 20, range: 160, startup: 6, active: 12, recovery: 12, knockback: 5, energyGain: 14, type: 'dash' },
            downSpecial: { name: '路障旋风斩', damage: 22, range: 120, startup: 7, active: 12, recovery: 12, knockback: 4, energyGain: 12, type: 'melee' }
        }
    },
    zombie_buckethead: {
        name: '铁桶僵尸',
        faction: 'zombie',
        description: '重装坦克，极高防御',
        color: '#90A4AE',
        colorDark: '#546E7A',
        hp: 150,
        speed: 3.5,
        jumpForce: 9,
        defense: 8,
        width: 55,
        height: 75,
        attacks: {
            normal: { name: '铁桶拳', damage: 14, range: 110, startup: 5, active: 8, recovery: 10, knockback: 5, energyGain: 10, type: 'melee' },
            special: { name: '铁桶弹射', damage: 22, range: 220, startup: 8, active: 12, recovery: 12, knockback: 5, energyGain: 15, type: 'projectile' },
            ultimate: { name: '铁桶风暴', damage: 55, range: 180, startup: 12, active: 30, recovery: 18, knockback: 8, energyCost: 100, type: 'ultimate' },
            forwardAttack: { name: '铁桶冲撞', damage: 16, range: 120, startup: 6, active: 8, recovery: 10, knockback: 4, energyGain: 10, type: 'dash' },
            downAttack: { name: '铁桶下砸', damage: 15, range: 100, startup: 6, active: 8, recovery: 10, knockback: 3, energyGain: 9, type: 'melee' },
            upAttack: { name: '铁桶上击', damage: 15, range: 100, startup: 6, active: 7, recovery: 10, knockback: 4, energyGain: 9, type: 'melee' },
            backAttack: { name: '后撤铁桶', damage: 11, range: 100, startup: 5, active: 6, recovery: 8, knockback: 3, energyGain: 7, type: 'melee' },
            forwardSpecial: { name: '铁桶重击', damage: 24, range: 140, startup: 8, active: 12, recovery: 12, knockback: 6, energyGain: 14, type: 'dash' },
            downSpecial: { name: '铁桶震地', damage: 26, range: 120, startup: 9, active: 10, recovery: 12, knockback: 5, energyGain: 12, type: 'melee' }
        }
    },
    zombie_polevault: {
        name: '撑杆僵尸',
        faction: 'zombie',
        description: '高机动性，跳跃攻击',
        color: '#66BB6A',
        colorDark: '#388E3C',
        hp: 95,
        speed: 6,
        jumpForce: 14,
        defense: 0,
        width: 45,
        height: 72,
        attacks: {
            normal: { name: '撑杆刺', damage: 9, range: 120, startup: 3, active: 6, recovery: 7, knockback: 3, energyGain: 9, type: 'melee' },
            special: { name: '撑杆跳跃', damage: 18, range: 160, startup: 4, active: 15, recovery: 10, knockback: 4, energyGain: 14, type: 'dash' },
            ultimate: { name: '撑杆连击', damage: 46, range: 190, startup: 6, active: 35, recovery: 14, knockback: 6, energyCost: 100, type: 'ultimate' },
            forwardAttack: { name: '撑杆突刺', damage: 11, range: 140, startup: 3, active: 7, recovery: 7, knockback: 3, energyGain: 9, type: 'dash' },
            downAttack: { name: '撑杆横扫', damage: 10, range: 110, startup: 3, active: 6, recovery: 7, knockback: 2, energyGain: 8, type: 'melee' },
            upAttack: { name: '撑杆上挑', damage: 10, range: 110, startup: 3, active: 6, recovery: 7, knockback: 3, energyGain: 8, type: 'melee' },
            backAttack: { name: '后撤刺', damage: 8, range: 110, startup: 3, active: 5, recovery: 6, knockback: 2, energyGain: 7, type: 'melee' },
            forwardSpecial: { name: '撑杆飞刺', damage: 16, range: 180, startup: 4, active: 12, recovery: 10, knockback: 4, energyGain: 14, type: 'dash' },
            downSpecial: { name: '撑杆旋风', damage: 18, range: 130, startup: 5, active: 12, recovery: 10, knockback: 3, energyGain: 12, type: 'melee' }
        }
    },
    zombie_football: {
        name: '橄榄球僵尸',
        faction: 'zombie',
        description: '快速冲锋型',
        color: '#7B1FA2',
        colorDark: '#4A148C',
        hp: 120,
        speed: 6.5,
        jumpForce: 12,
        defense: 2,
        width: 55,
        height: 72,
        attacks: {
            normal: { name: '擒抱', damage: 12, range: 120, startup: 4, active: 8, recovery: 8, knockback: 4, energyGain: 10, type: 'melee' },
            special: { name: '冲锋撞击', damage: 22, range: 250, startup: 5, active: 20, recovery: 12, knockback: 6, energyGain: 16, type: 'dash' },
            ultimate: { name: '达阵冲刺', damage: 55, range: 280, startup: 8, active: 30, recovery: 18, knockback: 8, energyCost: 100, type: 'ultimate' },
            forwardAttack: { name: '冲锋擒抱', damage: 14, range: 140, startup: 4, active: 8, recovery: 8, knockback: 4, energyGain: 10, type: 'dash' },
            downAttack: { name: '滑铲', damage: 13, range: 120, startup: 4, active: 7, recovery: 8, knockback: 3, energyGain: 9, type: 'melee' },
            upAttack: { name: '上钩拳', damage: 13, range: 110, startup: 4, active: 7, recovery: 8, knockback: 4, energyGain: 9, type: 'melee' },
            backAttack: { name: '后撤擒抱', damage: 10, range: 110, startup: 4, active: 6, recovery: 7, knockback: 3, energyGain: 7, type: 'melee' },
            forwardSpecial: { name: '全速冲锋', damage: 24, range: 260, startup: 5, active: 18, recovery: 12, knockback: 6, energyGain: 16, type: 'dash' },
            downSpecial: { name: '铲地冲锋', damage: 20, range: 180, startup: 5, active: 14, recovery: 12, knockback: 4, energyGain: 14, type: 'dash' }
        }
    }
};

// 角色ID列表
const PLANT_IDS = ['peashooter', 'sunflower', 'wallnut', 'cherrybomb', 'snowpea'];
const ZOMBIE_IDS = ['zombie_basic', 'zombie_conehead', 'zombie_buckethead', 'zombie_polevault', 'zombie_football'];
const ALL_IDS = [...PLANT_IDS, ...ZOMBIE_IDS];

// ========== 角色绘制函数 ==========

const CharacterRenderer = {
    /**
     * 绘制角色主体
     */
    draw(ctx, charId, x, y, facing, frame, state, width, height) {
        ctx.save();
        // 翻转方向
        if (facing === -1) {
            ctx.translate(x, 0);
            ctx.scale(-1, 1);
            ctx.translate(-x, 0);
        }

        const drawFn = this.drawFunctions[charId];
        if (drawFn) {
            drawFn.call(this, ctx, x, y, frame, state, width, height);
        }

        ctx.restore();
    },

    /**
     * 绘制攻击特效
     */
    drawAttackEffect(ctx, charId, attackType, x, y, facing, frame, totalFrames) {
        ctx.save();
        if (facing === -1) {
            ctx.translate(x, 0);
            ctx.scale(-1, 1);
            ctx.translate(-x, 0);
        }

        const effectFn = this.effectFunctions[charId];
        if (effectFn) {
            effectFn.call(this, ctx, attackType, x, y, frame, totalFrames);
        }

        ctx.restore();
    },

    // ===== 各角色绘制实现 =====
    drawFunctions: {
        // 豌豆射手
        peashooter(ctx, x, y, frame, state, w, h) {
            const c = CHARACTER_DATA.peashooter;
            const bobY = state === 'idle' ? Math.sin(frame * 0.08) * 3 : 0;

            // 茎
            ctx.fillStyle = '#388E3C';
            ctx.fillRect(x - 4, y - 10, 8, 30);

            // 头部（大圆）
            ctx.fillStyle = c.color;
            ctx.beginPath();
            ctx.arc(x, y - 30 + bobY, 22, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = c.colorDark;
            ctx.beginPath();
            ctx.arc(x, y - 30 + bobY, 22, 0, Math.PI * 2);
            ctx.stroke();

            // 嘴巴/炮管
            ctx.fillStyle = '#2E7D32';
            ctx.fillRect(x + 12, y - 36 + bobY, 18, 12);
            ctx.fillStyle = '#1B5E20';
            ctx.beginPath();
            ctx.arc(x + 30, y - 30 + bobY, 6, 0, Math.PI * 2);
            ctx.fill();

            // 眼睛
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(x - 5, y - 34 + bobY, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 7, y - 34 + bobY, 3.5, 0, Math.PI * 2);
            ctx.fill();
            // 眼白高光
            ctx.fillStyle = '#FFF';
            ctx.beginPath();
            ctx.arc(x - 4, y - 35 + bobY, 1.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 8, y - 35 + bobY, 1.5, 0, Math.PI * 2);
            ctx.fill();

            // 叶子
            ctx.fillStyle = '#43A047';
            ctx.beginPath();
            ctx.ellipse(x - 18, y - 10, 14, 6, -0.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + 18, y - 5, 14, 6, 0.5, 0, Math.PI * 2);
            ctx.fill();

            // 攻击动画 - 炮管闪光
            if (state === 'attack') {
                ctx.fillStyle = '#FFEB3B';
                ctx.globalAlpha = 0.6 + Math.sin(frame * 0.3) * 0.4;
                ctx.beginPath();
                ctx.arc(x + 35, y - 30 + bobY, 8, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        },

        // 向日葵
        sunflower(ctx, x, y, frame, state, w, h) {
            const c = CHARACTER_DATA.sunflower;
            const bobY = Math.sin(frame * 0.06) * 2;

            // 茎
            ctx.fillStyle = '#388E3C';
            ctx.fillRect(x - 4, y - 8, 8, 28);

            // 叶子
            ctx.fillStyle = '#43A047';
            ctx.beginPath();
            ctx.ellipse(x - 15, y, 12, 5, -0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + 15, y + 5, 12, 5, 0.4, 0, Math.PI * 2);
            ctx.fill();

            // 花瓣
            const petalCount = 10;
            for (let i = 0; i < petalCount; i++) {
                const angle = (i / petalCount) * Math.PI * 2 + frame * 0.02;
                const px = x + Math.cos(angle) * 18;
                const py = y - 28 + bobY + Math.sin(angle) * 18;
                ctx.fillStyle = '#FFD600';
                ctx.beginPath();
                ctx.ellipse(px, py, 8, 5, angle, 0, Math.PI * 2);
                ctx.fill();
            }

            // 花心
            ctx.fillStyle = '#5D4037';
            ctx.beginPath();
            ctx.arc(x, y - 28 + bobY, 12, 0, Math.PI * 2);
            ctx.fill();

            // 花心纹理
            ctx.fillStyle = '#4E342E';
            for (let i = 0; i < 5; i++) {
                const dx = (Math.random() - 0.5) * 16;
                const dy = (Math.random() - 0.5) * 16;
                ctx.beginPath();
                ctx.arc(x + dx, y - 28 + bobY + dy, 2, 0, Math.PI * 2);
                ctx.fill();
            }

            // 眼睛
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(x - 5, y - 30 + bobY, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 5, y - 30 + bobY, 2.5, 0, Math.PI * 2);
            ctx.fill();

            // 微笑
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(x, y - 24 + bobY, 5, 0.1, Math.PI - 0.1);
            ctx.stroke();

            // 治愈特效
            if (state === 'heal') {
                ctx.fillStyle = '#FFEB3B';
                ctx.globalAlpha = 0.4 + Math.sin(frame * 0.15) * 0.3;
                ctx.beginPath();
                ctx.arc(x, y - 20, 30 + Math.sin(frame * 0.1) * 10, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        },

        // 坚果墙
        wallnut(ctx, x, y, frame, state, w, h) {
            const c = CHARACTER_DATA.wallnut;

            // 身体（大椭圆）
            ctx.fillStyle = c.color;
            ctx.beginPath();
            ctx.ellipse(x, y - 20, 28, 32, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = c.colorDark;
            ctx.lineWidth = 2;
            ctx.stroke();

            // 裂纹纹理
            ctx.strokeStyle = '#6D4C41';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(x - 10, y - 35);
            ctx.lineTo(x - 5, y - 20);
            ctx.lineTo(x - 12, y - 5);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + 8, y - 32);
            ctx.lineTo(x + 12, y - 15);
            ctx.stroke();

            // 眼睛
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(x - 8, y - 25, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 8, y - 25, 4, 0, Math.PI * 2);
            ctx.fill();
            // 坚定的眼神
            ctx.fillStyle = '#FFF';
            ctx.beginPath();
            ctx.arc(x - 7, y - 26, 1.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 9, y - 26, 1.5, 0, Math.PI * 2);
            ctx.fill();

            // 嘴巴（严肃线）
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(x - 8, y - 14);
            ctx.lineTo(x + 8, y - 14);
            ctx.stroke();

            // 滚动动画
            if (state === 'attack') {
                ctx.save();
                ctx.translate(x, y - 20);
                ctx.rotate(frame * 0.2);
                ctx.strokeStyle = 'rgba(139, 110, 99, 0.5)';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(0, 0, 30, 0, Math.PI * 0.5);
                ctx.stroke();
                ctx.restore();
            }
        },

        // 樱桃炸弹
        cherrybomb(ctx, x, y, frame, state, w, h) {
            const c = CHARACTER_DATA.cherrybomb;
            const shake = state === 'attack' ? (Math.random() - 0.5) * 4 : 0;

            // 茎
            ctx.strokeStyle = '#388E3C';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(x - 8, y - 30);
            ctx.quadraticCurveTo(x, y - 55, x + 5, y - 50);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + 8, y - 30);
            ctx.quadraticCurveTo(x + 5, y - 50, x + 5, y - 50);
            ctx.stroke();

            // 叶子
            ctx.fillStyle = '#43A047';
            ctx.beginPath();
            ctx.ellipse(x + 2, y - 52, 10, 5, 0.3, 0, Math.PI * 2);
            ctx.fill();

            // 左樱桃
            ctx.fillStyle = c.color;
            ctx.beginPath();
            ctx.arc(x - 10 + shake, y - 15, 18, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = c.colorDark;
            ctx.beginPath();
            ctx.arc(x - 10 + shake, y - 15, 18, 0, Math.PI * 2);
            ctx.stroke();

            // 右樱桃
            ctx.fillStyle = c.color;
            ctx.beginPath();
            ctx.arc(x + 10 + shake, y - 15, 18, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = c.colorDark;
            ctx.beginPath();
            ctx.arc(x + 10 + shake, y - 15, 18, 0, Math.PI * 2);
            ctx.stroke();

            // 愤怒表情
            ctx.fillStyle = '#000';
            // 左眼
            ctx.beginPath();
            ctx.arc(x - 14, y - 18, 3, 0, Math.PI * 2);
            ctx.fill();
            // 右眼
            ctx.beginPath();
            ctx.arc(x + 6, y - 18, 3, 0, Math.PI * 2);
            ctx.fill();
            // 愤怒嘴
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(x - 2, y - 8, 6, 0.2, Math.PI - 0.2);
            ctx.stroke();

            // 爆炸发光
            if (state === 'attack') {
                ctx.fillStyle = '#FF5722';
                ctx.globalAlpha = 0.3 + Math.sin(frame * 0.4) * 0.2;
                ctx.beginPath();
                ctx.arc(x, y - 15, 35, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        },

        // 寒冰射手
        snowpea(ctx, x, y, frame, state, w, h) {
            const c = CHARACTER_DATA.snowpea;
            const bobY = Math.sin(frame * 0.07) * 2;

            // 茎
            ctx.fillStyle = '#0277BD';
            ctx.fillRect(x - 4, y - 10, 8, 30);

            // 头部
            ctx.fillStyle = c.color;
            ctx.beginPath();
            ctx.arc(x, y - 30 + bobY, 22, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = c.colorDark;
            ctx.lineWidth = 2;
            ctx.stroke();

            // 冰霜纹理
            ctx.fillStyle = '#B3E5FC';
            ctx.globalAlpha = 0.4;
            ctx.beginPath();
            ctx.arc(x - 5, y - 35 + bobY, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;

            // 炮管
            ctx.fillStyle = '#0277BD';
            ctx.fillRect(x + 12, y - 36 + bobY, 18, 12);
            ctx.fillStyle = '#01579B';
            ctx.beginPath();
            ctx.arc(x + 30, y - 30 + bobY, 6, 0, Math.PI * 2);
            ctx.fill();

            // 冰晶装饰
            ctx.strokeStyle = '#B3E5FC';
            ctx.lineWidth = 1.5;
            for (let i = 0; i < 3; i++) {
                const angle = (i / 3) * Math.PI * 2 + frame * 0.03;
                ctx.beginPath();
                ctx.moveTo(x + Math.cos(angle) * 25, y - 30 + bobY + Math.sin(angle) * 25);
                ctx.lineTo(x + Math.cos(angle) * 30, y - 30 + bobY + Math.sin(angle) * 30);
                ctx.stroke();
            }

            // 眼睛
            ctx.fillStyle = '#01579B';
            ctx.beginPath();
            ctx.arc(x - 5, y - 34 + bobY, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 7, y - 34 + bobY, 3.5, 0, Math.PI * 2);
            ctx.fill();

            // 冰冻特效
            if (state === 'attack') {
                ctx.fillStyle = '#E1F5FE';
                ctx.globalAlpha = 0.5;
                ctx.beginPath();
                ctx.arc(x + 35, y - 30 + bobY, 12, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        },

        // 普通僵尸
        zombie_basic(ctx, x, y, frame, state, w, h) {
            const c = CHARACTER_DATA.zombie_basic;
            const walkBob = state === 'walk' ? Math.sin(frame * 0.15) * 3 : 0;
            const armSwing = state === 'walk' ? Math.sin(frame * 0.12) * 15 : 0;

            // 身体
            ctx.fillStyle = '#546E7A';
            ctx.fillRect(x - 12, y - 20, 24, 30);

            // 头
            ctx.fillStyle = '#78909C';
            ctx.beginPath();
            ctx.arc(x, y - 32, 16, 0, Math.PI * 2);
            ctx.fill();

            // 烂脸纹理
            ctx.fillStyle = '#607D8B';
            ctx.beginPath();
            ctx.arc(x + 5, y - 28, 4, 0, Math.PI * 2);
            ctx.fill();

            // 眼睛（一大一小）
            ctx.fillStyle = '#F44336';
            ctx.beginPath();
            ctx.arc(x - 5, y - 34, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(x - 5, y - 34, 1.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#F44336';
            ctx.beginPath();
            ctx.arc(x + 6, y - 33, 2.5, 0, Math.PI * 2);
            ctx.fill();

            // 嘴
            ctx.strokeStyle = '#B71C1C';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(x - 5, y - 24);
            ctx.lineTo(x + 3, y - 23);
            ctx.stroke();

            // 手臂（僵尸式前伸）
            ctx.strokeStyle = '#78909C';
            ctx.lineWidth = 5;
            ctx.lineCap = 'round';
            // 前臂
            ctx.beginPath();
            ctx.moveTo(x + 12, y - 15);
            ctx.lineTo(x + 28 + armSwing * 0.3, y - 20 + armSwing * 0.5);
            ctx.stroke();
            // 后臂
            ctx.beginPath();
            ctx.moveTo(x - 12, y - 15);
            ctx.lineTo(x - 22, y - 25 + armSwing * 0.3);
            ctx.stroke();

            // 腿
            ctx.strokeStyle = '#455A64';
            ctx.lineWidth = 5;
            const legSwing = state === 'walk' ? Math.sin(frame * 0.12) * 10 : 0;
            ctx.beginPath();
            ctx.moveTo(x - 6, y + 10);
            ctx.lineTo(x - 10 + legSwing, y + 25 + walkBob);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + 6, y + 10);
            ctx.lineTo(x + 10 - legSwing, y + 25 - walkBob);
            ctx.stroke();
        },

        // 路障僵尸
        zombie_conehead(ctx, x, y, frame, state, w, h) {
            const c = CHARACTER_DATA.zombie_conehead;

            // 先画身体（复用普通僵尸基础）
            this.drawFunctions.zombie_basic.call(this, ctx, x, y, frame, state, w, h);

            // 路锥
            ctx.fillStyle = '#FF8F00';
            ctx.beginPath();
            ctx.moveTo(x, y - 60);
            ctx.lineTo(x - 12, y - 35);
            ctx.lineTo(x + 12, y - 35);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#E65100';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // 路锥条纹
            ctx.fillStyle = '#FFB300';
            ctx.fillRect(x - 9, y - 45, 18, 3);
            ctx.fillRect(x - 7, y - 52, 14, 3);
        },

        // 铁桶僵尸
        zombie_buckethead(ctx, x, y, frame, state, w, h) {
            // 先画身体
            this.drawFunctions.zombie_basic.call(this, ctx, x, y, frame, state, w, h);

            // 铁桶
            ctx.fillStyle = '#90A4AE';
            ctx.fillRect(x - 14, y - 50, 28, 25);
            ctx.strokeStyle = '#546E7A';
            ctx.lineWidth = 2;
            ctx.strokeRect(x - 14, y - 50, 28, 25);

            // 铁桶提手
            ctx.strokeStyle = '#78909C';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(x, y - 55, 10, Math.PI, 0);
            ctx.stroke();

            // 铁桶高光
            ctx.fillStyle = '#B0BEC5';
            ctx.fillRect(x - 10, y - 48, 4, 18);
        },

        // 撑杆僵尸
        zombie_polevault(ctx, x, y, frame, state, w, h) {
            const c = CHARACTER_DATA.zombie_polevault;

            // 身体（更瘦）
            ctx.fillStyle = '#455A64';
            ctx.fillRect(x - 10, y - 18, 20, 28);

            // 头
            ctx.fillStyle = '#66BB6A';
            ctx.beginPath();
            ctx.arc(x, y - 30, 14, 0, Math.PI * 2);
            ctx.fill();

            // 帽子
            ctx.fillStyle = '#2E7D32';
            ctx.fillRect(x - 16, y - 42, 32, 8);
            ctx.fillRect(x - 10, y - 48, 20, 8);

            // 眼睛
            ctx.fillStyle = '#F44336';
            ctx.beginPath();
            ctx.arc(x - 4, y - 32, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 5, y - 31, 2, 0, Math.PI * 2);
            ctx.fill();

            // 撑杆
            ctx.strokeStyle = '#795548';
            ctx.lineWidth = 4;
            ctx.lineCap = 'round';
            const poleAngle = state === 'attack' ? -0.8 + Math.sin(frame * 0.2) * 0.3 : -0.3;
            ctx.save();
            ctx.translate(x + 14, y - 10);
            ctx.rotate(poleAngle);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -60);
            ctx.stroke();
            // 撑杆顶端
            ctx.fillStyle = '#5D4037';
            ctx.beginPath();
            ctx.arc(0, -60, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // 手臂
            ctx.strokeStyle = '#66BB6A';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(x + 10, y - 12);
            ctx.lineTo(x + 20, y - 18);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x - 10, y - 12);
            ctx.lineTo(x - 20, y - 8);
            ctx.stroke();

            // 腿
            ctx.strokeStyle = '#455A64';
            ctx.lineWidth = 4;
            const legSwing = state === 'walk' ? Math.sin(frame * 0.14) * 12 : 0;
            ctx.beginPath();
            ctx.moveTo(x - 5, y + 10);
            ctx.lineTo(x - 8 + legSwing, y + 25);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + 5, y + 10);
            ctx.lineTo(x + 8 - legSwing, y + 25);
            ctx.stroke();
        },

        // 橄榄球僵尸
        zombie_football(ctx, x, y, frame, state, w, h) {
            const c = CHARACTER_DATA.zombie_football;

            // 身体（更壮）
            ctx.fillStyle = '#4A148C';
            ctx.fillRect(x - 14, y - 18, 28, 30);

            // 头
            ctx.fillStyle = '#7B1FA2';
            ctx.beginPath();
            ctx.arc(x, y - 30, 15, 0, Math.PI * 2);
            ctx.fill();

            // 头盔
            ctx.fillStyle = '#6A1B9A';
            ctx.beginPath();
            ctx.arc(x, y - 33, 17, Math.PI, 0);
            ctx.fill();
            // 面罩
            ctx.strokeStyle = '#4A148C';
            ctx.lineWidth = 2;
            for (let i = -2; i <= 2; i++) {
                ctx.beginPath();
                ctx.moveTo(x + i * 5, y - 38);
                ctx.lineTo(x + i * 5, y - 25);
                ctx.stroke();
            }

            // 眼睛
            ctx.fillStyle = '#F44336';
            ctx.beginPath();
            ctx.arc(x - 5, y - 32, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 5, y - 32, 3, 0, Math.PI * 2);
            ctx.fill();

            // 护肩
            ctx.fillStyle = '#9C27B0';
            ctx.beginPath();
            ctx.ellipse(x - 18, y - 12, 10, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + 18, y - 12, 10, 6, 0, 0, Math.PI * 2);
            ctx.fill();

            // 手臂
            ctx.strokeStyle = '#7B1FA2';
            ctx.lineWidth = 6;
            ctx.lineCap = 'round';
            const armSwing = state === 'attack' ? Math.sin(frame * 0.2) * 20 : 0;
            ctx.beginPath();
            ctx.moveTo(x + 14, y - 10);
            ctx.lineTo(x + 25, y - 5 + armSwing);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x - 14, y - 10);
            ctx.lineTo(x - 25, y - 5 - armSwing);
            ctx.stroke();

            // 腿
            ctx.strokeStyle = '#4A148C';
            ctx.lineWidth = 6;
            const legSwing = state === 'walk' ? Math.sin(frame * 0.14) * 12 : 0;
            ctx.beginPath();
            ctx.moveTo(x - 7, y + 12);
            ctx.lineTo(x - 10 + legSwing, y + 28);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + 7, y + 12);
            ctx.lineTo(x + 10 - legSwing, y + 28);
            ctx.stroke();

            // 冲刺特效
            if (state === 'attack') {
                ctx.strokeStyle = '#CE93D8';
                ctx.globalAlpha = 0.5;
                ctx.lineWidth = 2;
                for (let i = 0; i < 3; i++) {
                    ctx.beginPath();
                    ctx.moveTo(x - 30 - i * 15, y - 15 + i * 8);
                    ctx.lineTo(x - 40 - i * 15, y - 15 + i * 8);
                    ctx.stroke();
                }
                ctx.globalAlpha = 1;
            }
        }
    },

    // ===== 攻击特效绘制 =====
    effectFunctions: {
        // 豌豆射手 - 豌豆子弹
        peashooter(ctx, attackType, x, y, frame, totalFrames) {
            if (attackType === 'normal' || attackType === 'special') {
                const count = attackType === 'special' ? 3 : 1;
                for (let i = 0; i < count; i++) {
                    const offset = i * 15;
                    const progress = frame / totalFrames;
                    const bx = x + 30 + offset + progress * 80;
                    const by = y - 30 + (i - 1) * 8;
                    ctx.fillStyle = '#4CAF50';
                    ctx.beginPath();
                    ctx.arc(bx, by, 6, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#81C784';
                    ctx.beginPath();
                    ctx.arc(bx - 1, by - 2, 2.5, 0, Math.PI * 2);
                    ctx.fill();
                }
            } else if (attackType === 'ultimate') {
                // 豌豆暴雨
                const progress = frame / totalFrames;
                for (let i = 0; i < 8; i++) {
                    const bx = x + (Math.sin(i * 1.5 + frame * 0.1) * 100) + 50;
                    const by = y - 80 + (frame * 3 + i * 30) % 100;
                    ctx.fillStyle = '#4CAF50';
                    ctx.globalAlpha = 0.7;
                    ctx.beginPath();
                    ctx.arc(bx, by, 7, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            }
        },

        // 向日葵 - 阳光
        sunflower(ctx, attackType, x, y, frame, totalFrames) {
            if (attackType === 'special') {
                const progress = frame / totalFrames;
                ctx.fillStyle = '#FFD600';
                ctx.globalAlpha = 0.6 * (1 - progress);
                for (let i = 0; i < 6; i++) {
                    const angle = (i / 6) * Math.PI * 2 + frame * 0.05;
                    const r = 20 + progress * 40;
                    ctx.beginPath();
                    ctx.arc(x + Math.cos(angle) * r, y - 20 + Math.sin(angle) * r, 5, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            } else if (attackType === 'ultimate') {
                const progress = frame / totalFrames;
                ctx.fillStyle = '#FFEB3B';
                ctx.globalAlpha = 0.5;
                ctx.beginPath();
                ctx.arc(x + 30, y - 20, 20 + progress * 60, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        },

        // 坚果墙 - 滚动
        wallnut(ctx, attackType, x, y, frame, totalFrames) {
            if (attackType === 'special') {
                const progress = frame / totalFrames;
                const bx = x + 30 + progress * 120;
                ctx.save();
                ctx.translate(bx, y - 15);
                ctx.rotate(frame * 0.3);
                ctx.fillStyle = '#8D6E63';
                ctx.beginPath();
                ctx.arc(0, 0, 18, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            } else if (attackType === 'ultimate') {
                ctx.fillStyle = '#A1887F';
                ctx.globalAlpha = 0.4;
                ctx.beginPath();
                ctx.arc(x, y - 20, 40 + Math.sin(frame * 0.1) * 10, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        },

        // 樱桃炸弹 - 爆炸
        cherrybomb(ctx, attackType, x, y, frame, totalFrames) {
            const progress = frame / totalFrames;
            const colors = ['#FF5722', '#FF9800', '#FFEB3B'];
            if (attackType === 'special') {
                for (let i = 0; i < 3; i++) {
                    const r = (15 + i * 12) * (0.5 + progress * 0.5);
                    ctx.fillStyle = colors[i];
                    ctx.globalAlpha = (1 - progress) * 0.6;
                    ctx.beginPath();
                    ctx.arc(x + 30, y - 15, r, 0, Math.PI * 2);
                    ctx.fill();
                }
            } else if (attackType === 'ultimate') {
                for (let i = 0; i < 5; i++) {
                    const r = (20 + i * 15) * (0.3 + progress * 0.7);
                    ctx.fillStyle = colors[i % 3];
                    ctx.globalAlpha = (1 - progress) * 0.5;
                    ctx.beginPath();
                    ctx.arc(x + 40 + Math.sin(i * 2) * 30, y - 15 + Math.cos(i * 2) * 20, r, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            ctx.globalAlpha = 1;
        },

        // 寒冰射手 - 冰弹
        snowpea(ctx, attackType, x, y, frame, totalFrames) {
            if (attackType === 'normal') {
                const progress = frame / totalFrames;
                const bx = x + 30 + progress * 100;
                ctx.fillStyle = '#29B6F6';
                ctx.beginPath();
                ctx.arc(bx, y - 30, 7, 0, Math.PI * 2);
                ctx.fill();
                // 冰霜尾迹
                ctx.fillStyle = '#B3E5FC';
                ctx.globalAlpha = 0.4;
                ctx.beginPath();
                ctx.arc(bx - 10, y - 30, 4, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            } else if (attackType === 'ultimate') {
                const progress = frame / totalFrames;
                ctx.fillStyle = '#E1F5FE';
                ctx.globalAlpha = 0.4;
                for (let i = 0; i < 6; i++) {
                    const bx = x + 50 + Math.sin(i + frame * 0.08) * 80;
                    const by = y - 40 + Math.cos(i * 1.5 + frame * 0.06) * 60;
                    ctx.beginPath();
                    // 雪花形状
                    for (let j = 0; j < 6; j++) {
                        const a = (j / 6) * Math.PI * 2;
                        ctx.lineTo(bx + Math.cos(a) * 10, by + Math.sin(a) * 10);
                        ctx.lineTo(bx + Math.cos(a + 0.3) * 5, by + Math.sin(a + 0.3) * 5);
                    }
                    ctx.closePath();
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            }
        },

        // 普通僵尸
        zombie_basic(ctx, attackType, x, y, frame, totalFrames) {
            if (attackType === 'special') {
                const progress = frame / totalFrames;
                ctx.strokeStyle = '#78909C';
                ctx.lineWidth = 6;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(x + 20, y - 15);
                ctx.lineTo(x + 20 + progress * 80, y - 20);
                ctx.stroke();
            } else if (attackType === 'ultimate') {
                const progress = frame / totalFrames;
                for (let i = 0; i < 4; i++) {
                    const bx = x + 30 + i * 25 + Math.sin(frame * 0.1 + i) * 10;
                    const by = y - 10 + Math.cos(frame * 0.08 + i * 0.5) * 15;
                    ctx.fillStyle = '#546E7A';
                    ctx.globalAlpha = 0.6 * (1 - progress * 0.5);
                    ctx.beginPath();
                    ctx.arc(bx, by, 12, 0, Math.PI * 2);
                    ctx.fill();
                    // 眼睛
                    ctx.fillStyle = '#F44336';
                    ctx.beginPath();
                    ctx.arc(bx - 3, by - 3, 2, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            }
        },

        // 路障僵尸
        zombie_conehead(ctx, attackType, x, y, frame, totalFrames) {
            if (attackType === 'normal') {
                const progress = frame / totalFrames;
                const bx = x + 30 + progress * 100;
                const by = y - 30 - Math.sin(progress * Math.PI) * 30;
                ctx.fillStyle = '#FF8F00';
                ctx.beginPath();
                ctx.moveTo(bx, by - 12);
                ctx.lineTo(bx - 8, by + 5);
                ctx.lineTo(bx + 8, by + 5);
                ctx.closePath();
                ctx.fill();
            } else if (attackType === 'ultimate') {
                const progress = frame / totalFrames;
                for (let i = 0; i < 3; i++) {
                    const angle = frame * 0.15 + (i / 3) * Math.PI * 2;
                    const r = 30 + progress * 40;
                    ctx.fillStyle = '#FF8F00';
                    ctx.globalAlpha = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(x + Math.cos(angle) * r + 20, y - 20 + Math.sin(angle) * r);
                    ctx.lineTo(x + Math.cos(angle) * r + 12, y - 20 + Math.sin(angle) * r + 15);
                    ctx.lineTo(x + Math.cos(angle) * r + 28, y - 20 + Math.sin(angle) * r + 15);
                    ctx.closePath();
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            }
        },

        // 铁桶僵尸
        zombie_buckethead(ctx, attackType, x, y, frame, totalFrames) {
            if (attackType === 'special') {
                const progress = frame / totalFrames;
                const bx = x + 30 + progress * 120;
                ctx.save();
                ctx.translate(bx, y - 25);
                ctx.rotate(frame * 0.2);
                ctx.fillStyle = '#90A4AE';
                ctx.fillRect(-10, -10, 20, 20);
                ctx.strokeStyle = '#546E7A';
                ctx.lineWidth = 2;
                ctx.strokeRect(-10, -10, 20, 20);
                ctx.restore();
            } else if (attackType === 'ultimate') {
                const progress = frame / totalFrames;
                ctx.fillStyle = '#B0BEC5';
                ctx.globalAlpha = 0.4;
                ctx.beginPath();
                ctx.arc(x + 30, y - 20, 30 + progress * 50, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        },

        // 撑杆僵尸
        zombie_polevault(ctx, attackType, x, y, frame, totalFrames) {
            if (attackType === 'special') {
                const progress = frame / totalFrames;
                ctx.strokeStyle = '#795548';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(x + 15, y - 10);
                ctx.lineTo(x + 15 + Math.cos(-progress * Math.PI) * 40, y - 10 + Math.sin(-progress * Math.PI) * 50);
                ctx.stroke();
            } else if (attackType === 'ultimate') {
                const progress = frame / totalFrames;
                for (let i = 0; i < 4; i++) {
                    const t = (progress + i * 0.15) % 1;
                    const bx = x + 20 + t * 100;
                    const by = y - 20 - Math.sin(t * Math.PI) * 50;
                    ctx.fillStyle = '#66BB6A';
                    ctx.globalAlpha = 0.5 * (1 - t);
                    ctx.beginPath();
                    ctx.arc(bx, by, 10, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            }
        },

        // 橄榄球僵尸
        zombie_football(ctx, attackType, x, y, frame, totalFrames) {
            if (attackType === 'special') {
                const progress = frame / totalFrames;
                ctx.fillStyle = '#7B1FA2';
                ctx.globalAlpha = 0.5;
                ctx.beginPath();
                const bx = x + 20 + progress * 120;
                ctx.ellipse(bx, y - 15, 20, 12, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            } else if (attackType === 'ultimate') {
                const progress = frame / totalFrames;
                // 冲锋线条
                ctx.strokeStyle = '#CE93D8';
                ctx.lineWidth = 3;
                ctx.globalAlpha = 0.6;
                for (let i = 0; i < 5; i++) {
                    ctx.beginPath();
                    ctx.moveTo(x - 20 - i * 20, y - 20 + (i - 2) * 10);
                    ctx.lineTo(x - 40 - i * 20, y - 20 + (i - 2) * 10);
                    ctx.stroke();
                }
                ctx.globalAlpha = 1;
            }
        }
    }
};
