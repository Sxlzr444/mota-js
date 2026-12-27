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
									"\t[韧性]提高韧性属性可以降低玩家受到的伤害，战斗中玩家受到的全部伤害会按「韧性 ÷（韧性 + 100）」的比例削减（结果向下取整）。\n当前玩家韧性值：\\r[#FFD700]${core.status.hero.strength}\\r，等效减伤：\\r[#90EE90]${Math.round(core.status.hero.strength / (core.status.hero.strength + (core.firstData.hero.strengthFactor > 0 ? core.firstData.hero.strengthFactor : 100)) * 100)}\\r%。"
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
				"type": "comment",
				"text": "关键剧情，已杀死师父。"
			},
			{
				"type": "setValue",
				"name": "flag:Bear_MasterKilled",
				"value": "1"
			},
			{
				"type": "comment",
				"text": "变回人形"
			},
			{
				"type": "setHeroIcon",
				"name": "hero.png"
			},
			{
				"type": "setValue",
				"name": "flag:isBear",
				"value": "0"
			},
			{
				"type": "comment",
				"text": "将神人房间里的熊玩偶移到玩家的物品栏里面"
			},
			{
				"type": "setValue",
				"name": "item:teddyBear",
				"value": "1",
				"norefresh": true
			},
			{
				"type": "hide",
				"loc": [
					[
						8,
						3
					]
				],
				"floorId": "Dormitory",
				"remove": true
			},
			{
				"type": "comment",
				"text": "将物品栏中的信切换为被撕碎的信"
			},
			{
				"type": "setValue",
				"name": "item:letter",
				"value": "0",
				"norefresh": true
			},
			{
				"type": "setValue",
				"name": "item:letterDestoryed",
				"value": "1",
				"norefresh": true
			},
			{
				"type": "comment",
				"text": "设置不能从武馆大门出去，到城内"
			},
			{
				"type": "show",
				"loc": [
					[
						5,
						2
					]
				],
				"floorId": "WuguanField"
			},
			{
				"type": "comment",
				"text": "设置不能从野外到城内"
			},
			{
				"type": "show",
				"loc": [
					[
						8,
						1
					]
				],
				"floorId": "MT10"
			},
			{
				"type": "comment",
				"text": "显示下水道第9层的左箭头，隐藏下水道第9层的上箭头"
			},
			{
				"type": "setBlock",
				"number": "leftPortal",
				"loc": [
					[
						2,
						5
					]
				],
				"floorId": "MH9"
			},
			{
				"type": "hide",
				"loc": [
					[
						6,
						5
					]
				],
				"floorId": "MH9",
				"remove": true
			},
			{
				"type": "comment",
				"text": "显示井口的下箭头"
			},
			{
				"type": "setBlock",
				"number": "downPortal",
				"loc": [
					[
						0,
						9
					]
				]
			}
		],
		"灭妖心得（加点）": [
			{
				"type": "if",
				"condition": "(!flag:shoeSeller)",
				"true": [
					"现在还不能加点！",
					{
						"type": "continue",
						"n": 1
					}
				]
			},
			{
				"type": "choices",
				"text": "\t[灭妖心得,scroll]神人灭妖的心得体会\n可用经验：\\i[exp]${core.status.hero.exp}　点击技能查看并加点",
				"choices": [
					{
						"text": "血怒",
						"icon": "bloodRage",
						"card": {
							"name": "血怒",
							"value": "flag:hasBloodRange>=1",
							"max": "1",
							"cost": "core.values.bloodRageParams.costExp",
							"doneText": "已习得"
						},
						"action": [
							{
								"type": "if",
								"condition": "(flag:hasBloodRange<1)",
								"true": [
									"\t[血怒（效果预览）]{{血怒说明}}",
									{
										"type": "choices",
										"text": "\t[血怒]是否加点",
										"choices": [
											{
												"text": "是（消耗${core.values.bloodRageParams.costExp}经验）",
												"need": "status:exp>=core.values.bloodRageParams.costExp",
												"action": [
													{
														"type": "setValue",
														"name": "status:exp",
														"operator": "-=",
														"value": "core.values.bloodRageParams.costExp"
													},
													{
														"type": "setValue",
														"name": "flag:hasBloodRange",
														"value": "1"
													},
													{
														"type": "setValue",
														"name": "item:bloodRage",
														"value": "1"
													}
												]
											},
											{
												"text": "否",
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
								"false": [
									"\t[血怒]{{血怒说明}}"
								]
							}
						]
					},
					{
						"text": "坚韧",
						"icon": "def",
						"need": "flag:hasBloodRange",
						"card": {
							"name": "坚韧",
							"value": "flag:strengthValue",
							"max": "core.values.strengthParams.maxTimes",
							"cost": "core.values.strengthParams.costExp",
							"unlock": "flag:hasBloodRange",
							"doneText": "已满",
							"lockText": "未解锁",
							"lockHint": "需先习得血怒"
						},
						"action": [
							{
								"type": "if",
								"condition": "(flag:strengthValue>=core.values.strengthParams.maxTimes)",
								"true": [
									"\t[坚韧（${flag:strengthValue}/${core.values.strengthParams.maxTimes}）]{{坚韧说明}}"
								],
								"false": [
									{
										"type": "if",
										"condition": "(flag:strengthValue<=0)",
										"true": [
											"\t[坚韧（预览）]{{坚韧说明}}"
										],
										"false": [
											"\t[坚韧（${flag:strengthValue}/${core.values.strengthParams.maxTimes}）]{{坚韧说明}}"
										]
									},
									{
										"type": "choices",
										"text": "\t[坚韧]是否加点",
										"choices": [
											{
												"text": "是（消耗${core.values.strengthParams.costExp}经验）",
												"need": "status:exp>=core.values.strengthParams.costExp",
												"action": [
													{
														"type": "setValue",
														"name": "status:exp",
														"operator": "-=",
														"value": "core.values.strengthParams.costExp"
													},
													{
														"type": "setValue",
														"name": "status:strength",
														"operator": "+=",
														"value": "core.values.strengthParams.perPoint"
													},
													{
														"type": "setValue",
														"name": "flag:strengthValue",
														"operator": "+=",
														"value": "1"
													},
													"\t[坚韧]加点成功！\n已加点${flag:strengthValue}/${core.values.strengthParams.maxTimes}次，韧性+${core.values.strengthParams.perPoint}。"
												]
											},
											{
												"text": "否",
												"action": [
													{
														"type": "continue",
														"n": 1
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						"text": "返回",
						"color": [
							153,
							153,
							153,
							1
						],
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
		"灭妖日志（任务）": [
			{
				"type": "choices",
				"text": "\t[灭妖日志,book]记录神人斩妖除魔的壮举\n（选择章节查看）",
				"choices": [
					{
						"text": "送信",
						"icon": "letter",
						"condition": "!flag:Bear_MasterKilled",
						"action": [
							"{{送信文本}}"
						]
					},
					{
						"text": "逃跑",
						"icon": "futsuuShoe",
						"condition": "flag:Bear_MasterKilled",
						"action": [
							"{{逃跑文本}}"
						]
					},
					{
						"text": "报劣质鞋之仇",
						"icon": "charShoe",
						"need": "flag:shoeSeller",
						"condition": "flag:shoeSeller",
						"action": [
							"{{报劣质鞋之仇}}"
						]
					},
					{
						"text": "对抗强盗雷郡守",
						"icon": "coin",
						"need": "flag:shiromori",
						"condition": "flag:shiromori",
						"action": [
							"妖派雷郡守，钻钱眼里了！上任未久，便巧立这许多名目敛财。\n修个破井盖，能收这么多税？\n手底下那群差役也跟着狐假虎威，吃拿卡要。\n人在屋檐下，我神人暂且交了十五文\"通行税\"，还自称了一声\"小人\"。\n——这声\"小人\"，我迟早要向他讨回来！"
						]
					},
					{
						"text": "\\s\\r[#999999]送信\\r\\s",
						"icon": "letterDestoryed",
						"condition": "flag:Bear_MasterKilled",
						"action": [
							"师父死了……\n信也毁了，这个任务没有意义了。"
						]
					},
					{
						"text": "\\r[#FF0000]？？？\\r",
						"color": [
							255,
							0,
							0,
							1
						],
						"need": "false",
						"condition": "flag:Bear_MasterKilled && !flag:isBear",
						"action": []
					},
					{
						"text": "\\r[#FF0000]妖派：陆真义\n妖派：傅教守\\r",
						"color": [
							255,
							0,
							0,
							1
						],
						"condition": "flag:Bear_MasterKilled && flag:isBear",
						"action": [
							"\\c[30]\\d\\e\\r[#ff1a1a]妖派陆真义，胆小如鼠，妨碍我斩妖除魔！\n妖派傅教守，栽赃陷害，让我出丑！\n还说我是妖？你们才是妖！\n妖派的命运，就是被我神人斩杀！"
						]
					},
					{
						"text": "退出",
						"action": [
							{
								"type": "exit"
							}
						]
					}
				]
			}
		],
		"MH10赃物收购者": [
			{
				"type": "choices",
				"text": "\t[赃物收购者,greenMan]赃物收购者",
				"choices": [
					{
						"text": "收购破旧的剑（+5\\i[money]）",
						"icon": "sword0",
						"condition": "item:sword0",
						"action": [
							{
								"type": "setValue",
								"name": "item:sword0",
								"value": "0"
							},
							{
								"type": "setValue",
								"name": "status:money",
								"operator": "+=",
								"value": "5"
							}
						]
					},
					{
						"text": "收购破旧的盾（+5\\i[money]）",
						"icon": "shield0",
						"condition": "item:shield0",
						"action": [
							{
								"type": "setValue",
								"name": "item:shield0",
								"value": "0"
							},
							{
								"type": "setValue",
								"name": "status:money",
								"operator": "+=",
								"value": "5"
							}
						]
					},
					{
						"text": "离开",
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
}