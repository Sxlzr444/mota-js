var data_a1e2fb4a_e986_4524_b0da_9b7ba7c0874d = 
{
	"main": {
		"floorIds": [
			"sample0",
			"sample1",
			"sample2",
			"MT0",
			"MT1",
			"MT2",
			"MT3",
			"MT4",
			"MT5",
			"MT6",
			"MT7",
			"MT8",
			"MT9",
			"MT10",
			"Gate",
			"Dormitory",
			"WestCity",
			"Kioku1",
			"MH1",
			"MH2",
			"MH3",
			"MH4",
			"MH5",
			"MH6",
			"MH7",
			"MH8",
			"MH9",
			"WuguanField"
		],
		"floorPartitions": [],
		"images": [
			"bear.png",
			"bg.jpg",
			"dragon.png",
			"giantNut.png",
			"hero.png",
			"winskin.png",
			"zulieTouquan.png"
		],
		"tilesets": [
			"magictower.png",
			"mori2.png",
			"mori.png",
			"city4.png",
			"city2.png",
			"house_red_128.png",
			"house_blue_128.png",
			"autotile2.png",
			"obstacle1_9.png",
			"room6.png",
			"room5.png",
			"room4.png",
			"room3.png",
			"room2.png",
			"room1.png",
			"door14.png",
			"hole9.png",
			"hole7.png"
		],
		"tilesets48": [
			"obstacle1_9.png"
		],
		"animates": [
			"hand",
			"jianji",
			"sword",
			"thunder",
			"yongchang",
			"zone"
		],
		"bgms": [
			"bgm.mp3"
		],
		"sounds": [
			"attack.mp3",
			"bomb.mp3",
			"cancel.mp3",
			"centerFly.mp3",
			"confirm.mp3",
			"cursor.mp3",
			"door.mp3",
			"equip.mp3",
			"error.mp3",
			"floor.mp3",
			"gem.mp3",
			"icePickaxe.mp3",
			"item.mp3",
			"jump.mp3",
			"load.mp3",
			"open_ui.mp3",
			"pickaxe.mp3",
			"recovery.mp3",
			"save.mp3",
			"shop.mp3",
			"zone.mp3"
		],
		"fonts": [],
		"nameMap": {
			"确定": "confirm.mp3",
			"取消": "cancel.mp3",
			"操作失败": "error.mp3",
			"光标移动": "cursor.mp3",
			"打开界面": "open_ui.mp3",
			"读档": "load.mp3",
			"存档": "save.mp3",
			"获得道具": "item.mp3",
			"回血": "recovery.mp3",
			"炸弹": "bomb.mp3",
			"飞行器": "centerFly.mp3",
			"开关门": "door.mp3",
			"上下楼": "floor.mp3",
			"跳跃": "jump.mp3",
			"破墙镐": "pickaxe.mp3",
			"破冰镐": "icePickaxe.mp3",
			"宝石": "gem.mp3",
			"阻激夹域": "zone.mp3",
			"穿脱装备": "equip.mp3",
			"背景音乐": "bgm.mp3",
			"攻击": "attack.mp3",
			"背景图": "bg.jpg",
			"商店": "shop.mp3",
			"领域": "zone"
		},
		"levelChoose": [
			{
				"title": "普通",
				"name": "Normal",
				"hard": 2,
				"color": [
					255,
					221,
					32,
					1
				],
				"action": []
			},
			{
				"title": "简单",
				"name": "Easy",
				"hard": 1,
				"color": [
					76,
					175,
					80
				],
				"action": [
					{
						"type": "setValue",
						"name": "flag:isEasy",
						"value": "1"
					}
				]
			}
		],
		"equipName": [
			"武器",
			"盾牌",
			"鞋子"
		],
		"startBgm": null,
		"styles": {
			"startBackground": "project/images/zulieTouquan.png",
			"startVerticalBackground": "project/images/zulieTouquan.png",
			"startLogoStyle": "width: fit-content; max-width: 92%; color: #a09f9f; letter-spacing: 0.08em; text-indent: 0.08em; text-shadow: 0 2px 4px rgba(0, 0, 0, 0.95), 0 0 12px rgba(255, 190, 80, 0.6);",
			"startButtonsStyle": "background-color: #32369F; opacity: 0.85; color: #FFFFFF; border: #FFFFFF 2px solid; caret-color: #FFD700;",
			"statusLeftBackground": "url(project/materials/ground.png) repeat",
			"statusTopBackground": "url(project/materials/ground.png) repeat",
			"toolsBackground": "black",
			"floorChangingStyle": "background-color: black; color: white",
			"statusBarColor": [
				255,
				255,
				255,
				1
			],
			"borderColor": [
				0,
				0,
				0,
				1
			],
			"selectColor": [
				255,
				215,
				0,
				1
			],
			"font": "Verdana"
		},
		"splitImages": [
			{
				"name": "dragon.png",
				"width": 384,
				"height": 96,
				"prefix": "dragon_"
			}
		]
	},
	"firstData": {
		"title": "神人灭妖记",
		"name": "Records_of_Anti_Demons",
		"version": "Ver 2.10.3",
		"floorId": "MT1",
		"hero": {
			"image": "hero.png",
			"animate": false,
			"name": "神人",
			"lv": 1,
			"hpmax": 9007199254740991,
			"hp": 800,
			"manamax": -1,
			"mana": 0,
			"atk": 15,
			"def": 15,
			"mdef": 0,
			"money": 100,
			"exp": 0,
			"equipment": [],
			"items": {
				"constants": {},
				"tools": {},
				"equips": {}
			},
			"loc": {
				"direction": "up",
				"x": 6,
				"y": 12
			},
			"flags": {
				"itemDetail": true
			},
			"followers": [],
			"steps": 0,
			"strength": 0,
			"strengthFactor": 100
		},
		"startCanvas": [
			{
				"type": "comment",
				"text": "在这里可以用事件来自定义绘制标题界面的背景图等"
			},
			{
				"type": "comment",
				"text": "也可以直接切换到其他楼层（比如某个开始剧情楼层）进行操作。"
			},
			{
				"type": "previewUI",
				"action": [
					{
						"type": "fillRect",
						"x": 0,
						"y": 0,
						"width": "core._PX_ || core.__PIXELS__",
						"height": "core._PY_ || core.__PIXELS__",
						"style": [
							82,
							82,
							82,
							1
						]
					},
					{
						"type": "setAttribute",
						"align": "center"
					},
					{
						"type": "fillBoldText",
						"x": "(core._PX_ || core.__PIXELS__) / 2",
						"y": 80,
						"style": [
							255,
							255,
							255,
							1
						],
						"strokeStyle": [
							0,
							0,
							0,
							1
						],
						"font": "bold 40px Verdana",
						"text": "${core.firstData.title}"
					}
				]
			},
			{
				"type": "setValue",
				"name": "flag:selection",
				"value": "0"
			},
			{
				"type": "comment",
				"text": "在右下方自绘一个对话框进行显示选择项"
			},
			{
				"type": "previewUI",
				"action": [
					{
						"type": "fillRect",
						"x": 230,
						"y": 250,
						"width": 150,
						"height": 142,
						"radius": 10,
						"style": [
							50,
							54,
							159,
							0.85
						]
					},
					{
						"type": "strokeRect",
						"x": 230,
						"y": 250,
						"width": 150,
						"height": 142,
						"radius": 10,
						"style": [
							255,
							255,
							255,
							1
						],
						"lineWidth": 2
					},
					{
						"type": "fillBoldText",
						"x": 305,
						"y": 290,
						"style": [
							255,
							255,
							255,
							1
						],
						"font": "bold 25px Verdana",
						"text": "开始游戏"
					},
					{
						"type": "fillBoldText",
						"x": 305,
						"y": 330,
						"font": "bold 25px Verdana",
						"text": "读取存档"
					},
					{
						"type": "fillBoldText",
						"x": 305,
						"y": 370,
						"font": "bold 25px Verdana",
						"text": "回放录像"
					}
				]
			},
			{
				"type": "while",
				"condition": "1",
				"data": [
					{
						"type": "drawSelector",
						"image": "winskin.png",
						"code": 1,
						"x": 245,
						"y": "261 + 40*flag:selection",
						"width": 120,
						"height": 40
					},
					{
						"type": "wait",
						"data": [
							{
								"case": "keyboard",
								"keycode": "13,32",
								"break": true,
								"action": [
									{
										"type": "switch",
										"condition": "flag:selection",
										"caseList": [
											{
												"case": "0",
												"action": [
													{
														"type": "comment",
														"text": "在“开始游戏”确定"
													},
													{
														"type": "break",
														"n": 1
													}
												]
											},
											{
												"case": "1",
												"action": [
													{
														"type": "comment",
														"text": "在“读取存档”确定"
													},
													{
														"type": "callLoad"
													}
												]
											},
											{
												"case": "2",
												"action": [
													{
														"type": "comment",
														"text": "在“回放录像”确定"
													},
													{
														"type": "if",
														"condition": "(!core.isReplaying())",
														"true": [
															{
																"type": "function",
																"function": "function(){\ncore.chooseReplayFile()\n}"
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
								"case": "keyboard",
								"keycode": "38",
								"break": true,
								"action": [
									{
										"type": "comment",
										"text": "光标上键"
									},
									{
										"type": "setValue",
										"name": "flag:selection",
										"value": "(flag:selection + 2) % 3"
									}
								]
							},
							{
								"case": "keyboard",
								"keycode": "40",
								"break": true,
								"action": [
									{
										"type": "comment",
										"text": "光标下键"
									},
									{
										"type": "setValue",
										"name": "flag:selection",
										"value": "(flag:selection + 1) % 3"
									}
								]
							},
							{
								"case": "mouse",
								"px": [
									245,
									365
								],
								"py": [
									261,
									300
								],
								"break": true,
								"action": [
									{
										"type": "comment",
										"text": "点击“开始游戏”"
									},
									{
										"type": "break",
										"n": 1
									}
								]
							},
							{
								"case": "mouse",
								"px": [
									245,
									365
								],
								"py": [
									301,
									340
								],
								"break": true,
								"action": [
									{
										"type": "comment",
										"text": "点击“读取存档”"
									},
									{
										"type": "callLoad"
									}
								]
							},
							{
								"case": "mouse",
								"px": [
									245,
									365
								],
								"py": [
									341,
									380
								],
								"break": true,
								"action": [
									{
										"type": "comment",
										"text": "点击“播放录像”"
									},
									{
										"type": "if",
										"condition": "(!core.isReplaying())",
										"true": [
											{
												"type": "function",
												"function": "function(){\ncore.chooseReplayFile()\n}"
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
				"type": "setValue",
				"name": "flag:selection",
				"value": "null"
			},
			{
				"type": "drawSelector",
				"code": 1
			},
			{
				"type": "clearMap"
			},
			{
				"type": "function",
				"function": "function(){\ncore.control.checkBgm()\n}"
			},
			{
				"type": "if",
				"condition": "(main.levelChoose.length == 0)",
				"true": [
					{
						"type": "comment",
						"text": "没有难度选择：直接开始游戏"
					}
				],
				"false": [
					{
						"type": "comment",
						"text": "难度选择：作为样例，这里只提供了一个显示选择项。"
					},
					{
						"type": "function",
						"function": "function(){\nvar choices = [];\nmain.levelChoose.forEach(function (one) {\n\tchoices.push({\n\t\t\"text\": one.title || '',\n\t\t\"action\": [\n\t\t\t{ \"type\": \"function\", \"function\": \"function() { core.status.hard = '\" + (one.name || '') + \"'; }\" }\n\t\t]\n\t});\n})\ncore.insertAction({ \"type\": \"choices\", \"choices\": choices });\n}"
					},
					{
						"type": "comment",
						"text": "你也可以仿照上面的样例进行自己创建等待用户操作来处理不同的难度分歧。\n如需自己处理，请设置 core.status.hard \n（例如，自定义js脚本：core.status.hard = 'Easy' ）"
					}
				]
			},
			{
				"type": "clearMap"
			},
			{
				"type": "comment",
				"text": "接下来会执行startText中的事件"
			},
			{
				"type": "comment",
				"text": "状态栏默认处于隐藏状态；可以使用“显示状态栏”事件进行显示。"
			}
		],
		"startText": [
			{
				"type": "comment",
				"text": "初始剧情"
			},
			{
				"type": "setValue",
				"name": "flag:sendLetter",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "flag:hasBloodRange",
				"value": "0"
			},
			{
				"type": "setValue",
				"name": "item:letter",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "item:book",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "item:fly",
				"value": "1"
			},
			{
				"type": "setValue",
				"name": "item:scroll",
				"value": "1"
			},
			"\t[scroll]本塔机制说明可选择物品栏中的“机制说明”查看，亦可使用【快捷键：U】查看。"
		],
		"shops": [
			{
				"id": "antiDemonRecords",
				"text": "\t[灭妖录,scroll]当前经验：\\i[exp]${core.status.hero.exp}",
				"textInList": "灭妖录",
				"mustEnable": false,
				"disablePreview": true,
				"choices": [
					{
						"text": "灭妖心得",
						"need": "true",
						"condition": "true",
						"action": [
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
										"text": "{{血怒标签}}",
										"icon": "bloodRage",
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
										"text": "{{坚韧标签}}",
										"icon": "def",
										"need": "flag:hasBloodRange",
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
						]
					},
					{
						"text": "灭妖日志",
						"need": "true",
						"condition": "true",
						"action": [
							{
								"type": "choices",
								"text": "\t[灭妖日志,book]记录神人斩妖除魔的壮举\n（选择章节查看）",
								"choices": [
									{
										"text": "送信",
										"icon": "letter",
										"action": [
											"{{送信文本}}"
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
											"可"
										]
									}
								]
							}
						]
					}
				]
			}
		],
		"levelUp": [
			{
				"need": "0",
				"title": "",
				"action": [
					{
						"type": "comment",
						"text": "此处是初始等级，只需填写称号"
					}
				]
			},
			{
				"need": "20",
				"title": "",
				"action": [
					{
						"type": "setValue",
						"name": "status:atk",
						"operator": "+=",
						"value": "10"
					},
					{
						"type": "setValue",
						"name": "status:def",
						"operator": "+=",
						"value": "10"
					}
				]
			},
			{
				"need": "40",
				"title": "",
				"action": [
					{
						"type": "tip",
						"text": "恭喜升级"
					}
				]
			}
		]
	},
	"values": {
		"lavaDamage": 100,
		"poisonDamage": 10,
		"weakValue": 20,
		"redGem": 2,
		"blueGem": 2,
		"greenGem": 4,
		"redPotion": 100,
		"bluePotion": 250,
		"yellowPotion": 500,
		"greenPotion": 800,
		"breakArmor": 0.9,
		"counterAttack": 0.1,
		"purify": 3,
		"hatred": 2,
		"animateSpeed": 300,
		"moveSpeed": 100,
		"statusCanvasRowsOnMobile": 3,
		"floorChangeTime": 100,
		"bloodRageParams": {
			"perAttackRaise": 33,
			"bleedTurns": 10,
			"bleedPerTurn": 5,
			"cooldown": 30,
			"costExp": 30
		},
		"strengthParams": {
			"maxTimes": 3,
			"perPoint": 5,
			"costExp": 15
		}
	},
	"flags": {
		"statusBarItems": [
			"enableFloor",
			"enableHP",
			"enableMana",
			"enableAtk",
			"enableDef",
			"enableStrength",
			"enableMDef",
			"enableMoney",
			"enableExp",
			"enableKeys",
			"enablePZF",
			"enableDebuff",
			"enableSkill"
		],
		"autoScale": true,
		"extendToolbar": false,
		"flyNearStair": true,
		"flyRecordPosition": false,
		"itemFirstText": false,
		"equipboxButton": false,
		"enableAddPoint": false,
		"enableNegativeDamage": false,
		"betweenAttackMax": false,
		"useLoop": false,
		"startUsingCanvas": false,
		"statusCanvas": false,
		"enableEnemyPoint": true,
		"enableGentleClick": true,
		"ignoreChangeFloor": true,
		"canGoDeadZone": false,
		"enableMoveDirectly": true,
		"enableRouteFolding": true,
		"disableShopOnDamage": false,
		"blurFg": false,
		"hideLeftStatusBar": false
	}
}