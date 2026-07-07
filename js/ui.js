/**
 * 植物大战僵尸 - UI系统
 * 菜单、角色选择、战斗HUD、结算画面
 */

class GameUI {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;

        // 选人界面状态
        this.selectedChar = [0, 0]; // 玩家1、玩家2当前选中索引
        this.charLists = [PLANT_IDS, ZOMBIE_IDS]; // 玩家1可选植物，玩家2可选僵尸
        this.confirmed = [false, false];

        // 浮动文字
        this.floatingTexts = [];

        // 按钮区域（用于点击检测）
        this.buttons = {};
    }

    /**
     * 绘制主菜单
     */
    drawMainMenu(frame) {
        const ctx = this.ctx;

        // 背景
        const grad = ctx.createLinearGradient(0, 0, 0, this.height);
        grad.addColorStop(0, '#1B5E20');
        grad.addColorStop(0.5, '#2E7D32');
        grad.addColorStop(1, '#388E3C');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, this.width, this.height);

        // 装饰图案 - 草地波浪
        ctx.fillStyle = '#4CAF50';
        ctx.beginPath();
        ctx.moveTo(0, this.height - 80);
        for (let i = 0; i <= this.width; i += 40) {
            ctx.quadraticCurveTo(
                i + 20, this.height - 80 + Math.sin(i * 0.02 + frame * 0.02) * 15,
                i + 40, this.height - 80
            );
        }
        ctx.lineTo(this.width, this.height);
        ctx.lineTo(0, this.height);
        ctx.closePath();
        ctx.fill();

        // 标题
        ctx.save();
        ctx.textAlign = 'center';

        // 标题阴影
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.font = 'bold 56px Arial';
        ctx.fillText('植物大战僵尸', this.width / 2 + 3, 163);

        // 标题主体
        ctx.fillStyle = '#FFD600';
        ctx.font = 'bold 56px Arial';
        ctx.fillText('植物大战僵尸', this.width / 2, 160);

        // 副标题
        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 28px Arial';
        ctx.fillText('⚔ 双人对战 ⚔', this.width / 2, 210);

        // 角色展示动画
        const plantChar = PLANT_IDS[Math.floor(frame / 60) % PLANT_IDS.length];
        const zombieChar = ZOMBIE_IDS[Math.floor(frame / 60) % ZOMBIE_IDS.length];

        // VS 标志
        ctx.fillStyle = '#FF5722';
        ctx.font = 'bold 48px Arial';
        ctx.fillText('VS', this.width / 2, this.height / 2 + 20);

        // 左右角色预览
        CharacterRenderer.draw(ctx, plantChar, this.width / 2 - 120, this.height / 2 + 60, 1, frame, 'idle', 50, 70);
        CharacterRenderer.draw(ctx, zombieChar, this.width / 2 + 120, this.height / 2 + 60, -1, frame, 'idle', 50, 70);

        // 开始按钮
        const btnX = this.width / 2 - 100;
        const btnY = this.height - 150;
        const btnW = 200;
        const btnH = 50;
        const btnPulse = Math.sin(frame * 0.05) * 3;

        ctx.fillStyle = '#FF9800';
        ctx.shadowColor = '#FF5722';
        ctx.shadowBlur = 10 + btnPulse;
        this.roundRect(ctx, btnX - btnPulse, btnY - btnPulse, btnW + btnPulse * 2, btnH + btnPulse * 2, 12);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 24px Arial';
        ctx.fillText('🎮 开始游戏', this.width / 2, btnY + 33);

        this.buttons.start = { x: btnX, y: btnY, w: btnW, h: btnH };

        // 操作说明
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.font = '14px Arial';
        ctx.fillText('玩家1: WASD移动 | J攻击 K特殊 L必杀', this.width / 2, this.height - 70);
        ctx.fillText('玩家2: ↑↓←→移动 | 1攻击 2特殊 3必杀', this.width / 2, this.height - 45);

        ctx.restore();
    }

    /**
     * 绘制角色选择界面
     */
    drawCharacterSelect(frame) {
        const ctx = this.ctx;
        ctx.save();

        // 背景
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(0, 0, this.width, this.height);

        // 标题
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFD600';
        ctx.font = 'bold 36px Arial';
        ctx.fillText('选择你的角色', this.width / 2, 50);

        // 分割线
        ctx.strokeStyle = '#FFD600';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(this.width / 2, 60);
        ctx.lineTo(this.width / 2, this.height - 80);
        ctx.stroke();

        // 玩家1（左侧 - 植物阵营）
        this.drawPlayerSelect(ctx, 0, 0, this.width / 2, frame);

        // 玩家2（右侧 - 僵尸阵营）
        this.drawPlayerSelect(ctx, 1, this.width / 2, this.width / 2, frame);

        // VS
        ctx.fillStyle = '#FF5722';
        ctx.font = 'bold 36px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('VS', this.width / 2, this.height / 2 + 15);

        // 底部提示
        ctx.fillStyle = '#AAA';
        ctx.font = '14px Arial';
        ctx.fillText('玩家1: A/D选择 | J确认     玩家2: ←/→选择 | 1确认', this.width / 2, this.height - 30);

        // 开始战斗按钮（双方都确认后显示）
        if (this.confirmed[0] && this.confirmed[1]) {
            const btnX = this.width / 2 - 80;
            const btnY = this.height - 75;
            const btnW = 160;
            const btnH = 40;
            const btnPulse = Math.sin(frame * 0.08) * 2;

            ctx.fillStyle = '#4CAF50';
            ctx.shadowColor = '#2E7D32';
            ctx.shadowBlur = 8 + btnPulse;
            this.roundRect(ctx, btnX, btnY, btnW, btnH, 10);
            ctx.fill();
            ctx.shadowBlur = 0;

            ctx.fillStyle = '#FFF';
            ctx.font = 'bold 20px Arial';
            ctx.fillText('开始战斗!', this.width / 2, btnY + 28);

            this.buttons.fight = { x: btnX, y: btnY, w: btnW, h: btnH };
        }

        ctx.restore();
    }

    /**
     * 绘制单个玩家的选择区域
     */
    drawPlayerSelect(ctx, playerIndex, startX, areaWidth, frame) {
        const charList = this.charLists[playerIndex];
        const selected = this.selectedChar[playerIndex];
        const isConfirmed = this.confirmed[playerIndex];
        const centerX = startX + areaWidth / 2;

        // 阵营标签
        ctx.fillStyle = playerIndex === 0 ? '#4CAF50' : '#9C27B0';
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(
            playerIndex === 0 ? '🌱 植物阵营' : '🧟 僵尸阵营',
            centerX, 85
        );

        // 玩家标签
        ctx.fillStyle = playerIndex === 0 ? '#FF5252' : '#2196F3';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(
            `玩家 ${playerIndex + 1}`,
            centerX, 105
        );

        // 角色列表
        const charSize = 60;
        const gap = 10;
        const totalW = charList.length * (charSize + gap) - gap;
        const startXPos = centerX - totalW / 2;

        charList.forEach((charId, i) => {
            const cx = startXPos + i * (charSize + gap) + charSize / 2;
            const cy = 175;
            const isSelected = i === selected;
            const data = CHARACTER_DATA[charId];

            // 选中框
            if (isSelected) {
                ctx.strokeStyle = isConfirmed ? '#4CAF50' : '#FFD600';
                ctx.lineWidth = 3;
                ctx.shadowColor = isConfirmed ? '#4CAF50' : '#FFD600';
                ctx.shadowBlur = 10;
                this.roundRect(ctx, cx - charSize / 2 - 3, cy - charSize / 2 - 3, charSize + 6, charSize + 6, 8);
                ctx.stroke();
                ctx.shadowBlur = 0;
            }

            // 角色背景
            ctx.fillStyle = isSelected ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.05)';
            this.roundRect(ctx, cx - charSize / 2, cy - charSize / 2, charSize, charSize, 6);
            ctx.fill();

            // 角色预览
            ctx.save();
            ctx.beginPath();
            ctx.rect(cx - charSize / 2, cy - charSize / 2, charSize, charSize);
            ctx.clip();
            CharacterRenderer.draw(ctx, charId, cx, cy + 12, playerIndex === 0 ? 1 : -1, frame, 'idle', 35, 48);
            ctx.restore();

            // 角色名称
            ctx.fillStyle = isSelected ? '#FFF' : '#AAA';
            ctx.font = isSelected ? 'bold 12px Arial' : '11px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(data.name, cx, cy + charSize / 2 + 15);

            // 确认标记
            if (isConfirmed && isSelected) {
                ctx.fillStyle = '#4CAF50';
                ctx.font = 'bold 16px Arial';
                ctx.fillText('✓', cx, cy - charSize / 2 - 6);
            }
        });

        // 选中角色详情（更紧凑的布局）
        const charId = charList[selected];
        const charData = CHARACTER_DATA[charId];

        ctx.textAlign = 'center';

        // 角色大图
        const detailY = 290;
        ctx.save();
        CharacterRenderer.draw(ctx, charId, centerX, detailY, playerIndex === 0 ? 1 : -1, frame, 'idle', 50, 65);
        ctx.restore();

        // 角色名
        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 18px Arial';
        ctx.fillText(charData.name, centerX, detailY + 50);

        // 描述
        ctx.fillStyle = '#AAA';
        ctx.font = '12px Arial';
        ctx.fillText(charData.description, centerX, detailY + 68);

        // 属性条（更紧凑）
        const barX = centerX - 55;
        const barY = detailY + 78;
        this.drawStatBar(ctx, '生命', charData.hp, 140, barX, barY, '#4CAF50');
        this.drawStatBar(ctx, '速度', charData.speed * 18, 100, barX, barY + 20, '#2196F3');
        this.drawStatBar(ctx, '攻击', charData.attacks.normal.damage * 7, 100, barX, barY + 40, '#FF5252');
        this.drawStatBar(ctx, '防御', charData.defense * 12, 100, barX, barY + 60, '#FF9800');

        // 操作提示
        if (!isConfirmed) {
            ctx.fillStyle = '#FFD600';
            ctx.font = '13px Arial';
            ctx.fillText(
                playerIndex === 0 ? '按 J 确认选择' : '按 1 确认选择',
                centerX, this.height - 85
            );
        } else {
            ctx.fillStyle = '#4CAF50';
            ctx.font = 'bold 15px Arial';
            ctx.fillText('已确认!', centerX, this.height - 85);
        }
    }

    /**
     * 绘制属性条
     */
    drawStatBar(ctx, label, value, max, x, y, color) {
        ctx.textAlign = 'left';
        ctx.fillStyle = '#AAA';
        ctx.font = '11px Arial';
        ctx.fillText(label, x - 35, y + 12);

        // 背景
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        this.roundRect(ctx, x, y, 100, 12, 3);
        ctx.fill();

        // 填充
        const fillW = Math.min(100, (value / max) * 100);
        ctx.fillStyle = color;
        this.roundRect(ctx, x, y, fillW, 12, 3);
        ctx.fill();
    }

    /**
     * 绘制战斗HUD
     */
    drawBattleHUD(fighters, timer, round) {
        const ctx = this.ctx;
        ctx.save();

        // 顶部面板背景
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.fillRect(0, 0, this.width, 65);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillRect(0, 65, this.width, 3);

        // 玩家1 HUD（左侧）
        this.drawPlayerHUD(ctx, fighters[0], 20, 8, true);

        // 玩家2 HUD（右侧）
        this.drawPlayerHUD(ctx, fighters[1], this.width - 320, 8, false);

        // 回合信息
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFD600';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(`第 ${round} 回合`, this.width / 2, 25);

        // 计时器
        ctx.fillStyle = timer <= 10 ? '#FF5252' : '#FFF';
        ctx.font = 'bold 28px Arial';
        ctx.fillText(Math.ceil(timer).toString(), this.width / 2, 52);

        // 胜利标记
        this.drawWinDots(ctx, fighters[0].wins, 20, 58, true);
        this.drawWinDots(ctx, fighters[1].wins, this.width - 35, 58, false);

        // 操作提示
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.font = '11px Arial';
        ctx.textAlign = 'left';
        ctx.fillText('WASD/JKL', 20, this.height - 10);
        ctx.textAlign = 'right';
        ctx.fillText('↑↓←→/123', this.width - 20, this.height - 10);

        ctx.restore();
    }

    /**
     * 绘制单个玩家的HUD
     */
    drawPlayerHUD(ctx, fighter, x, y, isLeft) {
        const data = fighter.data;

        // 角色名
        ctx.textAlign = isLeft ? 'left' : 'right';
        ctx.fillStyle = data.faction === 'plant' ? '#4CAF50' : '#9C27B0';
        ctx.font = 'bold 14px Arial';
        const nameX = isLeft ? x : x + 300;
        ctx.fillText(data.name, nameX, y + 15);

        // 玩家标签
        ctx.fillStyle = isLeft ? '#FF5252' : '#2196F3';
        ctx.font = '11px Arial';
        ctx.fillText(isLeft ? 'P1' : 'P2', isLeft ? x + 70 : nameX - 70, y + 15);

        // 血条
        const hpBarX = isLeft ? x : x + 50;
        const hpBarW = 200;
        const hpBarH = 16;
        const hpBarY = y + 22;

        // 血条背景
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        this.roundRect(ctx, hpBarX, hpBarY, hpBarW, hpBarH, 4);
        ctx.fill();

        // 血条填充
        const hpPercent = fighter.hp / fighter.maxHp;
        const hpColor = hpPercent > 0.5 ? '#4CAF50' : hpPercent > 0.25 ? '#FF9800' : '#FF5252';
        ctx.fillStyle = hpColor;
        const fillW = hpBarW * hpPercent;
        if (isLeft) {
            this.roundRect(ctx, hpBarX, hpBarY, fillW, hpBarH, 4);
        } else {
            this.roundRect(ctx, hpBarX + hpBarW - fillW, hpBarY, fillW, hpBarH, 4);
        }
        ctx.fill();

        // 血条边框
        ctx.strokeStyle = '#FFF';
        ctx.lineWidth = 1.5;
        this.roundRect(ctx, hpBarX, hpBarY, hpBarW, hpBarH, 4);
        ctx.stroke();

        // HP数字
        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${Math.ceil(fighter.hp)}/${fighter.maxHp}`, hpBarX + hpBarW / 2, hpBarY + 13);

        // 能量条
        const enBarY = hpBarY + hpBarH + 4;
        const enBarH = 8;

        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        this.roundRect(ctx, hpBarX, enBarY, hpBarW, enBarH, 3);
        ctx.fill();

        const enPercent = fighter.energy / fighter.maxEnergy;
        ctx.fillStyle = enPercent >= 1 ? '#E040FB' : '#7C4DFF';
        const enFillW = hpBarW * enPercent;
        if (isLeft) {
            this.roundRect(ctx, hpBarX, enBarY, enFillW, enBarH, 3);
        } else {
            this.roundRect(ctx, hpBarX + hpBarW - enFillW, enBarY, enFillW, enBarH, 3);
        }
        ctx.fill();

        // 满能量提示
        if (fighter.energy >= fighter.maxEnergy) {
            ctx.fillStyle = '#E040FB';
            ctx.font = 'bold 10px Arial';
            ctx.textAlign = isLeft ? 'right' : 'left';
            ctx.fillText('MAX', isLeft ? hpBarX - 5 : hpBarX + hpBarW + 5, enBarY + 7);
        }
    }

    /**
     * 绘制胜利点数
     */
    drawWinDots(ctx, wins, x, y, isLeft) {
        for (let i = 0; i < 2; i++) {
            const dotX = isLeft ? x + i * 15 : x - i * 15;
            ctx.beginPath();
            ctx.arc(dotX, y, 5, 0, Math.PI * 2);
            ctx.fillStyle = i < wins ? '#FFD600' : 'rgba(255,255,255,0.2)';
            ctx.fill();
            ctx.strokeStyle = '#FFF';
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    }

    /**
     * 绘制回合开始提示
     */
    drawRoundStart(round, frame) {
        const ctx = this.ctx;
        ctx.save();
        ctx.textAlign = 'center';

        const alpha = Math.min(1, frame / 20);
        ctx.globalAlpha = alpha;

        ctx.fillStyle = '#FFD600';
        ctx.font = 'bold 48px Arial';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 3;
        ctx.strokeText(`第 ${round} 回合`, this.width / 2, this.height / 2 - 20);
        ctx.fillText(`第 ${round} 回合`, this.width / 2, this.height / 2 - 20);

        if (frame > 30) {
            ctx.fillStyle = '#FFF';
            ctx.font = 'bold 36px Arial';
            ctx.globalAlpha = Math.min(1, (frame - 30) / 15);
            ctx.strokeText('FIGHT!', this.width / 2, this.height / 2 + 30);
            ctx.fillText('FIGHT!', this.width / 2, this.height / 2 + 30);
        }

        ctx.restore();
    }

    /**
     * 绘制回合结算
     */
    drawRoundResult(winner, frame) {
        const ctx = this.ctx;
        ctx.save();

        // 半透明遮罩
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(0, 0, this.width, this.height);

        ctx.textAlign = 'center';

        // 胜利文字
        const scale = Math.min(1, frame / 20);
        ctx.translate(this.width / 2, this.height / 2 - 30);
        ctx.scale(scale, scale);

        if (winner === -1) {
            ctx.fillStyle = '#FFD600';
            ctx.font = 'bold 48px Arial';
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 3;
            ctx.strokeText('平局!', 0, 0);
            ctx.fillText('平局!', 0, 0);
        } else {
            const data = winner === 0 ? CHARACTER_DATA[PLANT_IDS[this.selectedChar[0]]] : CHARACTER_DATA[ZOMBIE_IDS[this.selectedChar[1]]];
            ctx.fillStyle = winner === 0 ? '#4CAF50' : '#9C27B0';
            ctx.font = 'bold 42px Arial';
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 3;
            ctx.strokeText(`${data.name} 胜利!`, 0, 0);
            ctx.fillText(`${data.name} 胜利!`, 0, 0);

            ctx.fillStyle = '#FFF';
            ctx.font = '20px Arial';
            ctx.fillText(`玩家 ${winner + 1} 获胜`, 0, 40);
        }

        ctx.setTransform(1, 0, 0, 1, 0, 0);

        // 提示
        if (frame > 60) {
            ctx.fillStyle = '#AAA';
            ctx.font = '16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('按任意键继续', this.width / 2, this.height / 2 + 80);
        }

        ctx.restore();
    }

    /**
     * 绘制最终结算
     */
    drawFinalResult(winner, fighters, frame) {
        const ctx = this.ctx;
        ctx.save();

        // 背景
        const grad = ctx.createRadialGradient(this.width / 2, this.height / 2, 0, this.width / 2, this.height / 2, 400);
        grad.addColorStop(0, winner === 0 ? '#1B5E20' : '#4A148C');
        grad.addColorStop(1, '#000');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, this.width, this.height);

        ctx.textAlign = 'center';

        // 冠军标题
        ctx.fillStyle = '#FFD600';
        ctx.font = 'bold 52px Arial';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 4;
        ctx.strokeText('🏆 最终胜利 🏆', this.width / 2, 120);
        ctx.fillText('🏆 最终胜利 🏆', this.width / 2, 120);

        // 胜者信息
        const charList = winner === 0 ? PLANT_IDS : ZOMBIE_IDS;
        const charId = charList[this.selectedChar[winner]];
        const charData = CHARACTER_DATA[charId];

        // 大角色图
        ctx.save();
        CharacterRenderer.draw(ctx, charId, this.width / 2, this.height / 2 + 30, 1, frame, 'idle', 90, 120);
        ctx.restore();

        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 30px Arial';
        ctx.fillText(charData.name, this.width / 2, this.height / 2 + 100);

        ctx.fillStyle = winner === 0 ? '#4CAF50' : '#9C27B0';
        ctx.font = '22px Arial';
        ctx.fillText(`玩家 ${winner + 1} 获得最终胜利!`, this.width / 2, this.height / 2 + 135);

        // 比分
        ctx.fillStyle = '#AAA';
        ctx.font = '18px Arial';
        ctx.fillText(`${fighters[0].wins} - ${fighters[1].wins}`, this.width / 2, this.height / 2 + 170);

        // 重新开始按钮
        const btnX = this.width / 2 - 100;
        const btnY = this.height - 120;
        const btnW = 200;
        const btnH = 50;

        ctx.fillStyle = '#FF9800';
        ctx.shadowColor = '#FF5722';
        ctx.shadowBlur = 8;
        this.roundRect(ctx, btnX, btnY, btnW, btnH, 12);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 22px Arial';
        ctx.fillText('🔄 再来一局', this.width / 2, btnY + 33);

        this.buttons.restart = { x: btnX, y: btnY, w: btnW, h: btnH };

        ctx.restore();
    }

    /**
     * 添加浮动文字
     */
    addFloatingText(x, y, text, color) {
        this.floatingTexts.push({
            x, y, text, color,
            life: 40,
            maxLife: 40
        });
    }

    /**
     * 更新和绘制浮动文字
     */
    updateAndDrawFloatingTexts() {
        const ctx = this.ctx;

        this.floatingTexts = this.floatingTexts.filter(ft => {
            ft.y -= 1.5;
            ft.life--;

            if (ft.life <= 0) return false;

            const alpha = ft.life / ft.maxLife;
            ctx.globalAlpha = alpha;
            ctx.fillStyle = ft.color;
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2;
            ctx.strokeText(ft.text, ft.x, ft.y);
            ctx.fillText(ft.text, ft.x, ft.y);
            ctx.globalAlpha = 1;

            return true;
        });
    }

    /**
     * 绘制圆角矩形
     */
    roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    /**
     * 检测按钮点击
     */
    checkButtonClick(mx, my) {
        for (const [key, btn] of Object.entries(this.buttons)) {
            if (mx >= btn.x && mx <= btn.x + btn.w && my >= btn.y && my <= btn.y + btn.h) {
                return key;
            }
        }
        return null;
    }
}
