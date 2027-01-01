var plugins_bb40132b_638b_4a9f_b028_d3fe47acc8d1 = 
{
    "init": function () {
	this._afterLoadResources = function () {
		// 本函数将在所有资源加载完毕后，游戏开启前被执行
	}
},

    /**
     * 长文本关键字插件
     * 用法：
     *   1. 文本里直接写 {{关键字}}（道具描述、事件文本、商店文本等凡经过 core.replaceText 的地方都会替换）；
     *   2. 代码里用 core.getText('关键字') 取值；
     *   3. 需要处理整段模板时用 core.plugin.text.render(str)。
     */
    "text": function () {
        if (this.text) return; // 已挂载则跳过，避免重复包装 core.replaceText

        /**
         * 关键字表：值可以是字符串，也可以是返回字符串的函数。
         * 写成函数时每次取用都会重新求值，可跟随 core.values / 存档状态变化。
         */
        /**
         * 加点界面的状态配色：可加点 / 已投入 / 不可用 / 次要说明 / 未投入进度格
         * 只用于「灭妖心得」里的选项文本（内联 \r[颜色] 控制码）
         */
        const ADD_POINT_COLORS = {
            "available": "#FFD700",
            "learned": "#90EE90",
            "unavailable": "#999999",
            "hint": "#BBBBBB",
            "pipEmpty": "#999999"
        };

        const TEXT_KEYWORDS = {
            "血怒说明": function () {
                let params = core.values.bloodRageParams;
                return "（快捷键：1）仅在玩家没有流血效果时可以使用，\n"
                    + "对玩家造成流血效果，持续" + params.bleedTurns + "回合，每回合受到" + params.bleedPerTurn + "点伤害；\n"
                    + "玩家结束流血状态前，造成的所有伤害提高" + params.perAttackRaise + "%。\n"
                    + "冷却时间：" + params.cooldown + "回合。";
            },
			"坚韧说明": function () {
				/** 加点参数表：最大次数、每次增加的韧性、每次消耗的经验 */
				let params = core.values.strengthParams;
				/** 已加点次数；老存档没有该 flag 时按 0 处理 */
				let times = Math.max(0, Number(core.getFlag("strengthValue", 0)) || 0);
				/** 通过坚韧累计获得的韧性点数 */
				let gained = times * params.perPoint;
				/** 减伤公式：减伤比例 r = str / (str + factor)，factor 可在「全塔属性-firstData-hero-strengthFactor」中调整 */
				let factor = +core.firstData.hero.strengthFactor > 0 ? +core.firstData.hero.strengthFactor : 100;
				let text = "每次加点提高" + params.perPoint + "点韧性，每点消耗" + params.costExp + "点经验。\n"
					+ "韧性按「韧性÷（韧性+" + factor + "）」的比例削减受到的伤害。\n";
				if (times <= 0) {
					text += "尚未加点：当前没有通过坚韧获得任何韧性（0点）。";
					return text;
				}
				text += "当前已通过坚韧获得" + gained + "点韧性";
				if (times >= params.maxTimes) {
					return text + "，已加点至上限。";
				}
				return text + "（下一次加点后：+" + params.perPoint + "点，共" + (gained + params.perPoint) + "点）。";
			},
			/**
			 * 「灭妖心得」里血怒这一行的整行标签（含颜色），随存档状态与当前经验变化。
			 * 三种状态：已习得 / 可加点 / 经验不足。
			 */
			"血怒标签": function () {
				/** 加点参数：单次消耗的经验 */
				let params = core.values.bloodRageParams;
				/** 是否已经习得血怒（flag 存的是数字，老存档没有时按 0 处理） */
				let learned = Number(core.getFlag("hasBloodRange", 0)) >= 1;
				if (learned) {
					return `\\r[${ADD_POINT_COLORS.learned}]血怒　已习得\\r`;
				}
				/** 当前可用经验 */
				let exp = Number(core.status.hero.exp) || 0;
				if (exp >= params.costExp) {
					return `血怒　\\r[${ADD_POINT_COLORS.available}]可加点\\r　\\c[13]\\r[${ADD_POINT_COLORS.hint}]消耗${params.costExp}经验\\r\\c`;
				}
				return `\\r[${ADD_POINT_COLORS.unavailable}]血怒　经验不足\\r　\\c[13]\\r[${ADD_POINT_COLORS.unavailable}]需${params.costExp}经验\\r\\c`;
			},
			/**
			 * 「灭妖心得」里坚韧这一行的整行标签（含颜色），随加点次数与当前经验变化。
			 * 进度格 ◆=已投入、◇=未投入；状态：未解锁 / 已满 / 可加点 / 经验不足。
			 */
			"坚韧标签": function () {
				/** 加点参数：最大次数、每次增加的韧性、每次消耗的经验 */
				let params = core.values.strengthParams;
				/** 已加点次数；老存档没有该 flag 时按 0 处理，并夹在 0～maxTimes 之间 */
				let times = Math.max(0, Math.min(params.maxTimes, Number(core.getFlag("strengthValue", 0)) || 0));
				/** 坚韧的前置：需先习得血怒 */
				let unlocked = Number(core.getFlag("hasBloodRange", 0)) >= 1;
				if (!unlocked) {
					// 未解锁时不写任何内联颜色，交给选项自身的 need 判定统一置灰
					return "坚韧　未解锁 · 需先习得血怒";
				}
				/** 进度格：已投入的用实心格，未投入的用空心格 */
				let pips = "";
				for (let i = 0; i < params.maxTimes; i++) {
					pips += i < times
						? `\\r[${ADD_POINT_COLORS.learned}]◆\\r`
						: `\\r[${ADD_POINT_COLORS.pipEmpty}]◇\\r`;
				}
				if (times >= params.maxTimes) {
					return `\\r[${ADD_POINT_COLORS.learned}]坚韧\\r　${pips}　\\c[13]\\r[${ADD_POINT_COLORS.learned}]已满\\r\\c`;
				}
				/** 当前可用经验 */
				let exp = Number(core.status.hero.exp) || 0;
				if (exp >= params.costExp) {
					return `坚韧　${pips}　\\r[${ADD_POINT_COLORS.available}]可加点\\r　\\c[13]\\r[${ADD_POINT_COLORS.hint}]消耗${params.costExp}经验\\r\\c`;
				}
				return `\\r[${ADD_POINT_COLORS.unavailable}]坚韧\\r　${pips}　\\c[13]\\r[${ADD_POINT_COLORS.unavailable}]经验不足 · 需${params.costExp}经验\\r\\c`;
			},
			"逃跑文本": function () {
				let text = "师父、师兄、傅教守，他们……全死了。"
					+ "\n我犯了错，很大的错，现在只有逃跑——— "
					+ "\n绕开井盖上面的城市和人们，从下水道逃出城市。"
				return text;
			},
			"报劣质鞋之仇": function () {
				/** 将flag转换为数字 */
				let process = Number(core.getFlag("shoeSeller", 1));
				let dynamicText = "[错误：报劣质鞋之仇的剧情进度获取异常]";
				check: {
					if (process <= 1) {
						dynamicText = "\n可足裂流血不止，必须先想办法缓解脚伤。";
						break check;
					}
					if (process === 2) {
						dynamicText = "\n本人的足已经痊愈，是时候找那鞋贩子报仇了！";
						break check;
					}
					if (process >= 3) {
						dynamicText = "\n本人的足已经痊愈，但让那鞋贩子跑了！\n总有一天我要找到他。"
						break check;
					}
				}
				// 控制码必须写成 \\ 转义：\d 切换加粗，\r[red] 变色
				return "那妖派鞋贩子，乘人之危，竟敢强买强卖劣质鞋，导致我足裂！\n"
					+ "\\d\\r[red]我足已皲裂，妖头可保全？\\r\\d"
					+ dynamicText;
			},
			"送信文本": function () {
				/** 将flag转换为数字 */
				let process = Number(core.getFlag("sendLetter"), 0);
				let dynamicText = "[错误：送信的剧情进度获取异常]";
				check: {
					if (process < 1) {
						dynamicText = "\n不说了，我得赶快将信送到，然后回武馆报到。";
						break check;
					}
					if (process === 1) {
						dynamicText = "\n我得赶快将信送到，然后回武馆报到，"
							+ "\n但我光顾着纠缠妖派奸商、足裂买鞋，竟忘了送信的正事。"
							+ "\n身上钱花的差不多了，没钱交妖派郡守的出城税，只好钻井盖出城。";
						break check;
					}
				}
				return "我堂堂神人，还得做送信跑腿的活！"
					+ dynamicText;
			},
        };

        /** 取单个关键字的值，未定义返回 null */
        let resolveKeyword = function (keyword) {
            let value = TEXT_KEYWORDS[keyword];
            if (value instanceof Function) {
                try {
                    value = value();
                } catch (e) {
                    console.error(e);
                    value = null;
                }
            }
            return typeof value === "string" ? value : null;
        };

        /** 展开文本中所有 {{关键字}}，允许值里再嵌关键字，最多 5 层 */
        let renderText = function (text, depth) {
            if (typeof text !== "string" || text.indexOf("{{") < 0) return text;
            if (depth == null) depth = 0;
			/** 关键字嵌套解析层数限制 */
			const DEPTH_LIMIT = 5;
            if (depth >= DEPTH_LIMIT) return text;
            let result = text.replace(/\{\{([^{}]+?)\}\}/g, function (match, keyword) {
                let value = resolveKeyword(keyword.trim());
                return value == null ? match : value;
            });
			// 递归展开该关键字内部文本中包括的其他关键字
			// 如果没有变化则不再递归，返回结果
            return result === text ? text : renderText(result, depth + 1);
        };

        this.text = {
			/** 已有关键字列表 */
            keywords: TEXT_KEYWORDS,
			/** 取单个关键字的值，未定义返回 null */
            get: resolveKeyword,
			/** 展开关键字 */
            render: renderText,
            /** 运行期追加或覆盖关键字 */
            define: function (keyword, value) {
                TEXT_KEYWORDS[keyword] = value;
            },
        };

        /** 代码里的短写法；未定义时原样返回 {{关键字}}，便于发现漏配 */
        this.getText = function (keyword) {
            let value = resolveKeyword(keyword);
            return value == null ? "{{" + keyword + "}}" : value;
        };

        // 让所有走 core.replaceText 的文本都支持 {{关键字}}（原逻辑仍是先算 ${...}，再展开关键字）
        let originalReplaceText = core.replaceText;
        core.replaceText = function (text, prefix) {
            return renderText(originalReplaceText.call(core, text, prefix));
        };
    },

    /**
     * 删除线转义符 \s（新增文本控制码）
     * 用法：在走 core.drawTextContent 的文本里写 \s 切换删除线开/关（可跨行，同 \d、\e）：
     *      "\\r[#999999]\\s送信\\s\\r" —— 灰色 + 删除线
     * 实现：\s 只切换 config.strike；每画出一个字符，就在 tempCtx 该字位置补一条横线。
     *      画在 tempCtx 上能自动继承打字机、换行、居中/对齐、HD 缩放与当前文字颜色
     *      （tempCtx.fillStyle 就是当前字色），不用另外处理这些。
     */
    "strike": function () {
        if (this.strike) return;

        let originDrawChar = core.ui._drawTextContent_drawChar;
        core.ui._drawTextContent_drawChar = function (tempCtx, content, config, ch) {
            // \s：切换删除线开关
            if (ch == '\\' && content.charAt(config.index) == 's') {
                config.index++;
                config.strike = !config.strike;
                return this._drawTextContent_next(tempCtx, content, config);
            }
            // 控制字符（换行/变色/字号等）可能递归调用下一字符，交给内层调用处理，避免重复画线
            if (ch == '\n' || ch == '\r' || ch == '\\') {
                return originDrawChar.call(this, tempCtx, content, config, ch);
            }
            let before = config.blocks.length;
            let ret = originDrawChar.call(this, tempCtx, content, config, ch);
            if (config.strike && config.blocks.length > before) {
                let block = config.blocks[config.blocks.length - 1];
                if (block && block.width > 0 && !block._strikeDrawn) {
                    block._strikeDrawn = true;
                    let thickness = Math.max(1, config.currfont / 12);
                    let y = block.top + config.topMargin + config.currfont * 0.5 - thickness / 2;
                    // 此时 tempCtx.fillStyle 即当前文字颜色，线色自动与文字一致
                    tempCtx.fillRect(block.left, y, block.width, thickness);
                }
            }
            return ret;
        };

        // 选项文本的模板判定正则 /\\(?:i|c|r|d|e|g|z|n)|\n/ 不含 s：
        // 对含 \s 但不会被判为模板的选项，前置一个零宽（不占宽、不绘制）的 \z[0] 让其走 drawTextContent 分支
        let ensureTemplate = function (text) {
            if (typeof text !== 'string' || text.indexOf('\\s') < 0) return text;
            return /\\(?:i|c|r|d|e|g|z|n)|\n/.test(text) ? text : '\\z[0]' + text;
        };
        let originDrawChoices = core.ui.drawChoices;
        core.ui.drawChoices = function (content, choices, width, ctx, multiChoices) {
            if (Array.isArray(choices)) {
                choices = choices.map(function (choice) {
                    if (typeof choice === 'string') return ensureTemplate(choice);
                    if (choice && typeof choice === 'object') {
                        choice = core.clone(choice);
                        choice.text = ensureTemplate(choice.text);
                    }
                    return choice;
                });
            }
            return originDrawChoices.apply(core.ui, arguments);
        };
        // 保持与引擎 _forwardFunc 一致的绑定：通过 core.drawChoices 调用时 this 仍是 core.ui
        core.drawChoices = function (content, choices, width, ctx, multiChoices) {
            return core.ui.drawChoices.apply(core.ui, arguments);
        };

        this.strike = {
            ensureTemplate: ensureTemplate
        };
    },

    /**
     * 加点面板卡片 UI（方案 B：事件层 + 选项级卡片渲染，不改动 libs）  
     * 用法：在「显示选择项」里给某个选项加 card 字段即按卡片绘制；不带 card 的选项仍按原生居中文字绘制。  
     * card 内的数值/条件支持数字或字符串表达式，每次绘制实时求值：  
     *   name        左侧技能名（默认取选项 text）  
     *   value       已投入点数（如 "flag:strengthValue"）  
     *   max         满级点数（默认 1）  
     *   cost        每次加点消耗经验（默认 0）  
     *   unlock      解锁条件表达式（可省略；为 false 时显示 lockText 与 lockHint）  
     *   exp         当前可用经验表达式（可省略，默认 core.status.hero.exp）  
     *   doneText / availableText / lockText / lockHint / noExpText  右侧状态标签文案（均有默认值）  
     * 通用纯文字卡片（如可视化编辑器「文字卡片」积木）：传 `plain: true`（或不带 max/value/cost/exp 但给 kind/tag/hint）  
     *   kind  配色（normal 默认淡蓝 / available 金 / done 绿 / noexp 灰白 / locked 暗灰），tag 右侧标签（留空不画胶囊），  
     *   hint  标签旁提示，hintIcon 提示左侧小图标，desc 标题后灰字说明，pips 默认 false 不画进度格。  
     * 行高保持原生 32px、各卡片独占一行（不加 inline），点击、悬停、键盘、录像与商店快捷键全部走原生逻辑。  
     */
    "addPointCardUI": function () {
        if (this.addPointCardUI) return;
        if (!core.ui) return;

        /** 四种状态的配色：可加点 / 已投入满级 / 经验不足 / 未解锁 */
        const CARD_THEMES = {
            /** normal 为通用文字卡片默认配色（淡蓝灰，不带加点/商店含义） */
            "normal": { "bg": "rgba(150,185,255,0.09)", "border": "rgba(150,185,255,0.38)", "accent": "#A8C8FF", "pillBg": "rgba(150,185,255,0.18)", "name": "#FFFFFF", "hint": "#BFC9D9" },
            "available": { "bg": "rgba(255,215,0,0.12)", "border": "rgba(255,215,0,0.55)", "accent": "#FFD700", "pillBg": "rgba(255,215,0,0.18)", "name": "#FFFFFF", "hint": "#CCCCCC" },
            "done": { "bg": "rgba(144,238,144,0.08)", "border": "rgba(144,238,144,0.35)", "accent": "#90EE90", "pillBg": "rgba(144,238,144,0.14)", "name": "#FFFFFF", "hint": "#999999" },
            "noexp": { "bg": "rgba(255,255,255,0.03)", "border": "rgba(255,255,255,0.12)", "accent": "#8C8C8C", "pillBg": "rgba(255,255,255,0.05)", "name": "#AAAAAA", "hint": "#999999" },
            "locked": { "bg": "rgba(255,255,255,0.02)", "border": "rgba(255,255,255,0.10)", "accent": "#777777", "pillBg": "rgba(255,255,255,0.04)", "name": "#888888", "hint": "#888888" }
        };
        /** 已投入进度格固定绿色，与状态边框解耦，突出「玩家已做的选择」 */
        const CARD_PIP_ON = "#90EE90";

        /** 判断选项列表是否启用了卡片模式 */
        let hasCardChoice = function (choices) {
            if (!Array.isArray(choices)) return false;
            for (let i = 0; i < choices.length; i++) {
                if (choices[i] && typeof choices[i].card === "object" && choices[i].card != null) return true;
            }
            return false;
        };

        /** 卡片宽度随画布宽度自适应 */
        let getCardWidth = function () {
            return Math.max(200, Math.min(360, core._PX_ - 60));
        };

        /** 安全求值 card 里的表达式（支持数字、字符串表达式、函数） */
        let calExpr = function (expr, defaultValue) {
            if (expr == null) return defaultValue;
            try {
                let value = core.calValue(expr);
                return value == null ? defaultValue : value;
            } catch (e) {
                return defaultValue;
            }
        };

        /** 卡片文案支持 ${} 插值（如 ${item:xxx} 实时数量），求值失败时保持原文 */
        let fmtCardText = function (s) {
            if (s == null) return "";
            s = String(s);
            if (s.indexOf("${") < 0) return s;
            try {
                return core.replaceText(s);
            } catch (e) {
                return s;
            }
        };

        /** 把 card 配置换算成当前状态（kind + 文案 + 数值） */
        let getCardState = function (choice) {
            let card = choice.card || {};
            let max = Math.max(1, Math.round(Number(calExpr(card.max, 1)) || 1));
            let value = Math.max(0, Math.min(max, Math.round(Number(calExpr(card.value, 0)) || 0)));
            let cost = Math.max(0, Number(calExpr(card.cost, 0)) || 0);
            let unlocked = card.unlock != null ? !!calExpr(card.unlock, true) : true;
            let exp = card.exp != null ? (Number(calExpr(card.exp, 0)) || 0) : (Number(calExpr("core.status.hero.exp", 0)) || 0);
            let pips = (card.pips != null && card.pips !== '') ? !!calExpr(card.pips, true) : true;
            /** 通用纯文字卡片：显式 card.plain 或未给加点数值但给了 kind/tag/hint 时启用 */
            let plainCard = card.plain === true || card.plain === 'true' ||
                (card.max == null && card.value == null && card.cost == null && card.exp == null &&
                 (card.kind != null || card.tag != null || card.hint != null));
            if (plainCard && (card.pips == null || card.pips === '')) pips = false;
            let kind, tag, hint;
            if (!unlocked) {
                kind = "locked";
                tag = card.lockText || "未解锁";
                hint = card.lockHint || "";
            } else if (value >= max) {
                kind = "done";
                tag = card.doneText || (max <= 1 ? "已习得" : "已满");
                hint = card.doneHint || "";
            } else if (exp < cost) {
                kind = "noexp";
                tag = card.noExpText || "经验不足";
                hint = card.noExpHint != null ? card.noExpHint : (cost > 0 ? "需" + cost + "经验" : "");
            } else {
                kind = "available";
                tag = card.availableText || "可加点";
                hint = card.availableHint != null ? card.availableHint : (cost > 0 ? "消耗" + cost + "经验" : "");
            }
            if (plainCard) {
                kind = (card.kind != null && CARD_THEMES[card.kind]) ? String(card.kind) : 'normal';
                tag = card.tag != null ? card.tag : '';
                hint = card.hint != null ? card.hint : '';
                // 原生 need 不满足时选项不可点，卡片同步弱化为灰白样式（保留自定义文案）
                if (choice.need != null && choice.need !== '' && !calExpr(choice.need, true)) kind = 'noexp';
            }
            if (card.tag != null) tag = card.tag;
            if (card.hint != null) hint = card.hint;
            return {
                "theme": CARD_THEMES[kind] || CARD_THEMES.normal,
                "max": max,
                "value": value,
                "name": fmtCardText(card.name || choice.text || ""),
                "tag": fmtCardText(tag),
                "hint": fmtCardText(hint),
                "desc": fmtCardText(card.desc || ""),
                "pips": pips,
                "hintIcon": card.hintIcon ? String(card.hintIcon) : ""
            };
        };

        /** 文本超出可用宽度时截断并补省略号，避免长文字与右侧标签重叠 */
        let fitCardText = function (uiObj, ctxName, text, font, maxWidth) {
            text = String(text == null ? '' : text);
            if (maxWidth <= 0) return "";
            if (uiObj.calWidth(ctxName, text, font) <= maxWidth) return text;
            let out = text;
            while (out.length > 1 && uiObj.calWidth(ctxName, out + "…", font) > maxWidth) out = out.slice(0, -1);
            return out.length > 1 ? out + "…" : "";
        };

        /** 绘制一张技能卡片；rect 即命中/布局矩形 */
        let drawSkillCard = function (uiObj, ctxName, choice, rect) {
            let info = getCardState(choice);
            let theme = info.theme;
            let x = rect.x, y = rect.y, w = rect.width, h = rect.height;

            // 底板、边框、左侧状态色条
            uiObj.fillRoundRect(ctxName, x, y, w, h, 6, theme.bg);
            uiObj.strokeRoundRect(ctxName, x, y, w, h, 6, theme.border, 1);
            uiObj.fillRoundRect(ctxName, x + 4, y + 5, 3, h - 10, 1.5, theme.accent);

            // 图标
            let nameX = x + 14;
            if (choice.icon != null) {
                let iconInfo = uiObj._getDrawableIconInfo(choice.icon);
                if (iconInfo && iconInfo[0]) {
                    uiObj.drawImage(ctxName, iconInfo[0], 0, 32 * iconInfo[1], 32, 32, x + 11, y + 3, 22, 22);
                }
                nameX = x + 37;
            }

            // 右侧胶囊与提示预算宽度（仅用于左侧文字超宽截断，不影响右侧绘制变量）
            let reserveW = 0;
            if (info.tag) reserveW += uiObj.calWidth(ctxName, info.tag, uiObj._buildFont(12, true)) + 22;
            if (info.hint) {
                let hintBudgetW = uiObj.calWidth(ctxName, info.hint, uiObj._buildFont(12, false));
                let budgetIcon = info.hintIcon ? uiObj._getDrawableIconInfo(info.hintIcon) : null;
                reserveW += hintBudgetW + (budgetIcon && budgetIcon[0] ? 18 : 0) + 8;
            }

            // 技能名（左侧）
            uiObj.setTextAlign(ctxName, "left");
            let nameFont = uiObj._buildFont(16, true);
            let drawName = fitCardText(uiObj, ctxName, info.name, nameFont, x + w - 10 - reserveW - nameX - 12);
            let nameWidth = uiObj.calWidth(ctxName, drawName, nameFont);
            uiObj.fillText(ctxName, drawName, nameX, y + 20, theme.name, nameFont);

            // 进度格（已投入实心绿、未投入空心灰；card.pips 为 false 时隐藏）
            let leftEndX = nameX + nameWidth;
            if (info.pips !== false) {
                let pipStartX = leftEndX + 10;
                let pipW = info.max > 6 ? Math.max(5, Math.floor(70 / info.max)) : 11;
                let pipGap = info.max > 6 ? 3 : 4;
                leftEndX = pipStartX;
                for (let i = 0; i < info.max; i++) {
                    let px = pipStartX + i * (pipW + pipGap);
                    if (i < info.value) {
                        uiObj.fillRoundRect(ctxName, px, y + 10, pipW, 8, 2, CARD_PIP_ON);
                    } else {
                        uiObj.fillRoundRect(ctxName, px, y + 10, pipW, 8, 2, "rgba(255,255,255,0.05)");
                        uiObj.strokeRoundRect(ctxName, px, y + 10, pipW, 8, 2, "#666666", 1);
                    }
                    leftEndX = px + pipW;
                }
            }

            // 名称后的副标题（如装备属性说明）
            if (info.desc) {
                let descFont = uiObj._buildFont(12, false);
                let drawDesc = fitCardText(uiObj, ctxName, info.desc, descFont, (x + w - 10 - reserveW) - (leftEndX + 12));
                if (drawDesc) {
                    uiObj.fillText(ctxName, drawDesc, leftEndX + 12, y + 19, theme.hint, descFont);
                    leftEndX += 12 + uiObj.calWidth(ctxName, drawDesc, descFont);
                }
            }

            // 右侧状态胶囊（tag 为空时不画胶囊）
            let tagFont = uiObj._buildFont(12, true);
            let tagWidth = uiObj.calWidth(ctxName, info.tag, tagFont);
            let pillW = tagWidth + 14;
            let pillX = x + w - 10 - pillW;
            if (info.tag) {
                uiObj.fillRoundRect(ctxName, pillX, y + 5, pillW, 18, 9, theme.pillBg);
                uiObj.setTextAlign(ctxName, "center");
                uiObj.fillText(ctxName, info.tag, pillX + pillW / 2, y + 18, theme.accent, tagFont);
            } else {
                pillX = x + w - 2;
            }

            // 状态说明（带可选小图标，整组右对齐贴在胶囊左侧）
            if (info.hint) {
                let hintFont = uiObj._buildFont(12, false);
                let hintWidth = uiObj.calWidth(ctxName, info.hint, hintFont);
                let iconSize = 14, iconGap = 4;
                let hintIconInfo = info.hintIcon ? uiObj._getDrawableIconInfo(info.hintIcon) : null;
                let hasHintIcon = !!(hintIconInfo && hintIconInfo[0]);
                let groupW = hintWidth + (hasHintIcon ? iconSize + iconGap : 0);
                let hintEndX = pillX - 8;
                if (hintEndX - groupW > leftEndX + 6) {
                    if (hasHintIcon) {
                        uiObj.drawImage(ctxName, hintIconInfo[0], 0, 32 * hintIconInfo[1], 32, 32, hintEndX - groupW, y + 8, iconSize, iconSize);
                    }
                    uiObj.setTextAlign(ctxName, "right");
                    uiObj.fillText(ctxName, info.hint, hintEndX, y + 18, theme.hint, hintFont);
                }
            }
            uiObj.setTextAlign(ctxName, "left");
        };

        /** 非卡片选项按引擎原有方式绘制（居中文字 + 可选图标） */
        let drawPlainItem = function (uiObj, ctxName, choice, centerX, baseline) {
            let choiceWidth = choice.width || 0;
            let color = core.arrayToRGBA(choice.color || core.status.textAttribute.text);
            if (main.mode == 'play' && choice.need != null && choice.need != '' && !core.calValue(choice.need)) color = '#999999';
            uiObj.setFillStyle(ctxName, color);
            let offset = centerX;
            let textHasTemplate = /\\(?:i|c|r|d|e|g|z|n)|\n/.test(choice.text);
            let textWidth = choiceWidth - (choice.icon != null ? 28 : 0);
            if (choice.icon != null) {
                let iconInfo = uiObj._getDrawableIconInfo(choice.icon), image = iconInfo[0], icon = iconInfo[1];
                if (image != null) {
                    uiObj.drawImage(ctxName, image, 0, 32 * icon, 32, 32, centerX - choiceWidth / 2, baseline - 17, 22, 22);
                    if (textHasTemplate) offset = centerX - choiceWidth / 2 + 28;
                    else offset += 14;
                } else if (textHasTemplate) offset = centerX - textWidth / 2;
            }
            if (textHasTemplate) {
                if (choice.icon == null) offset = centerX - textWidth / 2;
                uiObj.drawTextContent(ctxName, choice.text, {
                    "left": offset, "top": baseline - 16, "maxWidth": textWidth,
                    "fontSize": 17, "bold": true, "color": color
                });
            } else {
                uiObj.setTextAlign(ctxName, "center");
                uiObj.fillText(ctxName, choice.text, offset, baseline, color);
            }
        };

        // 复写横向位置：卡片模式下把对话框底框加宽到能包住卡片
        let originGetHorizontal = core.ui._drawChoices_getHorizontalPosition;
        core.ui._drawChoices_getHorizontalPosition = function (titleInfo, choices, width, ctx) {
            let hPos = originGetHorizontal.call(this, titleInfo, choices, width, ctx);
            if (hasCardChoice(choices)) {
                let targetPanelWidth = getCardWidth() + 28;
                if (hPos.width < targetPanelWidth) {
                    let oldLeft = hPos.left;
                    hPos.width = targetPanelWidth;
                    hPos.left = (core._PX_ - hPos.width) / 2;
                    hPos.right = hPos.left + hPos.width;
                    hPos.content_left = hPos.left + (oldLeft != null ? (hPos.content_left - oldLeft) : 15);
                    hPos.validWidth = hPos.right - hPos.content_left - 10;
                }
            }
            return hPos;
        };

        // 复写选项绘制：含 card 的选项画卡片，其余画原生选项；底部选中框统一最后画
        let originDrawChoicesItems = core.ui._drawChoices_drawChoices;
        core.ui._drawChoices_drawChoices = function (choices, isWindowSkin, hPos, vPos, ctx) {
            if (!hasCardChoice(choices)) {
                return originDrawChoicesItems.call(this, choices, isWindowSkin, hPos, vPos, ctx);
            }
            let uiObj = this, ctxName = ctx || 'ui';
            let rows = hPos.rows || [{ "indexes": [], "width": 0 }];
            let choiceRects = [];
            let cardW = getCardWidth();

            for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
                let row = rows[rowIndex].indexes;
                let baseline = vPos.choice_top + 32 * rowIndex;
                if (row.length === 1) {
                    let i = row[0];
                    if (choices[i].card != null && typeof choices[i].card === "object") {
                        let cardX = Math.round((core._PX_ - cardW) / 2);
                        let rect = { "x": cardX, "y": baseline - 20, "width": cardW, "height": 28, "centerX": cardX + cardW / 2, "baseline": baseline };
                        choiceRects[i] = rect;
                        drawSkillCard(uiObj, ctxName, choices[i], rect);
                    } else {
                        let centerX = core._PX_ / 2;
                        choiceRects[i] = { "x": centerX - (choices[i].width || 0) / 2 - 5, "y": baseline - 20, "width": (choices[i].width || 0) + 10, "height": 28, "centerX": centerX, "baseline": baseline };
                        drawPlainItem(uiObj, ctxName, choices[i], centerX, baseline);
                    }
                } else {
                    // 混入横排的非纯卡片行时退化为原生横排画法，避免重叠
                    let cursor = core._PX_ / 2 - (rows[rowIndex].width || 0) / 2;
                    for (let k = 0; k < row.length; k++) {
                        let i = row[k];
                        let choiceWidth = choices[i].width || 0;
                        let centerX = cursor + choiceWidth / 2;
                        choiceRects[i] = { "x": cursor - 5, "y": baseline - 20, "width": choiceWidth + 10, "height": 28, "centerX": centerX, "baseline": baseline };
                        drawPlainItem(uiObj, ctxName, choices[i], centerX, baseline);
                        cursor += choiceWidth + 24;
                    }
                }
            }

            core.status.event.ui.choiceRows = rows;
            core.status.event.ui.choiceRects = choiceRects;

            // 光标/选中框最后画，保证盖在卡片之上
            if (choices.length > 0 && core.status.event.selection != 'none') {
                core.status.event.selection = core.status.event.selection || 0;
                while (core.status.event.selection < 0) core.status.event.selection += choices.length;
                while (core.status.event.selection >= choices.length) core.status.event.selection -= choices.length;
                let rect = choiceRects[core.status.event.selection];
                if (rect) {
                    uiObj.strokeRoundRect(ctxName, rect.x - 1, rect.y - 1, rect.width + 2, rect.height + 2, 7, core.status.globalAttribute.selectColor, 2);
                }
            }
        };


        /**
         * 通用卡片商店：把 cardShop 事件展开为原生 dowhile + choices（带 card 字段）。
         * 循环、need 过滤、键盘/鼠标点击、录像全部由引擎原生事件承担；状态与金额每次绘制实时求值。
         */
        let shopExpr = function (val, def) {
            if (val == null || val === '') return def;
            if (typeof val === 'number') return isFinite(val) ? String(val) : def;
            return String(val);
        };

        let shopIsTrue = function (val, def) {
            if (val == null || val === '') return def;
            if (val === false || val === 'false' || val === 0 || val === '0') return false;
            return true;
        };

        let autoItemDesc = function (itemId) {
            let info = (itemId && core.material && core.material.items && core.material.items[itemId]) || null;
            if (!info || !info.equip || !info.equip.value) return '';
            let names = { "hp": "生命", "atk": "攻击", "def": "防御", "mdef": "魔防", "speed": "速度", "luck": "幸运" };
            let parts = [];
            for (let k in info.equip.value) {
                let v = info.equip.value[k];
                if (!v) continue;
                parts.push((names[k] || k) + (v > 0 ? '+' : '') + v);
            }
            return parts.join(' ');
        };

        let buildCardShopEvent = function (data) {
            data = data || {};
            let mode = data.mode === 'sell' ? 'sell' : 'buy';
            let cur = data.currency ? String(data.currency) : 'status:money';
            let unit = data.currencyLabel != null && data.currencyLabel !== '' ? String(data.currencyLabel) : '金币';
            let cIcon = data.currencyIcon != null ? String(data.currencyIcon) : 'money';
            let loop = shopIsTrue(data.loop, true);
            let sellShowMissing = shopIsTrue(data.sellShowMissing, true);
            let exitText = data.exitText != null && data.exitText !== '' ? String(data.exitText) : '离开商店';
            let items = Array.isArray(data.items) ? data.items : [];
            let unitSuffix = cIcon ? '' : unit;

            let choices = [];
            for (let idx = 0; idx < items.length; idx++) {
                let it = items[idx];
                if (!it || it._disabled) continue;
                let itemId = String(it.item || '').replace(/^item:/, '');
                let itemInfo = (itemId && core.material && core.material.items && core.material.items[itemId]) || null;
                let itemName = it.name != null && it.name !== '' ? String(it.name) : (itemInfo && itemInfo.name ? itemInfo.name : itemId);
                let icon = it.icon != null && it.icon !== '' ? String(it.icon) : itemId;
                let desc = it.desc != null ? String(it.desc) : autoItemDesc(itemId);
                let priceExpr = shopExpr(it.price, '0');
                let numExpr = shopExpr(it.num, '1');
                let totalExpr = '(' + priceExpr + ')*(' + numExpr + ')';
                let isNumericTotal = /^\d+(\.\d+)?$/.test(priceExpr) && /^\d+(\.\d+)?$/.test(numExpr);
                let totalHintNum = isNumericTotal ? String(Number(priceExpr) * Number(numExpr)) : ('${' + totalExpr + '}');
                let unlockBase = it.unlock != null && it.unlock !== '' ? String(it.unlock) : 'true';
                let extraNeed = it.need != null && it.need !== '' ? String(it.need) : '';
                let card, need, cond = it.condition != null && it.condition !== '' ? String(it.condition) : '';
                let action = [];

                if (mode === 'sell') {
                    let countExpr = it.value != null && it.value !== '' ? String(it.value) : ('item:' + (itemId || '___none__'));
                    let hasEnough = '(' + countExpr + ')>=(' + numExpr + ')';
                    need = '(' + hasEnough + ') && (' + unlockBase + ')';
                    let visExpr = sellShowMissing ? '' : hasEnough;
                    if (cond) visExpr = visExpr ? '(' + visExpr + ') && (' + cond + ')' : '(' + cond + ')';
                    card = {
                        "name": itemName,
                        "desc": desc,
                        "max": "1",
                        "value": "0",
                        "cost": "0",
                        "exp": cur,
                        "pips": false,
                        "unlock": it.unlock != null && it.unlock !== '' ? '(' + hasEnough + ') && (' + unlockBase + ')' : hasEnough,
                        "availableText": it.availableText || '出售',
                        "availableHint": it.availableHint != null ? it.availableHint : ('+' + totalHintNum + unitSuffix),
                        "lockText": it.lockText || '未持有',
                        "lockHint": it.lockHint != null ? it.lockHint : '',
                        "hintIcon": cIcon
                    };
                    if (!card.desc) delete card.desc;
                    if (!itemId) {
                        // 无物品 ID 的自定义收购物品：仅按 unlock/need 判断可卖条件
                        need = unlockBase;
                        card.unlock = unlockBase;
                    } else {
                        action.push({ "type": "setValue", "name": "item:" + itemId, "operator": "-=", "value": numExpr });
                    }
                    action.push({ "type": "setValue", "name": cur, "operator": "+=", "value": totalExpr });
                    cond = visExpr || 'true';
                } else {
                    let hasMax = it.max != null && it.max !== '';
                    let maxExpr = hasMax ? shopExpr(it.max, '1') : '1';
                    let valueExpr = hasMax ? shopExpr(it.value, itemId ? 'item:' + itemId : '0') : '0';
                    let notSoldOut = hasMax ? ('(' + valueExpr + ')<(' + maxExpr + ')') : 'true';
                    let afford = '(' + cur + ')>=' + totalExpr;
                    need = '(' + afford + ') && (' + notSoldOut + ') && (' + unlockBase + ')';
                    if (extraNeed) need += ' && (' + extraNeed + ')';
                    card = {
                        "name": itemName,
                        "desc": desc,
                        "max": maxExpr,
                        "value": valueExpr,
                        "cost": totalExpr,
                        "exp": cur,
                        "pips": it.showPips === true,
                        "unlock": unlockBase,
                        "doneText": it.doneText || '已购买',
                        "doneHint": it.doneHint != null ? it.doneHint : '',
                        "availableText": it.availableText || '购买',
                        "availableHint": it.availableHint != null ? it.availableHint : (totalHintNum + unitSuffix),
                        "noExpText": it.noExpText || (unit + '不足'),
                        "noExpHint": it.noExpHint != null ? it.noExpHint : (totalHintNum + unitSuffix),
                        "lockText": it.lockText || '未解锁',
                        "lockHint": it.lockHint != null ? it.lockHint : '',
                        "hintIcon": cIcon
                    };
                    if (!card.desc) delete card.desc;
                    action.push({ "type": "setValue", "name": cur, "operator": "-=", "value": totalExpr });
                    if (itemId) action.push({ "type": "setValue", "name": "item:" + itemId, "operator": "+=", "value": numExpr });
                }

                if (mode === 'sell' && extraNeed) need += ' && (' + extraNeed + ')';
                if (it.sound !== '' ) action.push({ "type": "playSound", "name": it.sound != null ? it.sound : '确定', "stop": true });
                if (Array.isArray(it.action) && it.action.length > 0) action = action.concat(it.action);
                action.push({ "type": loop ? 'continue' : 'break', "n": 1 });

                let choice = {
                    "text": itemName || '商品',
                    "need": need,
                    "condition": cond || 'true',
                    "card": card,
                    "action": action
                };
                if (icon) choice.icon = icon;
                choices.push(choice);
            }

            if (data.showExit !== false) {
                let exitAction = Array.isArray(data.exitAction) ? core.clone(data.exitAction) : [];
                exitAction.push({ "type": "break", "n": 1 });
                let exitChoice = {
                    "text": exitText,
                    "color": [153, 153, 153, 1],
                    "action": exitAction
                };
                if (loop) {
                    // 标记循环商店的退出项：回放缺省选择时据此自动退出
                    exitChoice._cardShopLoopExit = true;
                }
                choices.push(exitChoice);
            }

            let title = data.text != null ? String(data.text) : '商店';
            if (data.showCurrency !== false) {
                if (title.indexOf('\n') < 0) title += '\n';
                title += '当前' + unit + '：' + (cIcon ? '\\i[' + cIcon + ']' : '') + '${core.calValue(' + JSON.stringify(cur) + ')}';
            }

            return [{
                "type": "dowhile",
                "condition": "true",
                "data": [{
                    "type": "choices",
                    "text": title,
                    "choices": choices
                }]
            }];
        };

        if (core.events && core.events.registerEvent) {
            core.events.registerEvent('cardShop', function (data, x, y) {
                if (!data || typeof data !== 'object') return core.doAction();
                core.insertAction(buildCardShopEvent(data), x, y);
                core.doAction();
            });
        }

        /**
         * 循环商店回放兼容：
         * 旧录像购买后可能直接接着别的操作，没有记录“退出商店”的 choices。
         * 此时若当前 choices 是 cardShop 生成的循环商店，自动补选带 _cardShopLoopExit 标记的退出项，
         * 并把原本的下一条录像动作留在队列里继续播放；只在回放缺省选择时生效。
         */
        let patchCardShopReplayExit = function () {
            if (!core.events || !core.events._action_choices) return;
            if (core.events._cardShopReplayPatched) return;
            core.events._cardShopReplayPatched = true;

            let originActionChoices = core.events._action_choices;
            core.events._action_choices = function (data, x, y, prefix) {
                if (core.isReplaying() && data && Array.isArray(data.choices)) {
                    // 与引擎一致：下一条录像不是有效选择动作时，视为“回放缺省选择”
                    let next = core.status.replay.toReplay[0];
                    let hasChoiceAction = typeof next === 'string'
                        && next.indexOf('choices:') === 0
                        && !(next === 'choices:none' && !data.timeout);
                    if (!hasChoiceAction) {
                        // 按引擎相同规则过滤条件，找到循环商店退出项在当前 choices 中的索引
                        let exitIndex = -1;
                        let visibleIndex = 0;
                        for (let i = 0; i < data.choices.length; i++) {
                            let choice = data.choices[i];
                            if (choice == null || choice._disabled) continue;
                            if (choice.condition != null && choice.condition !== '') {
                                let visible = true;
                                try { visible = core.calValue(choice.condition, prefix); } catch (e) { visible = true; }
                                if (!visible) continue;
                            }
                            if (choice._cardShopLoopExit) {
                                exitIndex = visibleIndex;
                                break;
                            }
                            visibleIndex++;
                        }
                        if (exitIndex >= 0) {
                            // 补一条只用于本次回放的退出选择，后续正常走引擎的 choices 回放流程
                            let autoExitAction = 'choices:' + exitIndex;
                            core.status.replay.toReplay.unshift(autoExitAction);
                            // 同步补进 totalList，避免回放结束时因自动退出项导致“记录不一致”
                            if (Array.isArray(core.status.replay.totalList)) {
                                core.status.replay.totalList.splice(core.status.route.length, 0, autoExitAction);
                            }
                        }
                    }
                }
                return originActionChoices.apply(this, arguments);
            };
        };
        patchCardShopReplayExit();

        this.addPointCardUI = {
            /** 判断选项是否含卡片项 */
            hasCardChoice: hasCardChoice,
            /** 生成 cardShop 对应的原生 dowhile + choices 事件（供自定义动作与测试调用） */
            buildCardShopEvent: buildCardShopEvent
        };
    },

	"bleed": function () {
		// 重要！如果游戏中出现了数值特别大的情况，需要写入超过2^53-1的数值，这里不支持，自求多福吧！ //
		/** 因为 Infinity 在存档中会JSONfy为null，这里使用这个特殊的数字。  
		 * 因为JS神奇的特性，它减1还是它自身。  
		 */
		const INF = 2 ** 54;
		console.assert(INF-1===INF,"INF 必须满足 INF - 1 === INF，否则会显示这条信息。");

		/** 让游戏中产生的Infinity在存档的JSON文件中记录为INF  
		 * @returns {number}
		 */
		let infToSave = (v) => {
			if (v === Infinity) return INF;
    		return v;
		};

		/** 让存档的JSON文件中的INF读取为Infinity  
		 * @returns {number}
		 */
		let infToRead = (v) => {
			if (v > Number.MAX_SAFE_INTEGER) return Infinity;
			return v;
		}

		class Bleed {
    		// 私有字段：对应原来的闭包变量 isCopy / localLogs
    		#isCopy;
   			#localLogs;

    		// 静态私有方法：对应原来的 readonlyWarn
	    	static #readonlyWarn() {
	    		console.warn("此属性只读，无法直接设置，请使用内置的方法操作");
    		}

    		constructor(source) {
    			this.#isCopy = source !== null;
    			this.#localLogs = this.#isCopy  
				? source.map(log => ({ turns: infToSave(log.turns), HpPoints: log.HpPoints }))
				: null;
    		}

    		// 私有方法：对应原来的 getLogs / setLogs，外部语法上就写不出来
    		#getLogs() {
    			if (this.#isCopy) return this.#localLogs;
    			if (!core.status || !core.status.hero) return [];
    			let logs = core.status.hero.bleed;
    			if (!Array.isArray(logs)) {
     				logs = [];
    				core.status.hero.bleed = logs;
      			}
				return logs;
    		}

			#setLogs(v) {
				if (this.#isCopy) {
					this.#localLogs = Array.isArray(v) ? v : [];
					return true;
	      		}
				if (!core.status || !core.status.hero) return false;
				core.status.hero.bleed = Array.isArray(v) ? v : [];
				return true;
			}

			// ---------- 属性 ----------
			get logs() {
				return this.#getLogs().map(log => ({ turns: infToRead(log.turns), HpPoints: log.HpPoints }));
			}
			set logs(v) { Bleed.#readonlyWarn(); }

			get turnsLeft() {
				if (!this.isBleeding()) return 0;
				let raw = Math.max(...this.#getLogs().map(log => log.turns));
				return infToRead(raw);
			}
			set turnsLeft(v) { Bleed.#readonlyWarn(); }

			get nextTurnDealt() {
				if (!this.isBleeding()) return 0;
				let sum = 0;
				for (const log of this.#getLogs()) sum += log.HpPoints;
				return sum;
			}
			set nextTurnDealt(v) { Bleed.#readonlyWarn(); }

			// ---------- 操作方法 ----------
			isBleeding() { return this.#getLogs().length > 0; }

    		reduceOneTurn() {
				if (!this.isBleeding()) return;
				let logs = this.#getLogs();
				for (let log of logs) log.turns -= 1;
			this.#setLogs(logs.filter(log => log.turns > 0));
			}

    		add(thisTurns, thisHpPoints) {
				let isTurnsValid = typeof thisTurns === 'number' && thisTurns > 0
				&& (Number.isInteger(thisTurns) || thisTurns === Infinity);
				let isHpPointsValid = typeof thisHpPoints === 'number'
				&& Number.isFinite(thisHpPoints) && thisHpPoints > 0;
				if (!isTurnsValid || !isHpPointsValid) {
				console.warn("回合数 thisTurns 和每回合流血伤害 thisHpPoints 并非都是合法数值，设置无效。");
    			return false;
    			}
    			return this.#setLogs(this.#getLogs().concat([{ turns: infToSave(thisTurns), HpPoints: thisHpPoints }]));
    		}

    		clone() {
    			return new Bleed(this.#getLogs());
    		}

    		applyBattleResult(logs) {
				if (!Array.isArray(logs)) return false;
				let validLogs = logs.filter(log =>
        			log && typeof log.turns === 'number' && log.turns > 0 && (Number.isInteger(log.turns) || log.turns === Infinity)
					&& typeof log.HpPoints === 'number' && Number.isFinite(log.HpPoints) && log.HpPoints > 0
					);
					return this.#setLogs(validLogs.map(log => ({ turns: infToSave(log.turns), HpPoints: log.HpPoints })));
			}

			clear(permanent=null) {
				if ( permanent===true || permanent===Infinity ) {
					return this.#setLogs(this.#getLogs()
						.filter( j => 
							Number.isFinite(infToRead(j.turns))
						) 
					) ? Infinity : false;
				}
				if ( typeof permanent === "number" && (!isNaN(permanent)) ) {
					return this.#setLogs(this.#getLogs()
						.filter( j => 
							(j.turns!==permanent)
						) 
					) ? permanent : false;
				}
				if ( permanent===false || permanent===null ) {
					return this.#setLogs([]);
				}
				console.warn("输入参数错误，输入 true 或 Infinity 表示只清除永久效果，输入 false 或 不输入参数表示清除所有流血效果。");
				return false;
			}


			// ---------- 显示方法 ----------
			/** 在状态栏上显示流血状态和数字  
			 * 添加至functions.js/control.updateStatusBar中“破炸飞”后面使用
			*/
			brushNewDisplay() {
				// 没显示debuff状态栏，此方法不执行
				// HP右上角小字和底部流血状态都不会显示
				if (!document.getElementById('debuffCol')) return false; 

				// 状态栏流血文本
				// 说明：此方法只负责“显示”，而录像检测等无头运行环境的 DOM 并不完整
				// （例如 #hp 下面没有可用的子节点 / 子节点没有 appendChild）。
				// 它是在 update 事件里被调用的，一旦抛异常，doAction 链就断了，
				// 整个录像会卡死在第一次流血的时候，因此这里整体做异常保护。
				try {
				if (this.isBleeding()) {
					let bleed_turns = Number.isFinite(this.turnsLeft) ? this.turnsLeft.toString() : "永久";
					const BLEED_TURNS_TEXT = "流血 " + bleed_turns;
				
					core.setStatusBarInnerHTML("bleed", BLEED_TURNS_TEXT , "color: #FF8888"); 
					// 生命数值右上角显示下一回合将受到的流血伤害小字
					/** @property {object} bleedDamageLabel 流血伤害显示标签 */
					let bleedDamageLabel = core.statusBar.bleedNextDamage;
					// 存在则更新显示
					if (bleedDamageLabel) {
        				core.setStatusBarInnerHTML("bleedNextDamage", "-" 
							+ core.formatBigNumber(this.nextTurnDealt), "color: #FF8888");
       					bleedDamageLabel.style.display = "";
        				// setStatusBarInnerHTML('hp', ...) 会重写 #hp 内容，导致小字被摘掉，因此每次更新后重新接回数值文本末尾
        				let hpTextNode = core.statusBar.hp.children[0];
        				// 无头环境（录像检测）下 children[0] 可能只是个文本占位对象，没有 appendChild，需要先判断
        				if (hpTextNode && typeof hpTextNode.appendChild === 'function' && bleedDamageLabel.parentNode !== hpTextNode) hpTextNode.appendChild(bleedDamageLabel);
						}
					}
					else {
						if (core.statusBar.bleedNextDamage) core.statusBar.bleedNextDamage.style.display = "none"; // 不存在则不显示
						core.setStatusBarInnerHTML("bleed", "" , "color: #FF8888");}
				} catch (e) {
					// 无头环境（录像检测）里 DOM 不完整时只跳过显示，不能影响游戏与录像
					if (typeof console !== 'undefined' && console.warn) console.warn('流血状态栏显示失败（不影响游戏与录像）：' + (e && e.message));
					return false;
				}
				return true;
			}

			/** 在自绘状态栏的生命值右上角显示下一回合的流血伤害   
			 * 添加至functions.js/control.ui.drawStatusBar的最后一行使用。  
			 * 只在玩家开启自绘状态栏时有效  
			 * 本插件作者不会Canvas，应该不会用到了。  
			*/
			brushNewDisplayOnCanvas() {
				if (!this.isBleeding()) return false;

				let ctx, x, y;
				try {
				if (core.flags.statusCanvas) {
					if (core.domStyle.isVertical) {
						ctx = core.dom.statusCanvasCtx;
						x = 173;
						y = 26;
					} else if (!core.flags.hideLeftStatusBar) {
						ctx = core.dom.statusCanvasCtx;
						x = 42;
						y = 63;
					} else {
						return false;
					}
				} else if (core.flags.hideLeftStatusBar && !core.domStyle.isVertical) {
					ctx = core.dymCanvas['status'];
					if (!ctx) return false;
					let offset = core.status.hero.loc.x - core.bigmap.offsetX / 32 >= core._HEIGHT_ ? 0 : core._PY_;
					x = 42 + offset;
					y = 63;
				} else {
					return false;
				}

				let hpText = core.formatBigNumber(core.getRealStatus('hp'));
				core.ui.setFont(ctx, (/\w+/.test(hpText) ? 'italic ' : '') + 'bold 18px Verdana');
				let textWidth = ctx.measureText(hpText).width;
				core.ui.setFont(ctx, 'bold 11px Verdana');
				core.ui.fillBoldText(ctx, "-" + core.formatBigNumber(this.nextTurnDealt), x + textWidth + 2, y - 8, '#FF8888');
				} catch (e) {
					// 无头环境（录像检测）里 canvas 上下文可能不完整，绘制失败不应影响游戏
					if (typeof console !== 'undefined' && console.warn) console.warn('流血状态栏绘制失败（不影响游戏与录像）：' + (e && e.message));
					return false;
				}
				return true;
			}

		}

	this.bleed = new Bleed(null);
	
	// 在游戏开始前注册流血效果的状态栏显示功能
	assignHtmlElement: {
		if (document.getElementById('hp') && !core.statusBar.bleedNextDamage) {
			let damageLabel = document.createElement('span');
			damageLabel.id = 'bleedNextDamage';
			// 相对 #hp 的数值字体缩小并上标；不带 statusLabel/statusText 类，
			// 以免 control._resize_status 统一设置行高、颜色时把小字样式覆盖掉
			damageLabel.style.fontSize = '0.55em';
			damageLabel.style.verticalAlign = 'super';
			damageLabel.style.marginLeft = '0.1em';
			damageLabel.style.color = '#FF8888';
			damageLabel.style.display = 'none';
			// 登记到 core.statusBar，之后可用 core.setStatusBarInnerHTML('bleedNextDamage', ...) 写入内容
			core.statusBar.bleedNextDamage = damageLabel;
		}
		if (!document.getElementById('debuffCol')) return; // 如果没有显示debuff，就不会显示流血效果，故不实行HTML元素登记
		if (document.getElementById('bleed')) return; // 已经登记了 bleed，就不重复登记
		/** 将流血效果显示的文字定义为要登记的HTML元素 */
    	let assignee = document.createElement('span');
		/** 将流血效果显示的文字选择套用状态栏的CSS样式，即 statusLabel 样式*/
    	assignee.className = 'statusLabel';
		/** 给流血效果显示的文字起一个可索引的 id 为 bleed */
    	assignee.id = 'bleed';
		// 将流血效果显示的文字选择登记在 debuff 一行中
    	document.getElementById('debuffCol').appendChild(assignee);
		// 实施登记
    	core.statusBar.bleed = assignee;    
	}

	// 另起一行显示流血的写法，现禁用
	if (false) {
	let displayee = document.createElement('div');
	displayee.className = 'status';
	displayee.id = 'bleedCol';
	displayee.innerHTML = "<p class='statusLabel statusText' id='bleed'></p>";
	document.getElementById('statusBar').insertBefore(displayee, document.getElementById('statusCanvas'));
	// 在 setStatusBarInnerHTML 注册 bleed 类别
	core.statusBar.bleed = document.getElementById('bleed');
	}

	},

    /**
     * 技能栏插件
     * 复用引擎自带的「技能」状态行（#skillCol），把它原本只显示 flag:skillName 的文字
     * 换成可点击的技能图标 + 冷却回合数。
     *
     * 之所以复用 #skillCol 而不是新建一行：control._resize_status 用
     * statusHeight = (core._HEIGHT_ - 4) / count * 32 * scale * 0.8 计算每一行的行高，
     * statusBar 的字号也由 count 决定。新增一个 .status 行会让所有属性行等比变矮、字号缩小；
     * 而 #skillCol 本来就已经计入 count，占着同样高度却只显示一个「无」字，
     * 复用它对其他状态栏的行高、字号、显示与否完全没有影响。
     *
     * 新增技能只需要往 SKILL_LIST 里加一条配置。
     */
    "skillBar": function () {
        /**
         * 技能表：每一项是一个技能的配置。
         * @typedef {Object} skillConfig
         * @property {string} id      技能 id，同时作为道具 id 传给 core.useItem
         * @property {string} icon    core.material.icons.items 里的图标名
         * @property {Function} cooldown     返回剩余冷却回合数
         * @property {Function} maxCooldown  返回总冷却回合数，用作遮罩比例的分母
         * @property {Function} active       返回是否正处于生效中
         * @property {Function} owned        返回玩家是否已获得该技能
         */
        const SKILL_LIST = [
            {
                id: 'bloodRage',
                icon: 'bloodRage',
                cooldown: function () { return core.getFlag('bloodRageCD', 0); },
                maxCooldown: function () { return core.values.bloodRageParams.cooldown; },
                active: function () { return core.getFlag('inBloodRage', 0) == 1; },
                owned: function () { return core.hasItem('bloodRage'); }
            }
        ];

        /** 技能单元格的边长（未乘 scale），与工具栏图标一致 */
        const CELL_SIZE = 32;
        /** 图标裁切结果缓存：icon 名 -> dataURL，避免每次刷新都重新画离屏 canvas */
        let iconCache = {};
        /** 已创建的技能单元格：技能 id -> { cell, img, mask, num } */
        let cells = {};
        /** 技能栏容器是否已挂载 */
        let mounted = false;
        /** 是否已成功按实际行高设置过单元格尺寸 */
        let sized = false;

        /**
         * 从 items.png 裁出单个技能图标并转成 dataURL。
         * items.png 是整张打包图，所以用离屏 canvas 裁切后缓存，
         * 手法与 control.updateHeroIcon 一致。
         * @param {string} icon 图标名
         * @returns {string|null} 图标的 dataURL，失败返回 null
         */
        let getIconSrc = function (icon) {
            if (iconCache[icon]) return iconCache[icon];
            try {
                let image = core.material.images.items;
                let posY = core.material.icons.items[icon];
                if (!image || posY == null) return null;
                let canvas = document.createElement('canvas');
                canvas.width = canvas.height = CELL_SIZE;
                let ctx = canvas.getContext('2d');
                core.drawImage(ctx, image, 0, CELL_SIZE * posY, CELL_SIZE, CELL_SIZE, 0, 0, CELL_SIZE, CELL_SIZE);
                let src = canvas.toDataURL('image/png');
                iconCache[icon] = src;
                return src;
            } catch (e) {
                // 无头环境（录像检测）里 canvas 可能不可用，只跳过图标显示
                if (typeof console !== 'undefined' && console.warn) console.warn('技能图标裁切失败：' + (e && e.message));
                return null;
            }
        };

        /**
         * 创建技能栏的 DOM 并挂到 #skillCol 内。
         * 注意：容器与单元格都不能带 status / statusLabel / statusText / tools 这几个 class，
         * 否则会被 control._resize_status 统计进 count，或被 main.dom.status 等动态集合接管。
         * @returns {boolean} 是否挂载成功
         */
        let mount = function () {
            if (mounted) return true;
            let skillCol = document.getElementById('skillCol');
            if (!skillCol) return false;
            // 隐藏该行原有的图标与文字，改由技能单元格接管
            let originImg = document.getElementById('img-skill');
            let originText = document.getElementById('skill');
            if (originImg) originImg.style.display = 'none';
            if (originText) originText.style.display = 'none';

            let bar = document.createElement('div');
            bar.id = 'skillBar';
            skillCol.appendChild(bar);

            SKILL_LIST.forEach(function (cfg) {
                let cell = document.createElement('div');
                cell.className = 'skillCell';
                cell.setAttribute('data-skill', cfg.id);

                let img = document.createElement('img');
                img.className = 'skillIcon';
                // 素材可能尚未加载完成，此时 getIconSrc 返回 null，
                // 留待 refresh 时重试补上（iconCache 只缓存成功结果）
                let iconSrc = getIconSrc(cfg.icon);
                img.src = iconSrc || '';
                img.alt = cfg.id;

                // 冷却遮罩：高度按 剩余/总冷却 的比例自上而下覆盖
                let mask = document.createElement('div');
                mask.className = 'skillCdMask';

                // 剩余冷却回合数，悬浮在图标之上
                let num = document.createElement('span');
                num.className = 'skillCdNum';

                cell.appendChild(img);
                cell.appendChild(mask);
                cell.appendChild(num);
                bar.appendChild(cell);

                cells[cfg.id] = { cell: cell, img: img, mask: mask, num: num, iconReady: !!iconSrc };

                // 点击使用技能
                cell.onclick = function (e) {
                    e.stopPropagation();
                    // 回放中不响应：回放由 _replayAction_item 驱动，重复记录会让录像校验失败
                    if (!core.isPlaying() || core.isReplaying()) return;
                    // 事件进行中不响应
                    if (core.status.lockControl) return;
                    // 走引擎原生道具通道：内部会先 canUseItem，再执行 useItemEvent，
                    // 并 push 一条 "item:bloodRage" 进 route，录像可完整回放
                    core.useItem(cfg.id);
                };
            });

            mounted = true;
            return true;
        };

        /**
         * 按当前状态刷新技能栏的显示。
         * 整体做异常保护：无头环境（录像检测）里 DOM 不完整时只跳过显示，
         * 绝不能让 updateStatusBar 抛错导致 doAction 链断掉。
         */
        let refresh = function () {
            try {
                if (!mounted && !mount()) return;
                // 首次挂载后补一次尺寸计算：resize 可能早于 DOM 就绪而取不到行高
                if (!sized) resize();
                SKILL_LIST.forEach(function (cfg) {
                    let one = cells[cfg.id];
                    if (!one) return;
                    // 未获得的技能不显示
                    if (!cfg.owned()) {
                        one.cell.style.display = 'none';
                        return;
                    }
                    one.cell.style.display = '';

                    // 图标 src 补赋值：mount 可能早于素材加载完成而拿到空 src，
                    // iconCache 只缓存成功结果，这里重试即可自动补上图标。
                    // 用 cells 里的标记判断，不回读 DOM 属性，避免不同环境下行为差异。
                    if (!one.iconReady) {
                        let src = getIconSrc(cfg.icon);
                        if (src) {
                            one.img.src = src;
                            one.iconReady = true;
                        }
                    }

                    let cd = Math.max(0, Number(cfg.cooldown()) || 0);
                    let max = Math.max(1, Number(cfg.maxCooldown()) || 1);
                    let active = !!cfg.active();

                    // 生效中：高亮描边，此时冷却尚未开始
                    one.cell.classList.toggle('skillActive', active);
                    // 冷却中：图标置灰 + 遮罩 + 数字
                    one.cell.classList.toggle('skillCooling', cd > 0);

                    // 遮罩高度 = 剩余 / 总冷却
                    one.mask.style.height = cd > 0 ? Math.min(100, cd / max * 100) + '%' : '0%';
                    // 剩余回合数；就绪时不显示数字
                    one.num.textContent = cd > 0 ? String(cd) : '';

                    // 悬停提示：技能名 + 说明，走已有的 {{血怒说明}} 关键字，不重复写文案
                    let name = (core.material.items[cfg.id] || {}).name || cfg.id;
                    let text = core.getText(name + '说明');
                    one.cell.title = name + (text && text.indexOf('{{') != 0 ? '\n' + text : '');
                });
            } catch (e) {
                // 无头环境（录像检测）里 DOM 不完整时只跳过显示，不能影响游戏与录像
                if (typeof console !== 'undefined' && console.warn) console.warn('技能栏显示失败（不影响游戏与录像）：' + (e && e.message));
            }
        };

        /**
         * 按当前缩放比例调整技能栏尺寸。
         * 只调整技能栏自己的单元格边长，不碰任何 .status 行，
         * 因此不影响其他状态栏的行高与字号。
         * 单元格边长取「工具图标边长」与「该状态行实际高度」的较小值：
         * 状态行高由 _resize_status 按 count 动态算出（11 项时约 42px），
         * 固定用 32*scale 会超出所在行、压到下一行状态。
         */
        let resize = function () {
            try {
                // 未挂载时先尝试挂载：resize 可能早于第一次 updateStatusBar，
                // 若直接 return，技能栏尺寸就永远不会被设置
                if (!mounted && !mount()) return;
                let size = CELL_SIZE * core.domStyle.scale;
                let bar = document.getElementById('skillBar');
                // 取 #skillCol 的实际内容高度，避免单元格溢出该状态行
                let col = document.getElementById('skillCol');
                if (col && col.clientHeight > 0) {
                    size = Math.min(size, col.clientHeight);
                }
                if (bar) bar.style.height = size + 'px';
                SKILL_LIST.forEach(function (cfg) {
                    let one = cells[cfg.id];
                    if (!one) return;
                    one.cell.style.width = size + 'px';
                    one.cell.style.height = size + 'px';
                    // 冷却数字随图标大小缩放，保证小屏下仍可读
                    one.num.style.fontSize = Math.max(11, size * 0.42) + 'px';
                });
                // 只有取到真实行高（未被 32*scale 兜底）才算设置成功，
                // 否则留待 DOM 就绪后由 refresh 再补算一次
                if (col && col.clientHeight > 0) sized = true;
            } catch (e) {
                if (typeof console !== 'undefined' && console.warn) console.warn('技能栏自适应失败（不影响游戏与录像）：' + (e && e.message));
            }
        };

        this.skillBar = {
            /** 技能表，便于外部读取 */
            list: SKILL_LIST,
            /** 刷新技能栏显示 */
            refresh: refresh,
            /** 按缩放比例调整尺寸 */
            resize: resize
        };

        // 注册自己的 resize：control._doResize 会依次调用所有已注册的 resize
        core.control.registerResize('skillBar', function () {
            resize();
        });
    },
	
    "drawLight": function () {

		// 绘制灯光/漆黑层效果。调用方式 core.plugin.drawLight(...)
		// 【参数说明】
		// name：必填，要绘制到的画布名；可以是一个系统画布，或者是个自定义画布；如果不存在则创建
		// color：可选，只能是一个0~1之间的数，为不透明度的值。不填则默认为0.9。
		// lights：可选，一个数组，定义了每个独立的灯光。
		//        其中每一项是三元组 [x,y,r] x和y分别为该灯光的横纵坐标，r为该灯光的半径。
		// lightDec：可选，0到1之间，光从多少百分比才开始衰减（在此范围内保持全亮），不设置默认为0。
		//        比如lightDec为0.5代表，每个灯光部分内圈50%的范围全亮，50%以后才开始快速衰减。
		// 【调用样例】
		// core.plugin.drawLight('curtain'); // 在curtain层绘制全图不透明度0.9，等价于更改画面色调为[0,0,0,0.9]。
		// core.plugin.drawLight('ui', 0.95, [[25,11,46]]); // 在ui层绘制全图不透明度0.95，其中在(25,11)点存在一个半径为46的灯光效果。
		// core.plugin.drawLight('test', 0.2, [[25,11,46,0.1]]); // 创建一个test图层，不透明度0.2，其中在(25,11)点存在一个半径为46的灯光效果，灯光中心不透明度0.1。
		// core.plugin.drawLight('test2', 0.9, [[25,11,46],[105,121,88],[301,221,106]]); // 创建test2图层，且存在三个灯光效果，分别是中心(25,11)半径46，中心(105,121)半径88，中心(301,221)半径106。
		// core.plugin.drawLight('xxx', 0.3, [[25,11,46],[105,121,88,0.2]], 0.4); // 存在两个灯光效果，它们在内圈40%范围内保持全亮，40%后才开始衰减。
		this.drawLight = function (name, color, lights, lightDec) {

			// 清空色调层；也可以修改成其它层比如animate/weather层，或者用自己创建的canvas
			var ctx = core.getContextByName(name);
			if (ctx == null) {
				if (typeof name == 'string')
					ctx = core.createCanvas(name, 0, 0, core._PX_ || core.__PIXELS__, core._PY_ || core.__PIXELS__, 98);
				else return;
			}

			ctx.mozImageSmoothingEnabled = false;
			ctx.webkitImageSmoothingEnabled = false;
			ctx.msImageSmoothingEnabled = false;
			ctx.imageSmoothingEnabled = false;

			core.clearMap(name);
			// 绘制色调层，默认不透明度
			if (color == null) color = 0.9;
			ctx.fillStyle = "rgba(0,0,0," + color + ")";
			ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

			lightDec = core.clamp(lightDec, 0, 1);

			// 绘制每个灯光效果
			ctx.globalCompositeOperation = 'destination-out';
			lights.forEach(function (light) {
				// 坐标，半径，中心不透明度
				var x = light[0],
					y = light[1],
					r = light[2];
				// 计算衰减距离
				var decDistance = parseInt(r * lightDec);
				// 正方形区域的直径和左上角坐标
				var grd = ctx.createRadialGradient(x, y, decDistance, x, y, r);
				grd.addColorStop(0, "rgba(0,0,0,1)");
				grd.addColorStop(1, "rgba(0,0,0,0)");
				ctx.beginPath();
				ctx.fillStyle = grd;
				ctx.arc(x, y, r, 0, 2 * Math.PI);
				ctx.fill();
			});
			ctx.globalCompositeOperation = 'source-over';
			// 可以在任何地方（如afterXXX或自定义脚本事件）调用函数，方法为  core.plugin.xxx();
		}
	},
    "shop": function () {
		// 【全局商店】相关的功能
		// 
		// 打开一个全局商店
		// shopId：要打开的商店id；noRoute：是否不计入录像
		this.openShop = function (shopId, noRoute) {
			var shop = core.status.shops[shopId];
			// Step 1: 检查能否打开此商店
			if (!this.canOpenShop(shopId)) {
				core.drawTip("该商店尚未开启");
				return false;
			}

			// Step 2: （如有必要）记录打开商店的脚本事件
			if (!noRoute) {
				core.status.route.push("shop:" + shopId);
			}

			// Step 3: 检查道具商店 or 公共事件
			if (shop.item) {
				if (core.openItemShop) {
					core.openItemShop(shopId);
				} else {
					core.playSound('操作失败');
					core.insertAction("道具商店插件不存在！请检查是否存在该插件！");
				}
				return;
			}
			if (shop.commonEvent) {
				core.insertCommonEvent(shop.commonEvent, shop.args);
				return;
			}

			_shouldProcessKeyUp = true;

			// Step 4: 执行标准公共商店    
			core.insertAction(this._convertShop(shop));
			return true;
		}

		////// 将一个全局商店转变成可预览的公共事件 //////
		this._convertShop = function (shop) {
			return [
				{ "type": "function", "function": "function() {core.addFlag('@temp@shop', 1);}" },
				{
					"type": "while",
					"condition": "true",
					"data": [
						// 检测能否访问该商店
						{
							"type": "if",
							"condition": "core.isShopVisited('" + shop.id + "')",
							"true": [
								// 可以访问，直接插入执行效果
								{ "type": "function", "function": "function() { core.plugin._convertShop_replaceChoices('" + shop.id + "', false) }" },
							],
							"false": [
								// 不能访问的情况下：检测能否预览
								{
									"type": "if",
									"condition": shop.disablePreview,
									"true": [
										// 不可预览，提示并退出
										{ "type": "playSound", "name": "操作失败" },
										"当前无法访问该商店！",
										{ "type": "break" },
									],
									"false": [
										// 可以预览：将商店全部内容进行替换
										{ "type": "tip", "text": "当前处于预览模式，不可购买" },
										{ "type": "function", "function": "function() { core.plugin._convertShop_replaceChoices('" + shop.id + "', true) }" },
									]
								}
							]
						}
					]
				},
				{ "type": "function", "function": "function() {core.addFlag('@temp@shop', -1);}" }
			];
		}

		this._convertShop_replaceChoices = function (shopId, previewMode) {
			var shop = core.status.shops[shopId];
			var choices = (shop.choices || []).filter(function (choice) {
				if (choice.condition == null || choice.condition == '') return true;
				try { return core.calValue(choice.condition); } catch (e) { return true; }
			}).map(function (choice) {
				var ableToBuy = core.calValue(choice.need);
				return {
					"text": choice.text,
					"icon": choice.icon,
					"color": ableToBuy && !previewMode ? choice.color : [153, 153, 153, 1],
					"action": ableToBuy && !previewMode ? [{ "type": "playSound", "name": "商店" }].concat(choice.action) : [
						{ "type": "playSound", "name": "操作失败" },
						{ "type": "tip", "text": previewMode ? "预览模式下不可购买" : "购买条件不足" }
					]
				};
			}).concat({ "text": "离开", "action": [{ "type": "playSound", "name": "取消" }, { "type": "break" }] });
			core.insertAction({ "type": "choices", "text": shop.text, "choices": choices });
		}

		/// 是否访问过某个快捷商店
		this.isShopVisited = function (id) {
			if (!core.hasFlag("__shops__")) core.setFlag("__shops__", {});
			var shops = core.getFlag("__shops__");
			if (!shops[id]) shops[id] = {};
			return shops[id].visited;
		}

		/// 当前应当显示的快捷商店列表
		this.listShopIds = function () {
			return Object.keys(core.status.shops).filter(function (id) {
				return core.isShopVisited(id) || !core.status.shops[id].mustEnable;
			});
		}

		/// 是否能够打开某个商店
		this.canOpenShop = function (id) {
			if (this.isShopVisited(id)) return true;
			var shop = core.status.shops[id];
			if (shop.item || shop.commonEvent || shop.mustEnable) return false;
			return true;
		}

		/// 启用或禁用某个快捷商店
		this.setShopVisited = function (id, visited) {
			if (!core.hasFlag("__shops__")) core.setFlag("__shops__", {});
			var shops = core.getFlag("__shops__");
			if (!shops[id]) shops[id] = {};
			if (visited) shops[id].visited = true;
			else delete shops[id].visited;
		}

		/// 能否使用快捷商店
		this.canUseQuickShop = function (id) {
			// 如果返回一个字符串，表示不能，字符串为不能使用的提示
			// 返回null代表可以使用

			// 检查当前楼层的canUseQuickShop选项是否为false
			if (core.status.thisMap.canUseQuickShop === false)
				return '当前楼层不能使用快捷商店。';
			return null;
		}

		var _shouldProcessKeyUp = true;

		/// 允许商店X键退出
		core.registerAction('keyUp', 'shops', function (keycode) {
			if (!core.status.lockControl || core.status.event.id != 'action') return false;
			if ((keycode == 13 || keycode == 32) && !_shouldProcessKeyUp) {
				_shouldProcessKeyUp = true;
				return true;
			}

			if (!core.hasFlag("@temp@shop") || core.status.event.data.type != 'choices') return false;
			var data = core.status.event.data.current;
			var choices = data.choices;
			var topIndex = core.actions._getChoicesTopIndex(choices.length);
			if (keycode == 88 || keycode == 27) { // X, ESC
				core.actions._clickAction(core._HALF_WIDTH_ || core.__HALF_SIZE__, topIndex + choices.length - 1);
				return true;
			}
			return false;
		}, 60);

		/// 允许长按空格或回车连续执行操作
		core.registerAction('keyDown', 'shops', function (keycode) {
			if (!core.status.lockControl || !core.hasFlag("@temp@shop") || core.status.event.id != 'action') return false;
			if (core.status.event.data.type != 'choices') return false;
			core.status.onShopLongDown = true;
			var data = core.status.event.data.current;
			var choices = data.choices;
			var topIndex = core.actions._getChoicesTopIndex(choices.length);
			if (keycode == 13 || keycode == 32) { // Space, Enter
				core.actions._clickAction(core._HALF_WIDTH_ || core.__HALF_SIZE__, topIndex + core.status.event.selection);
				_shouldProcessKeyUp = false;
				return true;
			}
			return false;
		}, 60);

		// 允许长按屏幕连续执行操作
		core.registerAction('longClick', 'shops', function (x, y, px, py) {
			if (!core.status.lockControl || !core.hasFlag("@temp@shop") || core.status.event.id != 'action') return false;
			if (core.status.event.data.type != 'choices') return false;
			var data = core.status.event.data.current;
			var choices = data.choices;
			var topIndex = core.actions._getChoicesTopIndex(choices.length);
			if (Math.abs(x - (core._HALF_WIDTH_ || core.__HALF_SIZE__)) <= 2 && y >= topIndex && y < topIndex + choices.length) {
				core.actions._clickAction(x, y);
				return true;
			}
			return false;
		}, 60);
	},
    "removeMap": function () {
		// 高层塔砍层插件，删除后不会存入存档，不可浏览地图也不可飞到。
		// 推荐用法：
		// 对于超高层或分区域塔，当在1区时将2区以后的地图删除；1区结束时恢复2区，进二区时删除1区地图，以此类推
		// 这样可以大幅减少存档空间，以及加快存读档速度

		// 删除楼层
		// core.removeMaps("MT1", "MT300") 删除MT1~MT300之间的全部层
		// core.removeMaps("MT10") 只删除MT10层
		this.removeMaps = function (fromId, toId) {
			toId = toId || fromId;
			var fromIndex = core.floorIds.indexOf(fromId),
				toIndex = core.floorIds.indexOf(toId);
			if (toIndex < 0) toIndex = core.floorIds.length - 1;
			flags.__visited__ = flags.__visited__ || {};
			flags.__removed__ = flags.__removed__ || [];
			flags.__disabled__ = flags.__disabled__ || {};
			flags.__leaveLoc__ = flags.__leaveLoc__ || {};
			for (var i = fromIndex; i <= toIndex; ++i) {
				var floorId = core.floorIds[i];
				if (core.status.maps[floorId].deleted) continue;
				delete flags.__visited__[floorId];
				flags.__removed__.push(floorId);
				delete flags.__disabled__[floorId];
				delete flags.__leaveLoc__[floorId];
				(core.status.autoEvents || []).forEach(function (event) {
					if (event.floorId == floorId && event.currentFloor) {
						core.autoEventExecuting(event.symbol, false);
						core.autoEventExecuted(event.symbol, false);
					}
				});
				core.status.maps[floorId].deleted = true;
				core.status.maps[floorId].canFlyTo = false;
				core.status.maps[floorId].canFlyFrom = false;
				core.status.maps[floorId].cannotViewMap = true;
			}
		}

		// 恢复楼层
		// core.resumeMaps("MT1", "MT300") 恢复MT1~MT300之间的全部层
		// core.resumeMaps("MT10") 只恢复MT10层
		this.resumeMaps = function (fromId, toId) {
			toId = toId || fromId;
			var fromIndex = core.floorIds.indexOf(fromId),
				toIndex = core.floorIds.indexOf(toId);
			if (toIndex < 0) toIndex = core.floorIds.length - 1;
			flags.__removed__ = flags.__removed__ || [];
			for (var i = fromIndex; i <= toIndex; ++i) {
				var floorId = core.floorIds[i];
				if (!core.status.maps[floorId].deleted) continue;
				flags.__removed__ = flags.__removed__.filter(function (f) { return f != floorId; });
				core.status.maps[floorId] = core.loadFloor(floorId);
			}
		}

		// 分区砍层相关
		var inAnyPartition = function (floorId) {
			var inPartition = false;
			(core.floorPartitions || []).forEach(function (floor) {
				var fromIndex = core.floorIds.indexOf(floor[0]);
				var toIndex = core.floorIds.indexOf(floor[1]);
				var index = core.floorIds.indexOf(floorId);
				if (fromIndex < 0 || index < 0) return;
				if (toIndex < 0) toIndex = core.floorIds.length - 1;
				if (index >= fromIndex && index <= toIndex) inPartition = true;
			});
			return inPartition;
		}

		// 分区砍层
		this.autoRemoveMaps = function (floorId) {
			if (main.mode != 'play' || !inAnyPartition(floorId)) return;
			// 根据分区信息自动砍层与恢复
			(core.floorPartitions || []).forEach(function (floor) {
				var fromIndex = core.floorIds.indexOf(floor[0]);
				var toIndex = core.floorIds.indexOf(floor[1]);
				var index = core.floorIds.indexOf(floorId);
				if (fromIndex < 0 || index < 0) return;
				if (toIndex < 0) toIndex = core.floorIds.length - 1;
				if (index >= fromIndex && index <= toIndex) {
					core.resumeMaps(core.floorIds[fromIndex], core.floorIds[toIndex]);
				} else {
					core.removeMaps(core.floorIds[fromIndex], core.floorIds[toIndex]);
				}
			});
		}
	},
    "fiveLayers": function () {
		// 是否启用五图层（增加背景2层和前景2层） 将__enable置为true即会启用；启用后请保存后刷新编辑器
		// 背景层2将会覆盖背景层 被事件层覆盖 前景层2将会覆盖前景层
		// 另外 请注意加入两个新图层 会让大地图的性能降低一些
		// 插件作者：ad
		var __enable = false;
		if (!__enable) return;

		// 创建新图层
		function createCanvas (name, zIndex) {
			if (!name) return;
			var canvas = document.createElement('canvas');
			canvas.id = name;
			canvas.className = 'gameCanvas anti-aliasing';
			// 编辑器模式下设置zIndex会导致加入的图层覆盖优先级过高
			if (main.mode != "editor") canvas.style.zIndex = zIndex || 0;
			// 将图层插入进游戏内容
			document.getElementById('gameDraw').appendChild(canvas);
			var ctx = canvas.getContext('2d');
			core.canvas[name] = ctx;
			canvas.width = core._PX_ || core.__PIXELS__;
			canvas.height = core._PY_ || core.__PIXELS__;
			return canvas;
		}

		var bg2Canvas = createCanvas('bg2', 20);
		var fg2Canvas = createCanvas('fg2', 63);
		// 大地图适配
		core.bigmap.canvas = ["bg2", "fg2", "bg", "event", "event2", "fg", "damage"];
		core.initStatus.bg2maps = {};
		core.initStatus.fg2maps = {};

		if (main.mode == 'editor') {
			/*插入编辑器的图层 不做此步新增图层无法在编辑器显示*/
			// 编辑器图层覆盖优先级 eui > efg > fg(前景层) > event2(48*32图块的事件层) > event(事件层) > bg(背景层)
			// 背景层2(bg2) 插入事件层(event)之前(即bg与event之间)
			document.getElementById('mapEdit').insertBefore(bg2Canvas, document.getElementById('event'));
			// 前景层2(fg2) 插入编辑器前景(efg)之前(即fg之后)
			document.getElementById('mapEdit').insertBefore(fg2Canvas, document.getElementById('ebm'));
			// 原本有三个图层 从4开始添加
			var num = 4;
			// 新增图层存入editor.dom中
			editor.dom.bg2c = core.canvas.bg2.canvas;
			editor.dom.bg2Ctx = core.canvas.bg2;
			editor.dom.fg2c = core.canvas.fg2.canvas;
			editor.dom.fg2Ctx = core.canvas.fg2;
			editor.dom.maps.push('bg2map', 'fg2map');
			editor.dom.canvas.push('bg2', 'fg2');

			// 创建编辑器上的按钮
			var createCanvasBtn = function (name) {
				// 电脑端创建按钮
				var input = document.createElement('input');
				// layerMod4/layerMod5
				var id = 'layerMod' + num++;
				// bg2map/fg2map
				var value = name + 'map';
				input.type = 'radio';
				input.name = 'layerMod';
				input.id = id;
				input.value = value;
				editor.dom[id] = input;
				input.onchange = function () {
					editor.uifunctions.setLayerMod(value);
				}
				return input;
			};

			var createCanvasBtn_mobile = function (name) {
				// 手机端往选择列表中添加子选项
				var input = document.createElement('option');
				var id = 'layerMod' + num++;
				var value = name + 'map';
				input.name = 'layerMod';
				input.value = value;
				editor.dom[id] = input;
				return input;
			};
			if (!editor.isMobile) {
				var input = createCanvasBtn('bg2');
				var input2 = createCanvasBtn('fg2');
				// 获取事件层及其父节点
				var child = document.getElementById('layerMod'),
					parent = child.parentNode;
				// 背景层2插入事件层前
				parent.insertBefore(input, child);
				// 不能直接更改背景层2的innerText 所以创建文本节点
				var txt = document.createTextNode('bg2');
				// 插入事件层前(即新插入的背景层2前)
				parent.insertBefore(txt, child);
				// 向最后插入前景层2(即插入前景层后)
				parent.appendChild(input2);
				var txt2 = document.createTextNode('fg2');
				parent.appendChild(txt2);
				parent.childNodes[2].replaceWith("bg");
				parent.childNodes[6].replaceWith("事件");
				parent.childNodes[8].replaceWith("fg");
			} else {
				var input = createCanvasBtn_mobile('bg2');
				var input2 = createCanvasBtn_mobile('fg2');
				// 手机端因为是选项 所以可以直接改innerText
				input.innerText = '背景层2';
				input2.innerText = '前景层2';
				var parent = document.getElementById('layerMod');
				parent.insertBefore(input, parent.children[1]);
				parent.appendChild(input2);
			}
		}

		var _loadFloor_doNotCopy = core.maps._loadFloor_doNotCopy;
		core.maps._loadFloor_doNotCopy = function () {
			return ["bg2map", "fg2map"].concat(_loadFloor_doNotCopy());
		}
		////// 绘制背景和前景层 //////
		core.maps._drawBg_draw = function (floorId, toDrawCtx, cacheCtx, config) {
			config.ctx = cacheCtx;
			core.maps._drawBg_drawBackground(floorId, config);
			// ------ 调整这两行的顺序来控制是先绘制贴图还是先绘制背景图块；后绘制的覆盖先绘制的。
			core.maps._drawFloorImages(floorId, config.ctx, 'bg', null, null, config.onMap);
			core.maps._drawBgFgMap(floorId, 'bg', config);
			if (config.onMap) {
				core.drawImage(toDrawCtx, cacheCtx.canvas, core.bigmap.v2 ? -32 : 0, core.bigmap.v2 ? -32 : 0);
				core.clearMap('bg2');
				core.clearMap(cacheCtx);
			}
			core.maps._drawBgFgMap(floorId, 'bg2', config);
			if (config.onMap) core.drawImage('bg2', cacheCtx.canvas, core.bigmap.v2 ? -32 : 0, core.bigmap.v2 ? -32 : 0);
			config.ctx = toDrawCtx;
		}
		core.maps._drawFg_draw = function (floorId, toDrawCtx, cacheCtx, config) {
			config.ctx = cacheCtx;
			// ------ 调整这两行的顺序来控制是先绘制贴图还是先绘制前景图块；后绘制的覆盖先绘制的。
			core.maps._drawFloorImages(floorId, config.ctx, 'fg', null, null, config.onMap);
			core.maps._drawBgFgMap(floorId, 'fg', config);
			if (config.onMap) {
				core.drawImage(toDrawCtx, cacheCtx.canvas, core.bigmap.v2 ? -32 : 0, core.bigmap.v2 ? -32 : 0);
				core.clearMap('fg2');
				core.clearMap(cacheCtx);
			}
			core.maps._drawBgFgMap(floorId, 'fg2', config);
			if (config.onMap) core.drawImage('fg2', cacheCtx.canvas, core.bigmap.v2 ? -32 : 0, core.bigmap.v2 ? -32 : 0);
			config.ctx = toDrawCtx;
		}
		////// 移动判定 //////
		core.maps._generateMovableArray_arrays = function (floorId) {
			return {
				bgArray: this.getBgMapArray(floorId),
				fgArray: this.getFgMapArray(floorId),
				eventArray: this.getMapArray(floorId),
				bg2Array: this._getBgFgMapArray('bg2', floorId),
				fg2Array: this._getBgFgMapArray('fg2', floorId)
			};
		}
	},
    "fixBgFgMapAnimate": function () {
		/* ---------- 功能说明 ---------- *

		修复 hideBgFgMap / showBgFgMap 对背景层、前景层里「多帧动画图块」隐藏无效的问题：
		这类图块隐藏后会先消失一下，但大约 0.3 秒（animateSpeed）后立刻自己画回来。

		---------- 一、现象与触发条件 ---------- *

		用 setBgFgBlock 把 animates（传送门、门等）/ npc / enemy / items 这类多帧图块
		放进 bg / fg 层（本项目实例：MH9 的 1,5 事件把 leftPortal 放进背景层 bg 的 [1,5]），
		之后再 hideBgFgMap 隐藏它，图块会先消失一下，随后立刻复原。
		而普通的静态 tileset / terrains 图块放在 bg / fg 层时，hideBgFgMap 是正常的。

		---------- 二、引擎里为什么会复原 ---------- *

		1. 背景层 / 前景层的绘制会走 _drawBgFgMap → _drawMap_drawBlockInfo：
		   每画完一个图块，还会调用 core.addGlobalAnimate(block)。
		   只有 animate > 1 的图块会被登记进 core.status.globalAnimateObjs / autotileAnimateObjs：
		     · animates 类图块默认 4 帧（_getAnimateFrames），autotile 动图也会登记；
		     · 静态 tileset / terrains 的 animate 是 1，addGlobalAnimate 里直接 return，不登记。
		   登记的内容包含坐标和层名：{ x, y, name }，其中 name 就是所在层名
		   （'bg' / 'fg' / 'bg2' / 'fg2'，由 _drawBgFgMap 里的 block.name = name 写入）。

		2. 隐藏 / 显示图层块走 core.maps._triggerBgFgMap：
		   它只做三件事——
		     · 把坐标写进 flag:__bgd__（show 时从里面删掉），_getBgFgMapArray 重算时把这些格当 0；
		     · 把缓存 core.status.<name>maps[floorId] 置空；
		     · 调用 core.redrawMap() 重绘整张地图。
		   它【没有】对受影响的坐标调用 core.removeGlobalAnimate(x, y, name)。

		3. redrawMap 只清理 bigmap.canvas 里的画布，不会清空 globalAnimateObjs；
		   而全局动画帧 _animationFrame_globalAnimate 每 core.values.animateSpeed 毫秒
		   （本项目 project/data.js 里是 300）遍历 globalAnimateObjs，
		   对每个残留条目调用 core.drawBlock(block, status) → _drawBlockInfo_bgfg(...)：
		   直接清空该格、铺地面、把原图块重画回 bg / fg 画布，并且【不检查 __bgd__】。
		   于是 redrawMap 刚把图块擦掉，下一帧动画又把它画回来，表现为「一消失就立刻复原」。

		4. 对比事件层：hideBlock → _removeBlockFromMap 里调用了 core.removeGlobalAnimate(x, y)，
		   所以事件层的多帧图块用 hide / show 不会有这个问题，只有 bg / fg 图层块中招。

		---------- 三、修复思路 ---------- *

		覆写 core.maps._triggerBgFgMap：先按 loc 把每个目标坐标从动画登记表里摘掉，再走原逻辑。
		· 隐藏（hide）时：摘掉后不会再有动画帧把它画回来，隐藏才能保持住；
		· 显示（show）时：摘掉也无妨，随后的 redrawMap 会把该格重新画一遍，
		  _drawMap_drawBlockInfo 会重新调用 addGlobalAnimate 把它登记回去。
		注意第三参必须传层名 name（'bg' / 'fg' / 'bg2' / 'fg2'），
		因为 removeGlobalAnimate(x, y, name) 是按 block.name 过滤的，层名不对就删不掉。

		该修复只影响背景 / 前景层图块，不改 libs/ 下的引擎源码（改引擎行为优先在 plugins.js 复写）。

		*/

		if (this._bgFgMapAnimatePatched) return; // 已挂载则跳过，避免重复包装

		this._bgFgMapAnimatePatched = true;

		// 保存原函数：hideBgFgMap / showBgFgMap 最终都调用它
		let _triggerBgFgMap = core.maps._triggerBgFgMap;

		core.maps._triggerBgFgMap = function (type, name, loc, floorId, callback) {
			// loc 兼容两种写法：单个 [x, y] 和坐标数组 [[x, y], [x, y], ...]
			if (name && loc && loc.length) {
				let list = (typeof loc[0] == 'number' && typeof loc[1] == 'number') ? [loc] : loc;
				list.forEach(function (t) {
					// 按「坐标 + 层名」精确移除动画登记：只清当前层该格的条目，
					// 不会误伤同一格在别的层（如事件层）的动画
					core.removeGlobalAnimate(t[0], t[1], name);
				});
			}
			// 再执行引擎原本的逻辑：写 / 清 flag:__bgd__、清缓存、redrawMap、回调
			return _triggerBgFgMap.apply(this, arguments);
		};
	},
    "itemShop": function () {
		// 道具商店相关的插件
		// 可在全塔属性-全局商店中使用「道具商店」事件块进行编辑（如果找不到可以在入口方块中找）

		var shopId = null; // 当前商店ID
		var type = 0; // 当前正在选中的类型，0买入1卖出
		var selectItem = 0; // 当前正在选中的道具
		var selectCount = 0; // 当前已经选中的数量
		var page = 0;
		var totalPage = 0;
		var totalMoney = 0;
		var list = [];
		var shopInfo = null; // 商店信息
		var choices = []; // 商店选项
		var use = 'money';
		var useText = '金币';

		var bigFont = core.ui._buildFont(20, false),
			middleFont = core.ui._buildFont(18, false);

		this._drawItemShop = function () {
			// 绘制道具商店

			// Step 1: 背景和固定的几个文字
			core.ui._createUIEvent();
			core.clearMap('uievent');
			core.ui.clearUIEventSelector();
			core.setTextAlign('uievent', 'left');
			core.setTextBaseline('uievent', 'top');
			core.fillRect('uievent', 0, 0, 416, 416, 'black');
			core.drawWindowSkin('winskin.png', 'uievent', 0, 0, 416, 56);
			core.drawWindowSkin('winskin.png', 'uievent', 0, 56, 312, 56);
			core.drawWindowSkin('winskin.png', 'uievent', 0, 112, 312, 304);
			core.drawWindowSkin('winskin.png', 'uievent', 312, 56, 104, 56);
			core.drawWindowSkin('winskin.png', 'uievent', 312, 112, 104, 304);
			core.setFillStyle('uievent', 'white');
			core.setStrokeStyle('uievent', 'white');
			core.fillText("uievent", "购买", 32, 74, 'white', bigFont);
			core.fillText("uievent", "卖出", 132, 74);
			core.fillText("uievent", "离开", 232, 74);
			core.fillText("uievent", "当前" + useText, 324, 66, null, middleFont);
			core.setTextAlign("uievent", "right");
			core.fillText("uievent", core.formatBigNumber(core.status.hero[use]), 405, 89);
			core.setTextAlign("uievent", "left");
			core.ui.drawUIEventSelector(1, "winskin.png", 22 + 100 * type, 66, 60, 33);
			if (selectItem != null) {
				core.setTextAlign('uievent', 'center');
				core.fillText("uievent", type == 0 ? "买入个数" : "卖出个数", 364, 320, null, bigFont);
				core.fillText("uievent", "<   " + selectCount + "   >", 364, 350);
				core.fillText("uievent", "确定", 364, 380);
			}

			// Step 2：获得列表并展示
			list = choices.filter(function (one) {
				if (one.condition != null && one.condition != '') {
					try { if (!core.calValue(one.condition)) return false; } catch (e) { }
				}
				return (type == 0 && one.money != null) || (type == 1 && one.sell != null);
			});
			var per_page = 6;
			totalPage = Math.ceil(list.length / per_page);
			page = Math.floor((selectItem || 0) / per_page) + 1;

			// 绘制分页
			if (totalPage > 1) {
				var half = 156;
				core.setTextAlign('uievent', 'center');
				core.fillText('uievent', page + " / " + totalPage, half, 388, null, middleFont);
				if (page > 1) core.fillText('uievent', '上一页', half - 80, 388);
				if (page < totalPage) core.fillText('uievent', '下一页', half + 80, 388);
			}
			core.setTextAlign('uievent', 'left');

			// 绘制每一项
			var start = (page - 1) * per_page;
			for (var i = 0; i < per_page; ++i) {
				var curr = start + i;
				if (curr >= list.length) break;
				var item = list[curr];
				core.drawIcon('uievent', item.id, 10, 125 + i * 40);
				core.setTextAlign('uievent', 'left');
				core.fillText('uievent', core.material.items[item.id].name, 50, 132 + i * 40, null, bigFont);
				core.setTextAlign('uievent', 'right');
				core.fillText('uievent', (type == 0 ? core.calValue(item.money) : core.calValue(item.sell)) + useText + "/个", 300, 133 + i * 40, null, middleFont);
				core.setTextAlign("uievent", "left");
				if (curr == selectItem) {
					// 绘制描述，文字自动放缩
					var text = core.material.items[item.id].text || "该道具暂无描述";
					try { text = core.replaceText(text); } catch (e) { }
					for (var fontSize = 20; fontSize >= 8; fontSize -= 2) {
						var config = { left: 10, fontSize: fontSize, maxWidth: 403 };
						var height = core.getTextContentHeight(text, config);
						if (height <= 50) {
							config.top = (56 - height) / 2;
							core.drawTextContent("uievent", text, config);
							break;
						}
					}
					core.ui.drawUIEventSelector(2, "winskin.png", 8, 120 + i * 40, 295, 40);
					if (type == 0 && item.number != null) {
						core.fillText("uievent", "存货", 324, 132, null, bigFont);
						core.setTextAlign("uievent", "right");
						core.fillText("uievent", item.number, 406, 132, null, null, 40);
					} else if (type == 1) {
						core.fillText("uievent", "数量", 324, 132, null, bigFont);
						core.setTextAlign("uievent", "right");
						core.fillText("uievent", core.itemCount(item.id), 406, 132, null, null, 40);
					}
					core.setTextAlign("uievent", "left");
					core.fillText("uievent", "预计" + useText, 324, 250);
					core.setTextAlign("uievent", "right");
					totalMoney = selectCount * (type == 0 ? core.calValue(item.money) : core.calValue(item.sell));
					core.fillText("uievent", core.formatBigNumber(totalMoney), 405, 280);

					core.setTextAlign("uievent", "left");
					core.fillText("uievent", type == 0 ? "已购次数" : "已卖次数", 324, 170);
					core.setTextAlign("uievent", "right");
					core.fillText("uievent", (type == 0 ? item.money_count : item.sell_count) || 0, 405, 200);
				}
			}

			core.setTextAlign('uievent', 'left');
			core.setTextBaseline('uievent', 'alphabetic');
		}

		var _add = function (item, delta) {
			if (item == null) return;
			selectCount = core.clamp(
				selectCount + delta, 0,
				Math.min(type == 0 ? Math.floor(core.status.hero[use] / core.calValue(item.money)) : core.itemCount(item.id),
					type == 0 && item.number != null ? item.number : Number.MAX_SAFE_INTEGER)
			);
		}

		var _confirm = function (item) {
			if (item == null || selectCount == 0) return;
			if (type == 0) {
				core.status.hero[use] -= totalMoney;
				core.getItem(item.id, selectCount);
				core.stopSound();
				core.playSound('确定');
				if (item.number != null) item.number -= selectCount;
				item.money_count = (item.money_count || 0) + selectCount;
			} else {
				core.status.hero[use] += totalMoney;
				core.removeItem(item.id, selectCount);
				core.playSound('确定');
				core.drawTip("成功卖出" + selectCount + "个" + core.material.items[item.id].name, item.id);
				if (item.number != null) item.number += selectCount;
				item.sell_count = (item.sell_count || 0) + selectCount;
			}
			selectCount = 0;
		}

		this._performItemShopKeyBoard = function (keycode) {
			var item = list[selectItem] || null;
			// 键盘操作
			switch (keycode) {
				case 38: // up
					if (selectItem == null) break;
					if (selectItem == 0) selectItem = null;
					else selectItem--;
					selectCount = 0;
					break;
				case 37: // left
					if (selectItem == null) {
						if (type > 0) type--;
						break;
					}
					_add(item, -1);
					break;
				case 39: // right
					if (selectItem == null) {
						if (type < 2) type++;
						break;
					}
					_add(item, 1);
					break;
				case 40: // down
					if (selectItem == null) {
						if (list.length > 0) selectItem = 0;
						break;
					}
					if (list.length == 0) break;
					selectItem = Math.min(selectItem + 1, list.length - 1);
					selectCount = 0;
					break;
				case 13:
				case 32: // Enter/Space
					if (selectItem == null) {
						if (type == 2)
							core.insertAction({ "type": "break" });
						else if (list.length > 0)
							selectItem = 0;
						break;
					}
					_confirm(item);
					break;
				case 27: // ESC
					if (selectItem == null) {
						core.insertAction({ "type": "break" });
						break;
					}
					selectItem = null;
					break;
			}
		}

		this._performItemShopClick = function (px, py) {
			var item = list[selectItem] || null;
			// 鼠标操作
			if (px >= 22 && px <= 82 && py >= 71 && py <= 102) {
				// 买
				if (type != 0) {
					type = 0;
					selectItem = null;
					selectCount = 0;
				}
				return;
			}
			if (px >= 122 && px <= 182 && py >= 71 && py <= 102) {
				// 卖
				if (type != 1) {
					type = 1;
					selectItem = null;
					selectCount = 0;
				}
				return;
			}
			if (px >= 222 && px <= 282 && py >= 71 && py <= 102) // 离开
				return core.insertAction({ "type": "break" });
			// < >
			if (px >= 318 && px <= 341 && py >= 348 && py <= 376)
				return _add(item, -1);
			if (px >= 388 && px <= 416 && py >= 348 && py <= 376)
				return _add(item, 1);
			// 确定
			if (px >= 341 && px <= 387 && py >= 380 && py <= 407)
				return _confirm(item);

			// 上一页/下一页
			if (px >= 45 && px <= 105 && py >= 388) {
				if (page > 1) {
					selectItem -= 6;
					selectCount = 0;
				}
				return;
			}
			if (px >= 208 && px <= 268 && py >= 388) {
				if (page < totalPage) {
					selectItem = Math.min(selectItem + 6, list.length - 1);
					selectCount = 0;
				}
				return;
			}

			// 实际区域
			if (px >= 9 && px <= 300 && py >= 120 && py < 360) {
				if (list.length == 0) return;
				var index = parseInt((py - 120) / 40);
				var newItem = 6 * (page - 1) + index;
				if (newItem >= list.length) newItem = list.length - 1;
				if (newItem != selectItem) {
					selectItem = newItem;
					selectCount = 0;
				}
				return;
			}
		}

		this._performItemShopAction = function () {
			if (flags.type == 0) return this._performItemShopKeyBoard(flags.keycode);
			else return this._performItemShopClick(flags.px, flags.py);
		}

		this.openItemShop = function (itemShopId) {
			shopId = itemShopId;
			type = 0;
			page = 0;
			selectItem = null;
			selectCount = 0;
			core.isShopVisited(itemShopId);
			shopInfo = flags.__shops__[shopId];
			if (shopInfo.choices == null) shopInfo.choices = core.clone(core.status.shops[shopId].choices);
			choices = shopInfo.choices;
			use = core.status.shops[shopId].use;
			if (use != 'exp') use = 'money';
			useText = use == 'money' ? '金币' : '经验';

			core.insertAction([{
				"type": "while",
				"condition": "true",
				"data": [
					{ "type": "function", "function": "function () { core.plugin._drawItemShop(); }" },
					{ "type": "wait" },
					{ "type": "function", "function": "function() { core.plugin._performItemShopAction(); }" }
				]
			},
			{
				"type": "function",
				"function": "function () { core.deleteCanvas('uievent'); core.ui.clearUIEventSelector(); }"
			}
			]);
		}

	},
    "enemyLevel": function () {
		// 此插件将提供怪物手册中的怪物境界显示
		// 使用此插件需要先给每个怪物定义境界，方法如下：
		// 点击怪物的【配置表格】，找到“【怪物】相关的表格配置”，然后在【名称】仿照增加境界定义：
		/*
		 "level": {
			  "_leaf": true,
			  "_type": "textarea",
			  "_string": true,
			  "_data": "境界"
		 },
		 */
		// 然后保存刷新，可以看到怪物的属性定义中出现了【境界】。再开启本插件即可。

		// 是否开启本插件，默认禁用；将此改成 true 将启用本插件。
		var __enable = false;
		if (!__enable) return;

		// 这里定义每个境界的显示颜色；可以写'red', '#RRGGBB' 或者[r,g,b,a]四元数组
		var levelToColors = {
			"萌新一阶": "red",
			"萌新二阶": "#FF0000",
			"萌新三阶": [255, 0, 0, 1],
		};

		// 复写 _drawBook_drawName
		var originDrawBook = core.ui._drawBook_drawName;
		core.ui._drawBook_drawName = function (index, enemy, top, left, width) {
			// 如果没有境界，则直接调用原始代码绘制
			if (!enemy.level) return originDrawBook.call(core.ui, index, enemy, top, left, width);
			// 存在境界，则额外进行绘制
			core.setTextAlign('ui', 'center');
			if (enemy.specialText.length == 0) {
				core.fillText('ui', enemy.name, left + width / 2,
					top + 27, '#DDDDDD', this._buildFont(17, true));
				core.fillText('ui', enemy.level, left + width / 2,
					top + 51, core.arrayToRGBA(levelToColors[enemy.level] || '#DDDDDD'), this._buildFont(14, true));
			} else {
				core.fillText('ui', enemy.name, left + width / 2,
					top + 20, '#DDDDDD', this._buildFont(17, true), width);
				switch (enemy.specialText.length) {
					case 1:
						core.fillText('ui', enemy.specialText[0], left + width / 2,
							top + 38, core.arrayToRGBA((enemy.specialColor || [])[0] || '#FF6A6A'),
							this._buildFont(14, true), width);
						break;
					case 2:
						// Step 1: 计算字体
						var text = enemy.specialText[0] + "  " + enemy.specialText[1];
						core.setFontForMaxWidth('ui', text, width, this._buildFont(14, true));
						// Step 2: 计算总宽度
						var totalWidth = core.calWidth('ui', text);
						var leftWidth = core.calWidth('ui', enemy.specialText[0]);
						var rightWidth = core.calWidth('ui', enemy.specialText[1]);
						// Step 3: 绘制
						core.fillText('ui', enemy.specialText[0], left + (width + leftWidth - totalWidth) / 2,
							top + 38, core.arrayToRGBA((enemy.specialColor || [])[0] || '#FF6A6A'));
						core.fillText('ui', enemy.specialText[1], left + (width + totalWidth - rightWidth) / 2,
							top + 38, core.arrayToRGBA((enemy.specialColor || [])[1] || '#FF6A6A'));
						break;
					default:
						core.fillText('ui', '多属性...', left + width / 2,
							top + 38, '#FF6A6A', this._buildFont(14, true), width);
				}
				core.fillText('ui', enemy.level, left + width / 2,
					top + 56, core.arrayToRGBA(levelToColors[enemy.level] || '#DDDDDD'), this._buildFont(14, true));
			}
		}

		// 也可以复写其他的属性颜色如怪物攻防等，具体参见下面的例子的注释部分
		core.ui._drawBook_drawRow1 = function (index, enemy, top, left, width, position) {
			// 绘制第一行
			core.setTextAlign('ui', 'left');
			var b13 = this._buildFont(13, true),
				f13 = this._buildFont(13, false);
			var col1 = left,
				col2 = left + width * 9 / 25,
				col3 = left + width * 17 / 25;
			core.fillText('ui', '生命', col1, position, '#DDDDDD', f13);
			core.fillText('ui', core.formatBigNumber(enemy.hp || 0), col1 + 30, position, /*'red' */ null, b13);
			core.fillText('ui', '攻击', col2, position, null, f13);
			core.fillText('ui', core.formatBigNumber(enemy.atk || 0), col2 + 30, position, /* '#FF0000' */ null, b13);
			core.fillText('ui', '防御', col3, position, null, f13);
			core.fillText('ui', core.formatBigNumber(enemy.def || 0), col3 + 30, position, /* [255, 0, 0, 1] */ null, b13);
		}
	},
    "multiHeros": function () {
		// 多角色插件
		// Step 1: 启用本插件
		// Step 2: 定义每个新的角色各项初始数据（参见下方注释）
		// Step 3: 在游戏中的任何地方都可以调用 `core.changeHero()` 进行切换；也可以 `core.changeHero(1)` 来切换到某个具体的角色上

		// 是否开启本插件，默认禁用；将此改成 true 将启用本插件。
		var __enable = false;
		if (!__enable) return;

		// 在这里定义全部的新角色属性
		// 请注意，在这里定义的内容不会多角色共用，在切换时会进行恢复。
		// 你也可以自行新增或删除，比如不共用金币则可以加上"money"的初始化，不共用道具则可以加上"items"的初始化，
		// 多角色共用hp的话则删除hp，等等。总之，不共用的属性都在这里进行定义就好。
		var hero1 = {
			"floorId": "MT0", // 该角色初始楼层ID；如果共用楼层可以注释此项
			"image": "brave.png", // 角色的行走图名称；此项必填不然会报错
			"name": "1号角色",
			"lv": 1,
			"hp": 10000, // 如果HP共用可注释此项
			"atk": 1000,
			"def": 1000,
			"mdef": 0,
			// "money": 0, // 如果要不共用金币则取消此项注释
			// "exp": 0, // 如果要不共用经验则取消此项注释
			"loc": { "x": 0, "y": 0, "direction": "up" }, // 该角色初始位置；如果共用位置可注释此项
			"items": {
				"tools": {}, // 如果共用消耗道具（含钥匙）则可注释此项
				// "constants": {}, // 如果不共用永久道具（如手册）可取消注释此项
				"equips": {}, // 如果共用在背包的装备可注释此项
			},
			"equipment": [], // 如果共用装备可注释此项；此项和上面的「共用在背包的装备」需要拥有相同状态，不然可能出现问题
		};
		// 也可以类似新增其他角色
		// 新增的角色，各项属性共用与不共用的选择必须和上面完全相同，否则可能出现问题。
		// var hero2 = { ...

		var heroCount = 2; // 包含默认角色在内总共多少个角色，该值需手动修改。

		this.initHeros = function () {
			core.setFlag("hero1", core.clone(hero1)); // 将属性值存到变量中
			// core.setFlag("hero2", core.clone(hero2)); // 更多的角色也存入变量中；每个定义的角色都需要新增一行

			// 检测是否存在装备
			if (hero1.equipment) {
				if (!hero1.items || !hero1.items.equips) {
					alert('多角色插件的equipment和道具中的equips必须拥有相同状态！');
				}
				// 存99号套装为全空
				var saveEquips = core.getFlag("saveEquips", []);
				saveEquips[99] = [];
				core.setFlag("saveEquips", saveEquips);
			} else {
				if (hero1.items && hero1.items.equips) {
					alert('多角色插件的equipment和道具中的equips必须拥有相同状态！');
				}
			}
		}

		// 在游戏开始注入initHeros
		var _startGame_setHard = core.events._startGame_setHard;
		core.events._startGame_setHard = function () {
			_startGame_setHard.call(core.events);
			core.initHeros();
		}

		// 切换角色
		// 可以使用 core.changeHero() 来切换到下一个角色
		// 也可以 core.changeHero(1) 来切换到某个角色（默认角色为0）
		this.changeHero = function (toHeroId) {
			var currHeroId = core.getFlag("heroId", 0); // 获得当前角色ID
			if (toHeroId == null) {
				toHeroId = (currHeroId + 1) % heroCount;
			}
			if (currHeroId == toHeroId) return;

			var saveList = Object.keys(hero1);

			// 保存当前内容
			var toSave = {};
			// 暂时干掉 drawTip 和 音效，避免切装时的提示
			var _drawTip = core.ui.drawTip;
			core.ui.drawTip = function () { };
			var _playSound = core.control.playSound;
			core.control.playSound = function () { }
			// 记录当前录像，因为可能存在换装问题
			core.clearRouteFolding();
			var routeLength = core.status.route.length;
			// 优先判定装备
			if (hero1.equipment) {
				core.items.quickSaveEquip(100 + currHeroId);
				core.items.quickLoadEquip(99);
			}

			saveList.forEach(function (name) {
				if (name == 'floorId') toSave[name] = core.status.floorId; // 楼层单独设置
				else if (name == 'items') {
					toSave.items = core.clone(core.status.hero.items);
					Object.keys(toSave.items).forEach(function (one) {
						if (!hero1.items[one]) delete toSave.items[one];
					});
				} else toSave[name] = core.clone(core.status.hero[name]); // 使用core.clone()来创建新对象
			});

			core.setFlag("hero" + currHeroId, toSave); // 将当前角色信息进行保存
			var data = core.getFlag("hero" + toHeroId); // 获得要切换的角色保存内容

			// 设置角色的属性值
			saveList.forEach(function (name) {
				if (name == "floorId");
				else if (name == "items") {
					Object.keys(core.status.hero.items).forEach(function (one) {
						if (data.items[one]) core.status.hero.items[one] = core.clone(data.items[one]);
					});
				} else {
					core.status.hero[name] = core.clone(data[name]);
				}
			});
			// 最后装上装备
			if (hero1.equipment) {
				core.items.quickLoadEquip(100 + toHeroId);
			}

			core.ui.drawTip = _drawTip;
			core.control.playSound = _playSound;
			core.status.route = core.status.route.slice(0, routeLength);
			core.control._bindRoutePush();

			// 插入事件：改变角色行走图并进行楼层切换
			var toFloorId = data.floorId || core.status.floorId;
			var toLoc = data.loc || core.status.hero.loc;
			core.insertAction([
				{ "type": "setHeroIcon", "name": data.image || "hero.png" }, // 改变行走图
				// 同层则用changePos，不同层则用changeFloor；这是为了避免共用楼层造成触发eachArrive
				toFloorId != core.status.floorId ? {
					"type": "changeFloor",
					"floorId": toFloorId,
					"loc": [toLoc.x, toLoc.y],
					"direction": toLoc.direction,
					"time": 0 // 可以在这里设置切换时间
				} : { "type": "changePos", "loc": [toLoc.x, toLoc.y], "direction": toLoc.direction }
				// 你还可以在这里执行其他事件，比如增加或取消跟随效果
			]);
			core.setFlag("heroId", toHeroId); // 保存切换到的角色ID
		}
	},
    "heroFourFrames": function () {
		// 样板的勇士/跟随者移动时只使用2、4两帧，观感较差。本插件可以将四帧全用上。

		// 是否启用本插件
		var __enable = true;
		if (!__enable) return;

		["up", "down", "left", "right"].forEach(function (one) {
			// 指定中间帧动画
			core.material.icons.hero[one].midFoot = 2;
		});

		var heroMoving = function (timestamp) {
			if (core.status.heroMoving <= 0) return;
			if (timestamp - core.animateFrame.moveTime > core.values.moveSpeed) {
				core.animateFrame.leftLeg++;
				core.animateFrame.moveTime = timestamp;
			}
			core.drawHero(['stop', 'leftFoot', 'midFoot', 'rightFoot'][core.animateFrame.leftLeg % 4], 4 * core.status.heroMoving);
		}
		core.registerAnimationFrame('heroMoving', true, heroMoving);

		core.events._eventMoveHero_moving = function (step, moveSteps) {
			var curr = moveSteps[0];
			var direction = curr[0], x = core.getHeroLoc('x'), y = core.getHeroLoc('y');
			// ------ 前进/后退
			var o = direction == 'backward' ? -1 : 1;
			if (direction == 'forward' || direction == 'backward') direction = core.getHeroLoc('direction');
			var faceDirection = direction;
			if (direction == 'leftup' || direction == 'leftdown') faceDirection = 'left';
			if (direction == 'rightup' || direction == 'rightdown') faceDirection = 'right';
			core.setHeroLoc('direction', direction);
			if (curr[1] <= 0) {
				core.setHeroLoc('direction', faceDirection);
				moveSteps.shift();
				return true;
			}
			if (step <= 4) core.drawHero('stop', 4 * o * step);
			else if (step <= 8) core.drawHero('leftFoot', 4 * o * step);
			else if (step <= 12) core.drawHero('midFoot', 4 * o * (step - 8));
			else if (step <= 16) core.drawHero('rightFoot', 4 * o * (step - 8)); // if (step == 8) {
			if (step == 8 || step == 16) {
				core.setHeroLoc('x', x + o * core.utils.scan2[direction].x, true);
				core.setHeroLoc('y', y + o * core.utils.scan2[direction].y, true);
				core.updateFollowers();
				curr[1]--;
				if (curr[1] <= 0) moveSteps.shift();
				core.setHeroLoc('direction', faceDirection);
				return step == 16;
			}
			return false;
		}
	},
    "routeFixing": function () {
		// 是否开启本插件，true 表示启用，false 表示禁用。
		var __enable = true;
		if (!__enable) return;
		/*
		 使用说明：启用本插件后，录像回放时您可以用数字键1或6分别切换到原速或24倍速，
		 暂停播放时按数字键7（电脑按N）可以单步播放。（手机端可以点击难度单词切换出数字键）
		 数字键2-5可以进行录像自助精修，具体描述见下（实际弹窗请求您输入时不要带有任何空格）：
		 
		 up down left right 勇士向某个方向「行走一步或撞击」
		 item:ID 使用某件道具，如 item:bomb 表示使用炸弹
		 unEquip:n 卸掉身上第(n+1)件装备（n从0开始），如 unEquip:1 默认表示卸掉盾牌
		 equip:ID 穿上某件装备，如 equip:sword1 表示装上铁剑
		 saveEquip:n 将身上的当前套装保存到第n套快捷套装（n从0开始）
		 loadEquip:n 快捷换上之前保存好的第n套套装
		 fly:ID 使用楼传飞到某一层，如 fly:MT10 表示飞到主塔10层
		 choices:none 确认框/选择项「超时」（作者未设置超时时间则此项视为缺失）
		 choices:n 确认框/选择项选择第(n+1)项（选择项n从0开始，确认框n为0表示「确定」，1表示「取消」）
		 选择项n为负数时表示选择倒数第 -n 项，如 -1 表示最后一项（V2.8.2起标准全局商店的「离开」项）
		 此项缺失的话，确认框将选择作者指定的默认项（初始光标位置），选择项将弹窗请求补选（后台录像验证中选最后一项，可以复写函数来修改）
		 shop:ID 打开某个全局商店，如 shop:itemShop 表示打开道具商店。因此连载塔千万不要中途修改商店ID！
		 turn 单击勇士（Z键）转身，core.turnHero() 会产生此项，因此通过事件等方式强制让勇士转向应该用 core.setHeroLoc()
		 turn:dir 勇士转向某个方向，dir 可以为 up down left right（此项一般是读取自动存档产生的，属于样板的不良特性，请勿滥用）
		 getNext 轻按获得身边道具，优先获得面前的（面前没有则按上下左右顺序依次获得），身边如果没有道具则此项会被跳过
		 input:none “等待用户操作事件”中超时（作者未设置超时时间则此项会导致报错）
		 input:xxx 可能表示“等待用户操作事件”的一个操作（如按键操作将直接记录 input:keycode ），
		 也可能表示一个“接受用户输入数字”的输入，后者的情况下 xxx 为输入的整数。此项缺失的话前者将直接报错，后者将用0代替（后者现在支持负数了）
		 input2:xxx 可能表示“读取全局存储（core.getGlobal）”读取到的值，也可能表示一个“接受用户输入文本”的输入，
		 两种情况下 xxx 都为 base64 编码。此项缺失的话前者将重新现场读取，后者将用空字符串代替
		 no 走到可穿透的楼梯上不触发楼层切换事件，通过本插件可以让勇士停在旁边没有障碍物的楼梯上哦～
		 move:x:y 尝试瞬移到 [x,y] 点（不改变朝向），该点甚至可以和勇士相邻或者位于视野外
		 key:n 松开键值为n的键，如 key:49 表示松开大键盘数字键1，默认会触发使用破墙镐
		 click:n:px:py 点击自绘状态栏，n为0表示横屏1表示竖屏，[px,py] 为点击的像素坐标
		 random:n 生成了随机数n，即 core.rand2(num) 的返回结果，n必须在 [0,num-1] 范围，num必须为正整数。此项缺失将导致现场重新随机生成数值，可能导致回放结果不一致！
		 作者自定义的新项（一般为js对象，可以先JSON.stringify()再core.encodeBase64()得到纯英文数字的内容）需要用(半角圆括弧)括起来。
		 
		 当您使用数字键5将一些项追加到即将播放内容的开头时，请注意要逆序逐项追加，或者每追加一项就按下数字键7或字母键N单步播放一步。
		 但是【input input2 random choices】是被动读取的，单步播放如果触发了相应的事件就会连续读取，这时候只能提前逐项追加好。
		 电脑端熟练以后推荐直接在控制台操作 core.status.route 和 core.status.replay.toReplay（后者录像回放时才有），配合 core.push() 和 core.unshift() 更加灵活自由哦！
		 */
		core.actions.registerAction('onkeyUp', '_sys_onkeyUp_replay', function (e) {
			if (this._checkReplaying()) {
				if (e.keyCode == 27) // ESCAPE
					core.stopReplay();
				else if (e.keyCode == 90) // Z
					core.speedDownReplay();
				else if (e.keyCode == 67) // C
					core.speedUpReplay();
				else if (e.keyCode == 32) // SPACE
					core.triggerReplay();
				else if (e.keyCode == 65) // A
					core.rewindReplay();
				else if (e.keyCode == 83) // S
					core.control._replay_SL();
				else if (e.keyCode == 88) // X
					core.control._replay_book();
				else if (e.keyCode == 33 || e.keyCode == 34) // PgUp/PgDn
					core.control._replay_viewMap();
				else if (e.keyCode == 78) // N
					core.stepReplay();
				else if (e.keyCode == 84) // T
					core.control._replay_toolbox();
				else if (e.keyCode == 81) // Q
					core.control._replay_equipbox();
				else if (e.keyCode == 66) // B
					core.ui._drawStatistics();
				else if (e.keyCode == 49 || e.keyCode == 54) // 1/6，原速/24倍速播放
					core.setReplaySpeed(e.keyCode == 49 ? 1 : 24);
				else if (e.keyCode > 49 && e.keyCode < 54) { // 2-5，录像精修
					switch (e.keyCode - 48) {
						case 2: // pop
							alert("您已移除已录制内容的最后一项：" + core.status.route.pop());
							break;
						case 3: // push
							core.utils.myprompt("请输入您要追加到已录制内容末尾的项：", "", function (value) {
								if (value != null) core.status.route.push(value);
							});
							break;
						case 4: // shift
							alert("您已移除即将播放内容的第一项：" + core.status.replay.toReplay.shift());
							break;
						case 5: // unshift
							core.utils.myprompt("请输入您要追加到即将播放内容开头的项：", "", function (value) {
								if (value != null) core.status.replay.toReplay.unshift(value);
							});
					}
				}
				return true;
			}
		}, 100);
	},
    "numpad": function () {
		// 样板自带的整数输入事件为白屏弹窗且可以误输入任意非法内容但不支持负整数，观感较差。本插件可以将其美化成仿RM样式，使其支持负整数同时带有音效
		// 另一方面，4399等第三方平台不允许使用包括 core.myprompt() 和 core.myconfirm() 在内的弹窗，因此也需要此插件来替代，不然类似生命魔杖的道具就不好实现了
		// 关于负整数输入，V2.8.2原生支持其录像的压缩和解压，只是默认的 core.events._action_input() 函数将负数取了绝对值，可以只复写下面的 core.isReplaying() 部分来取消

		// 是否启用本插件，false表示禁用，true表示启用
		var __enable = true;
		if (!__enable) return;

		core.events._action_input = function (data, x, y, prefix) { // 复写整数输入事件
			if (core.isReplaying()) { // 录像回放时，处理方式不变，但增加负整数支持
				core.events.__action_getInput(core.replaceText(data.text, prefix), false, function (value) {
					value = parseInt(value) || 0; // 去掉了取绝对值的步骤
					core.status.route.push("input:" + value);
					core.setFlag("input", value);
					core.doAction();
				});
			} else {
				// 正常游戏中，采用暂停录制的方式然后用事件流循环“绘制-等待-变量操作”三板斧实现（按照13*13适配的）。
				// 您可以自行修改循环内的内容来适配15*15或其他需求，或干脆作为公共事件编辑。
				core.insertAction([
					// 记录当前录像长度，下面的循环结束后裁剪。达到“暂停录制”的效果
					{ "type": "function", "function": "function(){flags['@temp@length']=core.status.route.length}" },
					{ "type": "setValue", "name": "flag:input", "value": "0" },
					{
						"type": "while",
						"condition": "true",
						"data": [
							{ "type": "drawBackground", "background": "winskin.png", "x": 16, "y": 16, "width": 384, "height": 384 },
							{ "type": "drawIcon", "id": "X10181", "x": 32, "y": 288 },
							{ "type": "drawIcon", "id": "X10185", "x": 64, "y": 288 },
							{ "type": "drawIcon", "id": "X10186", "x": 96, "y": 288 },
							{ "type": "drawIcon", "id": "X10187", "x": 128, "y": 288 },
							{ "type": "drawIcon", "id": "X10188", "x": 160, "y": 288 },
							{ "type": "drawIcon", "id": "X10189", "x": 192, "y": 288 },
							{ "type": "drawIcon", "id": "X10193", "x": 224, "y": 288 },
							{ "type": "drawIcon", "id": "X10194", "x": 256, "y": 288 },
							{ "type": "drawIcon", "id": "X10195", "x": 288, "y": 288 },
							{ "type": "drawIcon", "id": "X10196", "x": 320, "y": 288 },
							{ "type": "drawIcon", "id": "X10197", "x": 352, "y": 288 },
							{ "type": "drawIcon", "id": "X10286", "x": 32, "y": 352 },
							{ "type": "drawIcon", "id": "X10169", "x": 96, "y": 352 },
							{ "type": "drawIcon", "id": "X10232", "x": 128, "y": 352 },
							{ "type": "drawIcon", "id": "X10185", "x": 320, "y": 352 },
							{ "type": "drawIcon", "id": "X10242", "x": 352, "y": 352 },
							{ "type": "fillBoldText", "x": 48, "y": 256, "style": [255, 255, 255, 1], "font": "bold 32px Consolas", "text": "${flag:input}" },
							{ "type": "fillBoldText", "x": 32, "y": 48, "style": [255, 255, 255, 1], "font": "16px Consolas", "text": core.replaceText(data.text, prefix) },
							{
								"type": "wait",
								"forceChild": true,
								"data": [{
									"case": "keyboard",
									"keycode": "48,49,50,51,52,53,54,55,56,57",
									"action": [
										// 按下数字键，追加到已输入内容的末尾，但禁止越界。变量：keycode-48就是末位数字
										{ "type": "playSound", "name": "光标移动" },
										{
											"type": "if",
											"condition": "(flag:input<0)",
											"true": [
												{ "type": "setValue", "name": "flag:input", "value": "10*flag:input-(flag:keycode-48)" },
											],
											"false": [
												{ "type": "setValue", "name": "flag:input", "value": "10*flag:input+(flag:keycode-48)" },
											]
										},
										{ "type": "setValue", "name": "flag:input", "value": "core.clamp(flag:input,-9e15,9e15)" },
									]
								},
								{
									"case": "keyboard",
									"keycode": "189",
									"action": [
										// 按下减号键，变更已输入内容的符号
										{ "type": "playSound", "name": "跳跃" },
										{ "type": "setValue", "name": "flag:input", "value": "-flag:input" },
									]
								},
								{
									"case": "keyboard",
									"keycode": "8",
									"action": [
										// 按下退格键，从已输入内容的末尾删除一位
										{ "type": "playSound", "name": "取消" },
										{ "type": "setValue", "name": "flag:input", "operator": "//=", "value": "10" },
									]
								},
								{
									"case": "keyboard",
									"keycode": "27",
									"action": [
										// 按下ESC键，清空已输入内容
										{ "type": "playSound", "name": "读档" },
										{ "type": "setValue", "name": "flag:input", "value": "0" },
									]
								},
								{
									"case": "keyboard",
									"keycode": "13",
									"action": [
										// 按下回车键，确定
										{ "type": "break", "n": 1 },
									]
								},
								{
									"case": "mouse",
									"px": [32, 63],
									"py": [288, 320],
									"action": [
										// 点击减号，变号。右边界写63防止和下面重叠
										{ "type": "playSound", "name": "跳跃" },
										{ "type": "setValue", "name": "flag:input", "value": "-flag:input" },
									]
								},
								{
									"case": "mouse",
									"px": [64, 384],
									"py": [288, 320],
									"action": [
										// 点击数字，追加到已输入内容的末尾，但禁止越界。变量：x-2就是末位数字
										{ "type": "playSound", "name": "光标移动" },
										{
											"type": "if",
											"condition": "(flag:input<0)",
											"true": [
												{ "type": "setValue", "name": "flag:input", "value": "10*flag:input-(flag:x-2)" },
											],
											"false": [
												{ "type": "setValue", "name": "flag:input", "value": "10*flag:input+(flag:x-2)" },
											]
										},
										{ "type": "setValue", "name": "flag:input", "value": "core.clamp(flag:input,-9e15,9e15)" },
									]
								},
								{
									"case": "mouse",
									"px": [32, 64],
									"py": [352, 384],
									"action": [
										// 点击左箭头，退格
										{ "type": "playSound", "name": "取消" },
										{ "type": "setValue", "name": "flag:input", "operator": "//=", "value": "10" },
									]
								},
								{
									"case": "mouse",
									"px": [96, 160],
									"py": [352, 384],
									"action": [
										// 点击CE，清空
										{ "type": "playSound", "name": "读档" },
										{ "type": "setValue", "name": "flag:input", "value": "0" },
									]
								},
								{
									"case": "mouse",
									"px": [320, 384],
									"py": [352, 384],
									"action": [
										// 点击OK，确定
										{ "type": "break", "n": 1 },
									]
								}
								]
							}
						]
					},
					{ "type": "clearMap" },
					// 裁剪录像，只保留'input:n'，然后继续录制
					{ "type": "function", "function": "function(){core.status.route.splice(flags['@temp@length']);core.status.route.push('input:'+core.getFlag('input',0))}" }
				], x, y);
				core.events.doAction();
			}
		}
	},
    "sprites": function () {
		// 基于canvas的sprite化，摘编整理自万宁魔塔
		// 
		// ---------------------------------------- 第一部分 js代码 （必装） --------------------------------------- //

		/* ---------------- 用法说明 ---------------- *
		 * 1. 创建sprite: var sprite = new Sprite(x, y, w, h, z, reference, name);
		 *   其中x y w h为画布的横纵坐标及长宽，reference为参考系，只能填game（相对于游戏画面）和window（相对于窗口）
		 *   且当为相对游戏画面时，长宽与坐标将会乘以放缩比例（相当于用createCanvas创建）
		 *   z为纵深，表示不同元素之间的覆盖关系，大的覆盖小的
		 *   name为自定义名称，可以不填
		 * 2. 删除: sprite.destroy();
		 * 3. 设置css特效: sprite.setCss(css);
		 *   其中css直接填 box-shadow: 0px 0px 10px black;的形式即可，与style标签与css文件内写法相同
		 *   对于已设置的特效，如果之后不需要再次设置，可以不填
		 * 4. 添加事件监听器: sprite.addEventListener(); 用法与html元素的addEventListener完全一致
		 * 5. 移除事件监听器: sprite.removeEventListener(); 用法与html元素的removeEventListener完全一致
		 * 6. 属性列表
		 *   (1) sprite.x | sprite.y | sprite.width | sprite.height | sprite.zIndex | sprite.reference 顾名思义
		 *   (2) sprite.canvas 该sprite的画布
		 *   (3) sprite.context 该画布的CanvasRenderingContext2d对象，即样板中常见的ctx
		 *   (4) sprite.count 不要改这个玩意
		 * 7. 使用样板api进行绘制
		 *   示例：
		 *   var ctx = sprite.context;
		 *   core.fillText(ctx, 'xxx', 100, 100);
		 *   core.fillRect(ctx, 0, 0, 50, 50);
		 *   当然也可以使用原生js
		 *   ctx.moveTo(0, 0);
		 *   ctx.bezierCurveTo(50, 50, 100, 0, 100, 50);
		 *   ctx.stroke();
		 * ---------------- 用法说明 ---------------- */

		var count = 0;

		/** 创建一个sprite画布
		 * @param {number} x
		 * @param {number} y
		 * @param {number} w
		 * @param {number} h
		 * @param {number} z
		 * @param {'game' | 'window'} reference 参考系，游戏画面或者窗口
		 * @param {string} name 可选，sprite的名称，方便通过core.dymCanvas获取
		 */
		function Sprite (x, y, w, h, z, reference, name) {
			this.x = x;
			this.y = y;
			this.width = w;
			this.height = h;
			this.zIndex = z;
			this.reference = reference;
			this.canvas = null;
			this.context = null;
			this.count = 0;
			this.name = name || '_sprite_' + count;
			this.style = null;
			/** 初始化 */
			this.init = function () {
				if (reference === 'window') {
					var canvas = document.createElement('canvas');
					this.canvas = canvas;
					this.context = canvas.getContext('2d');
					canvas.width = w;
					canvas.height = h;
					canvas.style.width = w + 'px';
					canvas.style.height = h + 'px';
					canvas.style.position = 'absolute';
					canvas.style.top = y + 'px';
					canvas.style.left = x + 'px';
					canvas.style.zIndex = z.toString();
					document.body.appendChild(canvas);
					this.style = canvas.style;
				} else {
					this.context = core.createCanvas(this.name || '_sprite_' + count, x, y, w, h, z);
					this.canvas = this.context.canvas;
					this.canvas.style.pointerEvents = 'auto';
					this.style = this.canvas.style;
				}
				this.count = count;
				count++;
			}
			this.init();

			/** 设置css特效
			 * @param {string} css
			 */
			this.setCss = function (css) {
				css = css.replace('\n', ';').replace(';;', ';');
				var effects = css.split(';');
				var self = this;
				effects.forEach(function (v) {
					var content = v.split(':');
					var name = content[0];
					var value = content[1];
					name = name.trim().split('-').reduce(function (pre, curr, i, a) {
						if (i === 0 && curr !== '') return curr;
						if (a[0] === '' && i === 1) return curr;
						return pre + curr.toUpperCase()[0] + curr.slice(1);
					}, '');
					var canvas = self.canvas;
					if (name in canvas.style) canvas.style[name] = value;
				});
				return this;
			}

			/** 
			 * 移动sprite
			 * @param {boolean} isDelta 是否是相对位置，如果是，那么sprite会相对于原先的位置进行移动
			 */
			this.move = function (x, y, isDelta) {
				if (x !== undefined && x !== null) this.x = x;
				if (y !== undefined && y !== null) this.y = y;
				if (this.reference === 'window') {
					var ele = this.canvas;
					ele.style.left = x + (isDelta ? parseFloat(ele.style.left) : 0) + 'px';
					ele.style.top = y + (isDelta ? parseFloat(ele.style.top) : 0) + 'px';
				} else core.relocateCanvas(this.context, x, y, isDelta);
				return this;
			}

			/** 
			 * 重新设置sprite的大小
			 * @param {boolean} styleOnly 是否只修改css效果，如果是，那么将会不高清，如果不是，那么会清空画布
			 */
			this.resize = function (w, h, styleOnly) {
				if (w !== undefined && w !== null) this.w = w;
				if (h !== undefined && h !== null) this.h = h;
				if (reference === 'window') {
					var ele = this.canvas;
					ele.style.width = w + 'px';
					ele.style.height = h + 'px';
					if (!styleOnly) {
						ele.width = w;
						ele.height = h;
					}
				} else core.resizeCanvas(this.context, w, h, styleOnly);
				return this;
			}

			/**
			 * 旋转画布
			 */
			this.rotate = function (angle, cx, cy) {
				if (this.reference === 'window') {
					var left = this.x;
					var top = this.y;
					this.canvas.style.transformOrigin = (cx - left) + 'px ' + (cy - top) + 'px';
					if (angle === 0) {
						canvas.style.transform = '';
					} else {
						canvas.style.transform = 'rotate(' + angle + 'deg)';
					}
				} else {
					core.rotateCanvas(this.context, angle, cx, cy);
				}
				return this;
			}

			/**
			 * 清除sprite
			 */
			this.clear = function (x, y, w, h) {
				if (this.reference === 'window') {
					this.context.clearRect(x, y, w, h);
				} else {
					core.clearMap(this.context, x, y, w, h);
				}
				return this;
			}

			/** 删除 */
			this.destroy = function () {
				if (this.reference === 'window') {
					if (this.canvas) document.body.removeChild(this.canvas);
				} else {
					core.deleteCanvas(this.name || '_sprite_' + this.count);
				}
			}

			/** 添加事件监听器 */
			this.addEventListener = function () {
				this.canvas.addEventListener.apply(this.canvas, arguments);
			}

			/** 移除事件监听器 */
			this.removeEventListener = function () {
				this.canvas.removeEventListener.apply(this.canvas, arguments);
			}
		}

		window.Sprite = Sprite;
	},
    "hotReload": function () {
		/* ---------- 功能说明 ---------- *

		1. 当 libs/ main.js index.html 中的任意一个文件被更改后，会自动刷新塔的页面
		2. 修改楼层文件后自动在塔的页面上显示出来，不需要刷新
		3. 修改脚本编辑或插件编写后也能自动更新更改的插件或脚本，但不保证不会出问题（一般都不会有问题的
		4. 修改图块属性、怪物属性等后会自动更新
		5. 当全塔属性被修改时，会自动刷新塔的页面
		6. 样板的 styles.css 被修改后也可以直接显示，不需要刷新
		7. 其余内容修改后不会自动更新也不会刷新

		/* ---------- 使用方式 ---------- *

		1. 前往 https://nodejs.org/en/ 下载node.js的LTS版本（点左边那个绿色按钮）并安装
		2. 将该插件复制到插件编写中
		3. 在造塔群的群文件-魔塔样板·改中找到server.js，下载并放到塔的根目录（与启动服务同一级）
		4. 在该目录下按下shift+鼠标右键（win11只按右键即可），选择在终端打开或在powershell打开
		5. 运行node server.js即可

		*/

		if (main.mode !== 'play' || main.replayChecking) return;

		/**
		 * 发送请求
		 * @param {string} url
		 * @param {string} type
		 * @param {string} data
		 * @returns {Promise<string>}
		 */
		async function post(url, type, data) {
			const xhr = new XMLHttpRequest();
			xhr.open(type, url);
			xhr.send(data);
			const res = await new Promise(res => {
				xhr.onload = e => {
					if (xhr.status !== 200) {
						console.error(`hot reload: http ${xhr.status}`);
						res('@error');
					} else res('success');
				};
				xhr.onerror = e => {
					res('@error');
					console.error(`hot reload: error on connection`);
				};
			});
			if (res === 'success') return xhr.response;
			else return '@error';
		}

		/**
		 * 热重载css
		 * @param {string} data
		 */
		function reloadCss(data) {
			const all = Array.from(document.getElementsByTagName('link'));
			all.forEach(v => {
				if (v.rel !== 'stylesheet') return;
				if (v.href === `http://127.0.0.1:3000/${data}`) {
					v.remove();
					const link = document.createElement('link');
					link.rel = 'stylesheet';
					link.type = 'text/css';
					link.href = data;
					document.head.appendChild(link);
					console.log(`css hot reload: ${data}`);
				}
			});
		}

		/**
		 * 热重载楼层
		 * @param {string} data
		 */
		async function reloadFloor(data) {
			// 首先重新加载main.floors对应的楼层
			await import(`/project/floors/${data}.js?v=${Date.now()}`);
			// 然后写入core.floors并解析
			core.floors[data] = main.floors[data];
			const floor = core.loadFloor(data);
			if (core.isPlaying()) {
				core.status.maps[data] = floor;
				delete core.status.mapBlockObjs[data];
				core.extractBlocks(data);
				if (data === core.status.floorId) {
					core.drawMap(data);
					core.setWeather(
						core.animateFrame.weather.type,
						core.animateFrame.weather.level
					);
				}
				core.updateStatusBar(true, true);
			}
			console.log(`floor hot reload: ${data}`);
		}

		/**
		 * 热重载脚本编辑及插件编写
		 * @param {string} data
		 */
		async function reloadScript(data) {
			if (data === 'plugins') {
				// 插件编写比较好办
				const before = plugins_bb40132b_638b_4a9f_b028_d3fe47acc8d1;
				// 这里不能用动态导入，因为动态导入会变成模块，变量就不是全局的了
				const script = document.createElement('script');
				script.src = `/project/plugins.js?v=${Date.now()}`;
				document.body.appendChild(script);
				await new Promise(res => {
					script.onload = () => res('success');
				});
				const after = plugins_bb40132b_638b_4a9f_b028_d3fe47acc8d1;
				// 找到差异的函数
				for (const id in before) {
					const fn = before[id];
					if (typeof fn !== 'function') continue;
					if (fn.toString() !== after[id]?.toString()) {
						try {
							core.plugin[id] = after[id];
							core.plugin[id].call(core.plugin);
							core.updateStatusBar(true, true);
							console.log(`plugin hot reload: ${id}`);
						} catch (e) {
							console.error(e);
						}
					}
				}
			} else if (data === 'functions') {
				// 脚本编辑略微麻烦点
				const before = functions_d6ad677b_427a_4623_b50f_a445a3b0ef8a;
				// 这里不能用动态导入，因为动态导入会变成模块，变量就不是全局的了
				const script = document.createElement('script');
				script.src = `/project/functions.js?v=${Date.now()}`;
				document.body.appendChild(script);
				await new Promise(res => {
					script.onload = () => res('success');
				});
				const after = functions_d6ad677b_427a_4623_b50f_a445a3b0ef8a;
				// 找到差异的函数
				for (const mod in before) {
					const fns = before[mod];
					for (const id in fns) {
						const fn = fns[id];
						if (typeof fn !== 'function' || id === 'hasSpecial')
							continue;
						const now = after[mod][id];
						if (fn.toString() !== now.toString()) {
							try {
								if (mod === 'events') {
									core.events.eventdata[id] = now;
								} else if (mod === 'enemys') {
									core.enemys.enemydata[id] = now;
								} else if (mod === 'actions') {
									core.actions.actionsdata[id] = now;
								} else if (mod === 'control') {
									core.control.controldata[id] = now;
								} else if (mod === 'ui') {
									core.ui.uidata[id] = now;
								}
								core.updateStatusBar(true, true);
								console.log(
									`function hot reload: ${mod}.${id}`
								);
							} catch (e) {
								console.error(e);
							}
						}
					}
				}
			}
		}

		/**
		 * 属性热重载，包括全塔属性等
		 * @param {string} data
		 */
		async function reloadData(data) {
			const script = document.createElement('script');
			script.src = `/project/${data}.js?v=${Date.now()}`;
			document.body.appendChild(script);
			await new Promise(res => {
				script.onload = () => res('success');
			});

			let after;
			if (data === 'data')
				after = data_a1e2fb4a_e986_4524_b0da_9b7ba7c0874d;
			if (data === 'enemys')
				after = enemys_fcae963b_31c9_42b4_b48c_bb48d09f3f80;
			if (data === 'icons')
				after = icons_4665ee12_3a1f_44a4_bea3_0fccba634dc1;
			if (data === 'items')
				after = items_296f5d02_12fd_4166_a7c1_b5e830c9ee3a;
			if (data === 'maps')
				after = maps_90f36752_8815_4be8_b32b_d7fad1d0542e;
			if (data === 'events')
				after = events_c12a15a8_c380_4b28_8144_256cba95f760;

			if (data === 'enemys') {
				core.enemys.enemys = after;
				for (var enemyId in after) {
					core.enemys.enemys[enemyId].id = enemyId;
				}
				core.material.enemys = core.getEnemys();
			} else if (data === 'icons') {
				core.icons.icons = after;
				core.material.icons = core.getIcons();
			} else if (data === 'items') {
				core.items.items = after;
				for (var itemId in after) {
					core.items.items[itemId].id = itemId;
				}
				core.material.items = core.getItems();
			} else if (data === 'maps') {
				core.maps.blocksInfo = after;
				core.status.mapBlockObjs = {};
				core.status.number2block = {};
				Object.values(core.status.maps).forEach(v => delete v.blocks);
				core.extractBlocks();
				core.setWeather(
					core.animateFrame.weather.type,
					core.animateFrame.weather.level
				);
				core.drawMap();
			} else if (data === 'events') {
				core.events.commonEvent = after.commonEvent;
			} else if (data === 'data') {
				location.reload();
			}
			core.updateStatusBar(true, true);
			console.log(`data hot reload: ${data}`);
		}

		// 初始化
		(async function () {
			const data = await post('/reload', 'POST', 'test');
			if (data === '@error') {
				console.log(`未检测到node服务，热重载插件将无法使用`);
			} else {
				console.log(`热重载插件加载成功`);
				// reload
				setInterval(async () => {
					const res = await post('/reload', 'POST');
					if (res === '@error') return;
					if (res === 'true') location.reload();
					else return;
				}, 1000);

				// hot reload
				setInterval(async () => {
					const res = await post('/hotReload', 'POST');
					const data = res.split('@@');
					data.forEach(v => {
						if (v === '') return;
						const [type, file] = v.split(':');
						if (type === 'css') reloadCss(file);
						if (type === 'data') reloadData(file);
						if (type === 'floor') reloadFloor(file);
						if (type === 'script') reloadScript(file);
					});
				}, 1000);
			}
		})();
	},
    "editorDamageViewer": function () {
	// 在此增加新插件
	/////// 用户设置 ///////
	// 将__enable置为false将关闭插件
	var __enable = true;
	// 魔防攻速之类的属性可以在这里加 ['atk', 'def', 'mdef', "strength"]
	// 也可以在编辑器界面中通过“添加属性”按钮增减；界面上的增减结果会保存到 localStorage
	var heroStatus = ['atk', 'def', 'mdef', 'hp' , "strength"];
	// saveHero为true 将会把每次造塔测试时的角色数据存下来 否则会读取初始属性
	// 用不着可以关了 节约缓存空间 (虽然根本没多少 还没一个存档大
	// 也可以手动清理 控制台输入core.removeLocalStorage('editorHero')即可
	var saveHero = true;
	// 读取编辑器界面保存过的属性列表，没有保存过则使用上面的默认列表
	// 如需恢复上面的默认列表，可在控制台执行 core.removeLocalStorage('editorHeroStatus')
	let savedHeroStatus = core.getLocalStorage('editorHeroStatus', null);
	if (Array.isArray(savedHeroStatus)) {
		heroStatus.length = 0;
		savedHeroStatus.forEach(function (status) {
			if (typeof status == 'string' && status && heroStatus.indexOf(status) < 0) heroStatus.push(status);
		});
	}

	// 下为具体实现 懒得写注释了 大概就是写HTML然后注册交互
	if (!__enable || main.mode != 'editor') return;
	core.plugin.initEditorDamage = false;
	if (heroStatus.length >= 4 && !editor.isMobile) editor.dom.mid2.style.top = 650 + 30 * (heroStatus.length - 3) + 'px';
	editor.statusRatio = core.getLocalStorage('statusRatio', 1);
	editor.saveHero = saveHero;
	editor._heroStatus = heroStatus;
	editor.dom.mapEdit.appendChild(core.canvas.damage.canvas)
	var HTML = "";

	//if (heroStatus.length >= 4 && !editor.isMobile) editor.dom.mid2.style.top = 650 + 30 * (heroStatus.length - 3) + 'px';
	// 属性名中可能出现的 HTML 特殊字符进行转义
	let escapeHeroStatusHTML = function (str) {
		return (str == null ? '' : str + '')
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#39;');
	};
	// 属性名需要能作为对象的属性名使用
	let isValidHeroStatusName = function (name) {
		return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name);
	};
	// 输入中文名时，尝试通过 getStatusLabel 反查对应的属性键名
	let findHeroStatusKeyByLabel = function (label) {
		let keys = Object.keys(core.status.hero || {});
		['name', 'lv', 'hpmax', 'hp', 'manamax', 'mana', 'atk', 'def', 'strength', 'mdef', 'money', 'exp', 'point', 'steps'].forEach(function (key) {
			if (keys.indexOf(key) < 0) keys.push(key);
		});
		for (let i = 0; i < keys.length; i++) {
			if (core.getStatusLabel(keys[i]) === label) return keys[i];
		}
		return null;
	};
	let saveHeroStatusList = function () {
		core.setLocalStorage('editorHeroStatus', heroStatus);
	};
	// 解析并校验输入的数值：仅接受整数/小数以及 w/e/z/j/g 大字缩写（如 4w、10.2e、6e80）
	// 拒绝空串、NaN、Infinity、undefined、null、带引号的字符串等非法内容；不合法返回 null
	let parseHeroStatusValue = function (raw) {
		if (typeof raw != 'string') return null;
		let str = raw.trim();
		if (!str) return null;
		if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[wezjg]\d*)*$/.test(str)) return null;
		let value = core.bignum(str, NaN);
		if (typeof value != 'number' || !isFinite(value)) return null;
		return value;
	};
	// 同步输入框：属性不存在时显示 N/A，但保持可编辑（允许直接输入数值进行设置）
	let syncHeroStatusInput = function (status) {
		let input = editor.dom[status + 'set'];
		if (!input) return;
		let exists = core.status.hero != null && core.isset(core.status.hero[status]);
		input.value = exists ? core.status.hero[status] : 'N/A';
		input.disabled = false;
		if (editor.dom[status + 'add']) editor.dom[status + 'add'].disabled = false;
		if (editor.dom[status + 'rec']) editor.dom[status + 'rec'].disabled = false;
	};
	let removeHeroStatus = function (status) {
		let index = heroStatus.indexOf(status);
		if (index < 0) return;
		if (!confirm("确定要移除属性「" + core.getStatusLabel(status) + "」吗？")) return;
		heroStatus.splice(index, 1);
		saveHeroStatusList();
		renderHeroStatusUI();
		core.updateEditorDamage();
	};
	let renameHeroStatus = function (status) {
		let input = prompt("请输入新的属性键名（当前：" + status + "）", status);
		if (input == null) return;
		let newStatus = input.trim();
		if (newStatus === status) return;
		if (!isValidHeroStatusName(newStatus)) {
			let mappedStatus = findHeroStatusKeyByLabel(newStatus);
			if (mappedStatus) newStatus = mappedStatus;
			else {
				alert("属性键名不合法，只能使用字母、数字、下划线和 $，且不能以数字开头");
				return;
			}
		}
		if (heroStatus.indexOf(newStatus) >= 0) {
			alert("属性键「" + newStatus + "」已经存在");
			return;
		}
		let index = heroStatus.indexOf(status);
		if (index < 0) return;
		heroStatus[index] = newStatus;
		saveHeroStatusList();
		renderHeroStatusUI();
		core.updateEditorDamage();
	};
	let addHeroStatus = function () {
		let input = prompt("请输入要新增的属性键名（英文，如 hp、atk、strength；插件会自动查找对应的中文名）");
		if (input == null) return;
		let status = input.trim();
		if (!isValidHeroStatusName(status)) {
			let mappedStatus = findHeroStatusKeyByLabel(status);
			if (mappedStatus) status = mappedStatus;
			else {
				alert("属性键名不合法，只能使用字母、数字、下划线和 $，且不能以数字开头");
				return;
			}
		}
		if (heroStatus.indexOf(status) >= 0) {
			alert("属性键「" + status + "」已经存在");
			return;
		}
		heroStatus.push(status);
		saveHeroStatusList();
		renderHeroStatusUI();
		core.updateEditorDamage();
	};
	let bindHeroStatusEvents = function (status) {
		if (editor.dom[status + 'set']) {
			// N/A 状态下聚焦时全选，方便直接输入新数值
			editor.dom[status + 'set'].onfocus = function () {
				if (this.value === 'N/A') this.select();
			};
			editor.dom[status + 'set'].onchange = function () {
				var status = this.id.slice(0, -3);
				var value = parseHeroStatusValue(this.value);
				if (value === null) {
					alert('不合法的输入！请输入合法的数值（如 123、4w、10.2e、6e80）');
					syncHeroStatusInput(status);
					return;
				}
				core.status.hero[status] = value;
				core.updateEditorDamage();
			}
		}
		if (editor.dom[status + 'add']) {
			editor.dom[status + 'add'].onclick = function () {
				var status = this.id.slice(0, -3);
				var cur = core.isset(core.status.hero[status]) ? core.status.hero[status] : 0;
				core.status.hero[status] = cur + editor.statusRatio;
				core.updateEditorDamage();
			}
		}
		if (editor.dom[status + 'rec']) {
			editor.dom[status + 'rec'].onclick = function () {
				var status = this.id.slice(0, -3);
				var cur = core.isset(core.status.hero[status]) ? core.status.hero[status] : 0;
				core.status.hero[status] = cur - editor.statusRatio;
				core.updateEditorDamage();
			}
		}
		if (editor.dom[status + 'help']) {
			editor.dom[status + 'help'].onclick = function () {
				var status = this.id.slice(0, -4),
					name = core.getStatusLabel(status);
				var input = prompt("当前属性:" + name + "\n现在的点击按钮变化值:" + editor.statusRatio + ",请输入按下一次+/-按钮的属性变化量,可以写4w 10.2e这种字母缩写");
				if (input == null) return;
				var ratio = parseHeroStatusValue(input);
				if (ratio === null) {
					alert('不合法的输入！请输入合法的数值（如 4w、10.2e、6e80）');
					return;
				}
				editor.statusRatio = ratio;
				core.setLocalStorage('statusRatio', ratio);
			}
		}
		if (editor.dom[status + 'del']) {
			editor.dom[status + 'del'].onclick = function () {
				removeHeroStatus(status);
			}
		}
		if (editor.dom[status + 'name']) {
			editor.dom[status + 'name'].onclick = function () {
				renameHeroStatus(status);
			}
		}
	};
	let getHeroStatusPanel = function () {
		let panel = document.getElementById('heroStatusPanel');
		if (!panel) {
			panel = document.createElement('div');
			panel.id = 'heroStatusPanel';
			let viewportButtons = document.getElementById('viewportButtons');
			viewportButtons.parentNode.insertBefore(panel, viewportButtons.nextSibling);
		}
		return panel;
	};
	let renderHeroStatusUI = function () {
		HTML = "";
		heroStatus.forEach(function (status) {
			var id = status + 'set',
				id2 = status + 'add',
				id3 = status + 'rec',
				id4 = status + 'help';
			let id5 = status + 'del',
				id6 = status + 'name';
			HTML += "<div class='heroStatusRow' style='white-space:nowrap;margin-top:2px'>"
				+ "<span id='" + id6 + "' class='heroStatusName' title='点击修改属性键名（当前：" + status + "）' style='display:inline-block;min-width:36px;font-size:12px;cursor:pointer'>"
				+ escapeHeroStatusHTML(core.getStatusLabel(status)) + "</span>"
				+ "<input type='text' size='8' id='" + id + "' style='width:74px'/>"
				+ "<input type='button' id='" + id2 + "' value='+' style='padding:0 4px;font-size:12px'/>"
				+ "<input type='button' id='" + id3 + "' value='-' style='padding:0 4px;font-size:12px'/>"
				+ "<input type='button' value='?' id='" + id4 + "' style='padding:0 4px;font-size:12px'/>"
				+ "<input type='button' id='" + id5 + "' value='×' title='移除属性' style='padding:0 4px;font-size:12px'/>"
				+ "</div>";
		});
		HTML += "<div style='margin-top:2px'><input type='button' id='heroStatusAddBtn' value='添加属性'/></div>";
		let panel = getHeroStatusPanel();
		panel.innerHTML = HTML;
		['set', 'add', 'rec', 'help'].forEach(function (e) {
			heroStatus.forEach(function (status) {
				editor.dom[status + e] = document.getElementById(status + e);
			});
		});
		heroStatus.forEach(function (status) {
			editor.dom[status + 'del'] = document.getElementById(status + 'del');
			editor.dom[status + 'name'] = document.getElementById(status + 'name');
			bindHeroStatusEvents(status);
			syncHeroStatusInput(status);
		});
		let addButton = document.getElementById('heroStatusAddBtn');
		if (addButton) addButton.onclick = function () { addHeroStatus(); };
		// 多出“添加属性”这一行，mid2 需要再下移一行避免与左侧工具区重叠
		if (!editor.isMobile) {
			if (heroStatus.length >= 3) editor.dom.mid2.style.top = 650 + 30 * (heroStatus.length - 2) + 'px';
			else editor.dom.mid2.style.top = '';
		}
	};
	renderHeroStatusUI();
	var _hasItem = core.items.hasItem;
	core.items.hasItem = function (itemId) {
		if (itemId == 'book' && main.mode == 'editor') return true;
		return _hasItem.call(core.items, itemId);
	}
	if (main.mode == "editor") {
		var applyList = ["getDamageString", "nextCriticals", "getEnemyInfo", "getEnemyValue"];
		applyList.forEach(function (name) {
			var func = core.enemys[name];
			core.enemys[name] = function () {
				var args = (arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments));
				if (typeof args[0] == "string") args[0] = core.enemys.enemys[args[0]];
				return func.apply(core.enemys, args);
			}
		});
	}

	////// 获得勇士属性 //////
	core.control.getStatus = function (name) {
		if (!core.status.hero) return null;
		if (name == 'x' || name == 'y' || name == 'direction')
			return this.getHeroLoc(name);
		/*if ( main.mode == 'editor' && !core.hasFlag('__statistics__')) {
			return data_a1e2fb4a_e986_4524_b0da_9b7ba7c0874d.firstData.hero[name];
		}*/
		return core.status.hero[name];
	}

	core.control.updateDamage = function (floorId, ctx) {
		floorId = floorId || core.status.floorId;
		if (!floorId || core.status.gameOver) return;
		var onMap = ctx == null;
		if (main.mode == 'editor') {
			ctx = core.canvas.damage;
			core.updateCheckBlock();
			core.clearMap(ctx);
			if (editor.uivalues.bigmap) return;
		}

		// 没有怪物手册
		if (!core.hasItem('book')) return;
		core.status.damage.posX = core.bigmap.posX;
		core.status.damage.posY = core.bigmap.posY;
		if (!onMap) {
			var width = core.floors[floorId].width,
				height = core.floors[floorId].height;
			// 地图过大的缩略图不绘制显伤
			if (width * height > core.bigmap.threshold) return;
		}
		this._updateDamage_damage(floorId, onMap);
		this._updateDamage_extraDamage(floorId, onMap);
		this.drawDamage(ctx);
	}

	core.control.drawDamage = function (ctx) {
		if (core.status.gameOver || !core.status.damage /* || main.mode != 'play'*/ ) return;
		var onMap = false;
		if (ctx == null) {
			ctx = core.canvas.damage;
			core.clearMap('damage');
			onMap = true;
		}

		if (onMap && core.bigmap.v2) {
			// 检查是否需要重算...
			if (Math.abs(core.bigmap.posX - core.status.damage.posX) >= core.bigmap.extend - 1 ||
				Math.abs(core.bigmap.posY - core.status.damage.posY) >= core.bigmap.extend - 1) {
				return this.updateDamage();
			}
		}
		return this._drawDamage_draw(ctx, onMap);
	}

	////// 以x,y的形式返回每个点的事件 //////
	core.maps.getMapBlocksObj = function (floorId, noCache) {
		floorId = floorId || core.status.floorId;
		if (core.status.mapBlockObjs[floorId] && !noCache && main.mode != 'editor')
			return core.status.mapBlockObjs[floorId];

		var obj = {};
		core.extractBlocks(floorId);
		core.status.maps[floorId].blocks.forEach(function (block) {
			obj[block.x + "," + block.y] = block;
		});
		core.status.mapBlockObjs[floorId] = obj
		return obj;
	}

	this.bignum = function (num, defaultValue) {
		if (num == null || num == "") return defaultValue;
		num = num + "";
		var list = {
			'w': 1e4,
			'e': 1e8,
			'z': 1e12,
			'j': 1e16,
			'g': 1e20
		};
		// 浮点数问题
		function checkFloat(num) {
			if (!core.isset(num)) return 0;
			num = num + "";
			var index = num.indexOf(".");
			if (index < 0) return 0;
			else return num.slice(index + 1).length;
		}
		var index = num.search(/w|e|z|j|g/);
		if (index <= 0) {
			num = parseInt(num);
			if (core.isset(num)) return num;
			else {
				alert('不正确的输入');
				return defaultValue;
			}
		}
		for (; index > 0; index = num.search(/w|e|z|j|g/)) {
			var p = num[index],
				q = list[p],
				n = num.slice(0, index),
				m = Math.pow(10, checkFloat(n));
			num = n * m * q / m + num.slice(index + 1);
		}
		return parseInt(num);
	}

	this.updateEditorDamage = function (noSave) {
		core.updateDamage();
		heroStatus.forEach(function (status) {
			syncHeroStatusInput(status);
		});
		if (!noSave && editor.saveHero) core.setLocalStorage('editorHero', core.status.hero);
	}

	var _resizeMap = core.maps.resizeMap;
	core.maps.resizeMap = function (floorId) {
		_resizeMap.call(core.maps, floorId);
		if (!core.plugin.initEditorDamage && main.mode == 'editor') {
			core.plugin.initEditorDamage = true;
			var editorHero = core.getLocalStorage('editorHero');
			if (editorHero && saveHero) core.status.hero = editorHero;
			else core.removeLocalStorage('editorHero');
			editor._heroStatus.forEach(function (e) {
				bindHeroStatusEvents(e);
			});
			var _updateMap = editor.updateMap;
			editor.updateMap = function () {
				_updateMap.call(editor);
				core.updateEditorDamage(true);
			}
			editor.mode.onmode = function (mode, callback) {
				if (editor_mode.mode != mode) {
					if (mode === 'save') {
						editor_mode.doActionList(editor_mode.mode, editor_mode.actionList, function () {
							if (callback) callback();
							core.updateEditorDamage();
						});
					}
					if (editor_mode.mode === 'nextChange' && mode) editor_mode.showMode(mode);
					if (mode !== 'save') editor_mode.mode = mode;
					editor_mode.actionList = [];
				}
			}
		}
	}
},
    "gemPointViewer": function () {
	/* 宝石血瓶左下角显示数值
	 * 注意！！！不要在道具属性中直接操作flags，使用core.status.hero.flags或core.setFlag系列函数代替！
	 * 需要将 变量：itemDetail改为true才可正常运行
	 * 请尽量减少勇士的属性数量，否则可能会出现严重卡顿（划掉，现在你放一万个属性也不会卡）
	 * 注意：这里的属性必须是core.status.hero里面的，flag无法显示
	 * 如果不想显示，可以core.setFlag("itemDetail", false);
	 * 然后再core.getItemDetail();
	 * 如有bug在大群或造塔群@古祠
	 */

	// 忽略的道具
	const ignore = ['superPotion'];

	// 取消注释下面这句可以减少超大地图的判定。
	// 如果地图宝石过多，可能会略有卡顿，可以尝试取消注释下面这句话来解决。
	// core.bigmap.threshold = 256;
	const origin = core.control.updateStatusBar;
	core.updateStatusBar = core.control.updateStatusBar = function () {
		if (core.getFlag('__statistics__')) return;
		else return origin.apply(core.control, arguments);
	}

	// 注意：这里千万不要直接覆盖 core.control.updateDamage！
	// 显伤流程是一个"可以被任意插件接管"的函数（本项目的 editorDamageViewer 就在编辑器里接管了它），
	// 直接整体覆盖会让后加载的插件把先加载的插件顶掉：谁最后执行，谁生效，另一个彻底失效。
	// 这里改成挂在「伤害数据已算完、但还没绘制」的位置补上宝石数值，两个插件就能共存。
	const origin_extraDamage = core.control._updateDamage_extraDamage;
	core.control._updateDamage_extraDamage = function (floorId, onMap) {
		origin_extraDamage.apply(this, arguments);
		try {
			// 直接用插件对象上的方法，避免 core 上的转发函数因同名冲突而未生成
			if (typeof core.plugin.getItemDetail === 'function') core.plugin.getItemDetail(floorId);
			else if (typeof core.getItemDetail === 'function') core.getItemDetail(floorId);
		} catch (e) {
			console.error('宝石数值显示失败：', e);
		}
	};

	// 获取宝石信息 并绘制
	this.getItemDetail = function (floorId) {
		// 未显式关闭才显示（老存档里没有这个flag，默认视为开启）
		if (core.getFlag('itemDetail') === false) return;
		if (!core.status.damage) return;
		if (!Array.isArray(core.status.damage.data)) core.status.damage.data = [];
		const thisMap = core.status.thisMap;
		floorId = floorId || (thisMap && thisMap.floorId) || core.status.floorId;
		const map = core.status.maps && core.status.maps[floorId];
		if (!map || !map.blocks) return;
		// 绘制非当前楼层时（如大地图缩略图），临时借用该楼层的ratio
		const beforeRatio = thisMap ? thisMap.ratio : null;
		if (thisMap && thisMap !== map) thisMap.ratio = map.ratio;

		let diff = {};
		const before = core.status.hero;
		const hero = core.clone(core.status.hero);
		const handler = {
			set(target, key, v) {
				const old = target[key];
				const delta = typeof v === 'number' && typeof old === 'number' ? v - old : 0;
				target[key] = v; // 必须真正写入，否则连续多次修改（如两次百分比加成）会算错
				if (delta) diff[key] = (diff[key] || 0) + delta;
				else if (!diff.hasOwnProperty(key)) diff[key] = void 0;
				return true;
			}
		};
		core.status.hero = new Proxy(hero, handler);
		try {
			map.blocks.forEach(function (block) {
				if (
					block.event.cls !== 'items' ||
					ignore.includes(block.event.id) ||
					block.disable
				)
					return;
				const x = block.x,
					y = block.y;
				// v2优化，只绘制范围内的部分
				if (core.bigmap.v2) {
					if (
						x < core.bigmap.posX - core.bigmap.extend ||
						x > core.bigmap.posX + core._WIDTH_ + core.bigmap.extend ||
						y < core.bigmap.posY - core.bigmap.extend ||
						y > core.bigmap.posY + core._HEIGHT_ + core.bigmap.extend
					) {
						return;
					}
				}
				diff = {};
				const id = block.event.id;
				const item = core.material.items[id];
				if (item.cls === 'equips') {
					// 装备也显示
					const equipDiff = item.equip.value ?? {};
					const per = item.equip.percentage ?? {};
					for (const name in per) {
						equipDiff[name + 'per'] = per[name].toString() + '%';
					}
					drawItemDetail(equipDiff, x, y);
					return;
				}
				// 跟数据统计原理一样 执行效果 前后比较
				core.setFlag('__statistics__', true);
				try {
					eval(item.itemEffect);
				} catch (error) {}
				drawItemDetail(diff, x, y);
			});
		} finally {
			// 无论中途是否出错，都必须还原，否则会把真实存档的属性写坏
			if (thisMap && thisMap !== map) thisMap.ratio = beforeRatio;
			core.status.hero = before;
			window.hero = before;
			window.flags = before.flags;
		}
	};

	// 绘制
	function drawItemDetail(diff, x, y) {
		const px = 32 * x + 2,
			py = 32 * y + 30;
		let content = '';
		// 获得数据和颜色
		let i = 0;
		for (const name in diff) {
			if (!diff[name]) continue;
			let color = '#fff';

			if (typeof diff[name] === 'number')
				content = core.formatBigNumber(diff[name], true);
			else content = diff[name];
			switch (name) {
			case 'atk':
			case 'atkper':
				color = '#FF7A7A';
				break;
			case 'def':
			case 'defper':
				color = '#00E6F1';
				break;
			case 'mdef':
			case 'mdefper':
				color = '#6EFF83';
				break;
			case 'hp':
				color = '#A4FF00';
				break;
			case 'hpmax':
			case 'hpmaxper':
				color = '#F9FF00';
				break;
			case 'mana':
				color = '#c66';
				break;
			}
			// 绘制
			core.status.damage.data.push({
				text: content,
				px: px,
				py: py - 10 * i,
				color: color
			});
			i++;
		}
	}
}
}
