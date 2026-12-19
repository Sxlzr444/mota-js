main.floors.Dormitory=
{
    "floorId": "Dormitory",
    "title": "神人的房间",
    "name": "神人的房间",
    "width": 9,
    "height": 9,
    "canFlyTo": false,
    "canFlyFrom": false,
    "canUseQuickShop": true,
    "cannotViewMap": false,
    "images": [],
    "ratio": 1,
    "defaultGround": "X130009",
    "firstArrive": [
        "\t[神人]先休整一日吧。"
    ],
    "eachArrive": [],
    "parallelDo": "",
    "events": {
        "0,3": [
            {
                "type": "choices",
                "text": "\t[前往,fly]请选择",
                "choices": [
                    {
                        "text": "城门外",
                        "action": [
                            {
                                "type": "changeFloor",
                                "floorId": "Gate",
                                "loc": [
                                    6,
                                    4
                                ],
                                "direction": "down"
                            }
                        ]
                    },
                    {
                        "text": "市集",
                        "condition": "flag:firstDaySlept",
                        "action": [
                            {
                                "type": "changeFloor",
                                "floorId": "WestCity",
                                "loc": [
                                    1,
                                    1
                                ],
                                "direction": "down"
                            }
                        ]
                    }
                ]
            }
        ],
        "7,4": [
            {
                "type": "if",
                "condition": "flag:firstDaySlept",
                "true": [
                    {
                        "type": "hide",
                        "remove": true,
                        "async": true
                    },
                    {
                        "type": "setBlock",
                        "number": "X100079"
                    },
                    {
                        "type": "waitAsync"
                    },
                    {
                        "type": "exit"
                    }
                ]
            },
            {
                "type": "setValue",
                "name": "flag:firstDaySlept",
                "value": "1"
            },
            {
                "type": "setCurtain",
                "color": [
                    0,
                    0,
                    0,
                    1
                ],
                "time": 1600,
                "keep": true,
                "async": true
            },
            {
                "type": "hideStatusBar",
                "toolbox": true
            },
            {
                "type": "waitAsync"
            },
            "（夜里）",
            "\t[神人]娘，你说这世上怎么这么多妖魔鬼怪？\n奸商卖我劣质鞋，让我足裂。郡守强行摊派，当差的也跟着吃拿卡要。",
            "\t[神人]还有，之前那妖言惑众的算命先生！\n娘，你临走前说，以后要听陆师父的话。我听了。可师父……",
            {
                "type": "comment",
                "text": "【隐藏切层音效】\n与 Kioku1 回房间那次同理：changeFloor 内部同步调用 _changeFloor_playSound() 播放「上下楼」。\n切层前把 core.musicStatus.soundStatus 置为 false 拦截这次播放，切层完成后再还原原值（暂存于 core.__tmpSoundStatus）。\nsoundStatus 只影响音效 SE，BGM 不受影响。"
            },
            {
                "type": "function",
                "function": "function(){\ncore.__tmpSoundStatus = core.musicStatus.soundStatus;\ncore.musicStatus.soundStatus = false;\n}"
            },
            {
                "type": "changeFloor",
                "floorId": "Kioku1",
                "loc": [
                    2,
                    3
                ],
                "direction": "right",
                "time": 800
            },
            {
                "type": "function",
                "function": "function(){\nif (core.__tmpSoundStatus != null) core.musicStatus.soundStatus = core.__tmpSoundStatus;\ncore.__tmpSoundStatus = null;\n}"
            }
        ]
    },
    "changeFloor": {},
    "beforeBattle": {},
    "afterBattle": {},
    "afterGetItem": {},
    "afterOpenDoor": {},
    "autoEvent": {},
    "cannotMove": {},
    "cannotMoveIn": {},
    "map": [
    [150016,150017,150017,150017,150017,150017,150017,150017,150018],
    [150024,150025,150025,150025,150025,150025,150025,150025,150026],
    [110199,  0,110196,  0,140064,140065,  0,  0,110193],
    [ 92,  0,  0,  0,140072,140073,  0,  0,150182],
    [  0,  0,  0,  0,140080,140081, 94,100079,  0],
    [  0,  0,  0,  0,  0,  0,  0,100087,  0],
    [  0,  0,130145,130146,130147,  0,  0,  0,  0],
    [  0,  0,  0,130054,  0,  0,110098,110099,  0],
    [  0,110006,  0,  0,  0,  0,110106,110107,  0]
],
    "bgmap": [
    [  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [140004,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0]
],
    "fgmap": [
    [  0,110227,  0,110090,  0,150038,  0,100187,  0],
    [  0,  0,110188,  0,  0,150046,  0,  0,110185],
    [  0,  0,  0,  0,140064,140065,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,140071,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,140129,140130,140131,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0]
],
    "upFloor": [
        1,
        3
    ],
    "downFloor": [
        1,
        3
    ],
    "flyPoint": [
        1,
        3
    ]
}