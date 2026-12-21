var events_c12a15a8_c380_4b28_8144_256cba95f760 = 
{
	"commonEvent": {
		"加点事件": [
			{
				"type": "comment",
				"text": "通过传参，flag:arg1 表示当前应该的加点数值"
			},
			{
				"type": "choices",
				"choices": [
					{
						"text": "攻击+${1*flag:arg1}",
						"action": [
							{
								"type": "setValue",
								"name": "status:atk",
								"operator": "+=",
								"value": "1*flag:arg1"
							}
						]
					},
					{
						"text": "防御+${2*flag:arg1}",
						"action": [
							{
								"type": "setValue",
								"name": "status:def",
								"operator": "+=",
								"value": "2*flag:arg1"
							}
						]
					},
					{
						"text": "生命+${200*flag:arg1}",
						"action": [
							{
								"type": "setValue",
								"name": "status:hp",
								"operator": "+=",
								"value": "200*flag:arg1"
							}
						]
					}
				]
			}
		],
		"回收钥匙商店": [
			{
				"type": "comment",
				"text": "此事件在全局商店中被引用了(全局商店keyShop)"
			},
			{
				"type": "comment",
				"text": "解除引用前勿删除此事件"
			},
			{
				"type": "comment",
				"text": "玩家在快捷列表（V键）中可以使用本公共事件"
			},
			{
				"type": "while",
				"condition": "1",
				"data": [
					{
						"type": "choices",
						"multiChoices": true,
						"text": "\t[流浪者,man]选择剑或者盾",
						"choices": [
							{
								"text": "剑",
								"action": [
									{
										"type": "openDoor",
										"loc": [
											3,
											3
										]
									}
								]
							},
							{
								"text": "盾",
								"inline": true,
								"action": [
									{
										"type": "openDoor",
										"loc": [
											3,
											4
										]
									}
								]
							}
						]
					},
					{
						"type": "if",
						"condition": "(item:yellowKey >= 1)",
						"true": [
							{
								"type": "setValue",
								"name": "item:yellowKey",
								"operator": "-=",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "status:money",
								"operator": "+=",
								"value": "10"
							}
						],
						"false": [
							"\t[商人,trader]你没有黄钥匙！"
						]
					},
					{
						"type": "choices",
						"text": "\t[商人,trader]你有多余的钥匙想要出售吗？",
						"choices": [
							{
								"text": "黄钥匙（10金币）",
								"color": [
									255,
									255,
									0,
									1
								],
								"action": []
							},
							{
								"text": "蓝钥匙（50金币）",
								"color": [
									0,
									0,
									255,
									1
								],
								"action": [
									{
										"type": "if",
										"condition": "(item:blueKey >= 1)",
										"true": [
											{
												"type": "setValue",
												"name": "item:blueKey",
												"operator": "-=",
												"value": "1"
											},
											{
												"type": "setValue",
												"name": "status:money",
												"operator": "+=",
												"value": "50"
											}
										],
										"false": [
											"\t[商人,trader]你没有蓝钥匙！"
										]
									}
								]
							},
							{
								"text": "离开",
								"action": [
									{
										"type": "exit"
									}
								]
							}
						]
					}
				]
			}
		],
		"血怒": [
			{
				"type": "if",
				"condition": "(core.plugin.bleed.isBleeding()==1)",
				"true": [
					{
						"type": "playSound",
						"name": "操作失败"
					},
					{
						"type": "tip",
						"text": "在流血状态下无法使用血怒"
					},
					{
						"type": "break",
						"n": 1
					}
				]
			},
			{
				"type": "if",
				"condition": "(flag:bloodRageCD>0)",
				"true": [
					{
						"type": "playSound",
						"name": "操作失败"
					},
					{
						"type": "tip",
						"text": "血怒冷却中，剩余${flag:bloodRageCD}回合"
					},
					{
						"type": "break",
						"n": 1
					}
				]
			},
			{
				"type": "function",
				"function": "function(){\ncore.plugin.bleed.add(core.values.bloodRageParams.bleedTurns, core.values.bloodRageParams.bleedPerTurn);\n}"
			},
			{
				"type": "setValue",
				"name": "flag:inBloodRage",
				"value": "1"
			},
			{
				"type": "playSound",
				"name": "attack.mp3"
			}
		],
		"装备商人": [
			{
				"type": "choices",
				"text": "\t[装备商人,blueTrader]（点击购买）",
				"choices": [
					{
						"text": "普通鞋（\\i[money]\r[red]-30\r，\r[green]\\i[def]+4\r）",
						"icon": "futsuuShoe",
						"need": "status:money>=30",
						"condition": "!flag:futsuuShoeBought",
						"action": [
							{
								"type": "setValue",
								"name": "status:money",
								"operator": "-=",
								"value": "30"
							},
							{
								"type": "setValue",
								"name": "item:futsuuShoe",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:futsuuShoeBought",
								"value": "1"
							}
						]
					},
					{
						"text": "普通鞋（已购买）",
						"icon": "futsuuShoe",
						"need": "false",
						"condition": "flag:futsuuShoeBought",
						"action": [
							{
								"type": "function",
								"function": "function(){\nthrow new Error(\"出错了！已购买的物品是不能再次购买的，标有（已购买）的选项应该仅预览，永不启用。\");\n}"
							}
						]
					},
					{
						"text": "优质鞋（\\i[money]\r[red]-75\r，\\i[def]\r[green]+8\r，\\i[mdef]\r[green]+10\r）",
						"icon": "goodShoe",
						"need": "status:money>=75",
						"condition": "!flag:goodShoeBought",
						"action": [
							{
								"type": "setValue",
								"name": "status:money",
								"operator": "-=",
								"value": "75"
							},
							{
								"type": "setValue",
								"name": "item:goodShoe",
								"value": "1"
							},
							{
								"type": "setValue",
								"name": "flag:goodShoeBought",
								"value": "1"
							}
						]
					},
					{
						"text": "优质鞋（已购买）",
						"icon": "goodShoe",
						"need": "false",
						"condition": "flag:goodShoeBought",
						"action": [
							{
								"type": "function",
								"function": "function(){\nthrow new Error(\"出错了！已购买的物品是不能再次购买的，标有（已购买）的选项应该仅预览，永不启用。\");\n}"
							}
						]
					},
					{
						"text": "不再一一购买（退出）",
						"action": [
							{
								"type": "continue",
								"n": 1
							}
						]
					}
				]
			}
		],
		"机制说明": [
			{
				"type": "while",
				"condition": "1",
				"data": [
					{
						"type": "choices",
						"text": "\t[机制说明,scroll]本塔机制说明，点击条目查看：",
						"choices": [
							{
								"text": "流血",
								"icon": "bloodDrop",
								"action": [
									"\t[流血]流血效果会在战斗中每回合对玩家造成持续伤害，直到剩余回合数归零。永久的流血效果不会自然消失。\n不同的流血效果会相互叠加，但不会互相刷新剩余回合数，即不同流血效果独立计算。\n状态栏中，生命属性的左上角显示下回合玩家受到的总流血伤害，而状态栏下方也会显示流血的剩余回合数。"
								]
							},
							{
								"text": "韧性",
								"icon": "strength",
								"action": [
									"\t[韧性]提高韧性属性可以降低玩家受到的伤害，战斗中玩家受到的全部伤害会按「韧性 ÷（韧性 + 100）」的比例削减（结果向下取整）。\n当前玩家韧性值：\r[#FFD700]${core.status.hero.strength}\r，等效减伤：\r[#90EE90]${Math.round(core.status.hero.strength / (core.status.hero.strength + (core.firstData.hero.strengthFactor > 0 ? core.firstData.hero.strengthFactor : 100)) * 100)}\r%。"
								]
							},
							{
								"text": "退出说明",
								"action": [
									{
										"type": "break",
										"n": 1
									}
								]
							}
						]
					}
				]
			}
		],
		"第一章切换到第二章中间的数字操作": [
			{
				"type": "setValue",
				"name": "flag:Bear_MasterKilled",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "flag:isBear",
				"value": "0"
			}
		]
	}
}