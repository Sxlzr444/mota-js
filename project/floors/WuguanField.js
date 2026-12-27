main.floors.WuguanField=
{
    "floorId": "WuguanField",
    "title": "武馆",
    "name": "下水道 9 层",
    "width": 11,
    "height": 11,
    "canFlyTo": false,
    "canFlyFrom": false,
    "canUseQuickShop": true,
    "cannotViewMap": false,
    "images": [],
    "ratio": 1,
    "defaultGround": "X110003",
    "firstArrive": [
        "\t[傅教守,man]陆馆主，实在惭愧。这碘酒须以西域碘石为引调制，偏生近来商队传信，说泰西起了兵燹，货源时断时续。",
        "\t[傅教守,man]更不巧的是，昨日我与两头邪祟缠斗，不知从哪儿钻出个毛头小贼，趁乱把我刚调好的一瓶顺走了。",
        "\t[陆真义,wizard]傅先生言重了。这些年多承您为武馆供药，我们感激还来不及。\n西域那边的事，岂是您能左右？",
        "\t[陆真义,wizard]至于那小子不讲江湖规矩，更怪不到您头上。\n也正因江湖上多有这等不守规矩之人，我才一直对馆里那些后生严加管束，免得他们出去也惹祸丢人。",
        {
            "type": "jumpHero",
            "loc": [
                1,
                9
            ],
            "time": 500
        },
        {
            "type": "moveHero",
            "steps": [
                "right:0"
            ]
        },
        "\t[神人]我神人终于从那该死的阴沟出来了！",
        "\t[神人]那两只妖派蝙蝠是我神人替你打跑的！至于那碘酒…",
        "\t[神人]啊，师父？\n弟子这番实在有失礼数，但…",
        "\t[傅教守,man]（惊讶）就…就是这小毛贼！偷走了我的碘酒，还有其他药剂。",
        "\t[陆真义,wizard]凌云？\n这是怎么回事？",
        "\t[陆真义,wizard]还有你怎么从下水道里冒出来了？那送信的事呢？",
        "\t[师兄,youngMan]你不是口口声声说有钱交出城税么？\n原来竟是钻下水道逃税！",
        "\t[同门甲,youngMan]原来神人是钻阴沟、揭井盖的大神啊！",
        "\t[陆真义,wizard]好不害臊！",
        "\t[陆真义,wizard]凌云，把傅先生的东西还回去！\n此事你必须解释清楚！",
        "\t[同门乙,youngMan]正是！\n先前还见他抱着一只玩偶，口中念念有词，不知诵的什么经。",
        "\t[同门乙,youngMan]多大人了，还…",
        "\t[神人]住口！",
        "\t[神人]不许你说我…",
        "\t[同门乙,youngMan]孔圣人尚言十有五而志于学，你武学毫无长进，倒整日搂着只熊…",
        "\t[神人]可恶…妖派…妖派…",
        "\t[陆真义,wizard]都给我肃静！\n傅先生，实在让您见笑了。这小子最爱作妖…",
        "\t[神人]都是妖派！",
        {
            "type": "comment",
            "text": "【变身】主角 → teddyBear → 熊 三模型反复闪烁，节奏由慢到快。\n猩红蒙版走 curtain 层（z=125）：盖住地图与勇士，但不盖对话框（uievent=135 / ui=140），所以其他人说话时文字依旧清晰。\n全程不用 setText，对话框特效一律用正文转义字符（\\c 字号 / \\d 加粗 / \\e 斜体 / \n 颜色），因此 NPC 台词天然保持正常样式。"
        },
        {
            "type": "playSound",
            "name": "zone.mp3"
        },
        {
            "type": "setCurtain",
            "color": [
                220,
                10,
                30,
                0.38
            ],
            "time": 2600,
            "async": true
        },
        {
            "type": "vibrate",
            "direction": "random",
            "time": 2600,
            "speed": 14,
            "power": 8,
            "async": true
        },
        {
            "type": "animate",
            "name": "zone",
            "loc": [
                1,
                9
            ],
            "async": true
        },
        {
            "type": "comment",
            "text": "第一阶段：慢速闪烁（3 轮）。teddyBear 用 drawIcon 画在勇士格上，同时 hideHero 让位。"
        },
        {
            "type": "playSound",
            "name": "equip.mp3",
            "pitch": 70
        },
        {
            "type": "for",
            "name": "temp:A",
            "from": "1",
            "to": "3",
            "step": "1",
            "data": [
                {
                    "type": "setHeroIcon",
                    "name": "hero.png"
                },
                {
                    "type": "showHero"
                },
                {
                    "type": "sleep",
                    "time": 120,
                    "noSkip": true
                },
                {
                    "type": "hideHero"
                },
                {
                    "type": "drawIcon",
                    "id": "teddyBear",
                    "x": 56,
                    "y": 304,
                    "width": 48,
                    "height": 48
                },
                {
                    "type": "sleep",
                    "time": 120,
                    "noSkip": true
                },
                {
                    "type": "clearMap",
                    "x": 56,
                    "y": 304,
                    "width": 48,
                    "height": 48
                },
                {
                    "type": "setHeroIcon",
                    "name": "bear.png"
                },
                {
                    "type": "showHero"
                },
                {
                    "type": "sleep",
                    "time": 120,
                    "noSkip": true
                }
            ]
        },
        {
            "type": "comment",
            "text": "第二阶段：中速闪烁（4 轮）"
        },
        {
            "type": "playSound",
            "name": "equip.mp3",
            "pitch": 100
        },
        {
            "type": "for",
            "name": "temp:A",
            "from": "1",
            "to": "4",
            "step": "1",
            "data": [
                {
                    "type": "setHeroIcon",
                    "name": "hero.png"
                },
                {
                    "type": "showHero"
                },
                {
                    "type": "sleep",
                    "time": 70,
                    "noSkip": true
                },
                {
                    "type": "hideHero"
                },
                {
                    "type": "drawIcon",
                    "id": "teddyBear",
                    "x": 56,
                    "y": 304,
                    "width": 48,
                    "height": 48
                },
                {
                    "type": "sleep",
                    "time": 70,
                    "noSkip": true
                },
                {
                    "type": "clearMap",
                    "x": 56,
                    "y": 304,
                    "width": 48,
                    "height": 48
                },
                {
                    "type": "setHeroIcon",
                    "name": "bear.png"
                },
                {
                    "type": "showHero"
                },
                {
                    "type": "sleep",
                    "time": 70,
                    "noSkip": true
                }
            ]
        },
        {
            "type": "comment",
            "text": "第三阶段：急速闪烁（7 轮）"
        },
        {
            "type": "playSound",
            "name": "equip.mp3",
            "pitch": 140
        },
        {
            "type": "for",
            "name": "temp:A",
            "from": "1",
            "to": "7",
            "step": "1",
            "data": [
                {
                    "type": "setHeroIcon",
                    "name": "hero.png"
                },
                {
                    "type": "showHero"
                },
                {
                    "type": "sleep",
                    "time": 35,
                    "noSkip": true
                },
                {
                    "type": "hideHero"
                },
                {
                    "type": "drawIcon",
                    "id": "teddyBear",
                    "x": 56,
                    "y": 304,
                    "width": 48,
                    "height": 48
                },
                {
                    "type": "sleep",
                    "time": 35,
                    "noSkip": true
                },
                {
                    "type": "clearMap",
                    "x": 56,
                    "y": 304,
                    "width": 48,
                    "height": 48
                },
                {
                    "type": "setHeroIcon",
                    "name": "bear.png"
                },
                {
                    "type": "showHero"
                },
                {
                    "type": "sleep",
                    "time": 35,
                    "noSkip": true
                }
            ]
        },
        {
            "type": "setValue",
            "name": "flag:isBear",
            "value": "1"
        },
        {
            "type": "comment",
            "text": "定格成熊：清掉 teddyBear 残影，闪红 + 强震 + 爆破音"
        },
        {
            "type": "clearMap"
        },
        {
            "type": "setHeroIcon",
            "name": "bear.png"
        },
        {
            "type": "showHero"
        },
        {
            "type": "playSound",
            "name": "bomb.mp3"
        },
        {
            "type": "vibrate",
            "direction": "random",
            "time": 900,
            "speed": 20,
            "power": 12
        },
        {
            "type": "screenFlash",
            "color": [
                255,
                0,
                0,
                1
            ],
            "time": 420,
            "times": 3
        },
        {
            "type": "sleep",
            "time": 500,
            "noSkip": true
        },
        "\t[神人]\\c[30]\\d\\e\\r[#ff1a1a]都是妖派！",
        "\t[神人]\\c[26]\\d\\e\\r[#ff1a1a]神人勇敢正义，斩尽世间妖魔！",
        {
            "type": "animate",
            "name": "sword",
            "loc": [
                1,
                7
            ]
        },
        {
            "type": "animate",
            "name": "hand",
            "loc": [
                1,
                7
            ],
            "async": true
        },
        {
            "type": "hide",
            "loc": [
                [
                    1,
                    7
                ]
            ],
            "remove": true
        },
        {
            "type": "waitAsync"
        },
        {
            "type": "animate",
            "name": "sword",
            "loc": [
                3,
                9
            ]
        },
        {
            "type": "animate",
            "name": "hand",
            "loc": [
                3,
                9
            ],
            "async": true
        },
        {
            "type": "hide",
            "loc": [
                [
                    3,
                    9
                ]
            ],
            "remove": true
        },
        {
            "type": "waitAsync"
        },
        {
            "type": "setHeroIcon",
            "name": "bear.png"
        },
        {
            "type": "animate",
            "name": "sword",
            "loc": [
                4,
                10
            ]
        },
        {
            "type": "animate",
            "name": "hand",
            "loc": [
                4,
                10
            ],
            "async": true
        },
        {
            "type": "hide",
            "loc": [
                [
                    4,
                    10
                ]
            ],
            "remove": true
        },
        {
            "type": "waitAsync"
        },
        "\t[陆真义,wizard]唉…\n我还是没能…",
        {
            "type": "animate",
            "name": "yongchang",
            "loc": [
                7,
                8
            ],
            "async": true
        },
        "\t[傅教守,man]天圆地方，律令九章。吾今封印，万妖…",
        {
            "type": "waitAsync"
        },
        {
            "type": "jumpHero",
            "loc": [
                6,
                10
            ],
            "time": 250
        },
        {
            "type": "moveHero",
            "steps": [
                "up:0"
            ]
        },
        "\t[神人]\\c[30]\\d\\e\\r[#ff1a1a]你们才是妖！",
        {
            "type": "animate",
            "name": "sword",
            "loc": [
                5,
                8
            ],
            "async": true
        },
        {
            "type": "animate",
            "name": "sword",
            "loc": [
                7,
                8
            ],
            "async": true
        },
        {
            "type": "waitAsync"
        },
        {
            "type": "animate",
            "name": "hand",
            "loc": [
                5,
                8
            ],
            "async": true
        },
        {
            "type": "animate",
            "name": "hand",
            "loc": [
                7,
                8
            ],
            "async": true
        },
        {
            "type": "hide",
            "loc": [
                [
                    5,
                    8
                ]
            ],
            "remove": true,
            "async": true
        },
        {
            "type": "hide",
            "loc": [
                [
                    7,
                    8
                ]
            ],
            "remove": true,
            "async": true
        },
        {
            "type": "waitAsync"
        },
        {
            "type": "setCurtain",
            "color": [
                0,
                0,
                0,
                1
            ],
            "time": 1000,
            "keep": true
        },
        {
            "type": "insert",
            "name": "第一章切换到第二章中间的数字操作"
        },
        "\t[作者,holoVIPNut]第一章   \n神人出世\n完",
        {
            "type": "sleep",
            "time": 500
        },
        {
            "type": "setCurtain",
            "time": 2000,
            "async": true
        },
        {
            "type": "vibrate",
            "direction": "diagonal1",
            "time": 2000,
            "speed": 1,
            "power": 5,
            "async": true
        },
        {
            "type": "waitAsync"
        },
        "\t[神人]师父？师兄？\n傅先生？大家？",
        "\t[神人]我到底……做了什么……",
        "第一章结束，获得 \\i[exp]+20 ！",
        {
            "type": "setValue",
            "name": "status:exp",
            "operator": "+=",
            "value": "20"
        }
    ],
    "eachArrive": [],
    "parallelDo": "",
    "events": {
        "5,2": {
            "trigger": null,
            "enable": false,
            "noPass": null,
            "displayDamage": true,
            "opacity": 1,
            "filter": {
                "blur": 0,
                "hue": 0,
                "grayscale": 0,
                "invert": false,
                "shadow": 0
            },
            "data": [
                "\t[神人]我犯了很大的错……\n现在不能在城里抛头露面了。"
            ]
        }
    },
    "changeFloor": {
        "0,10": {
            "floorId": "MH9",
            "loc": [
                6,
                5
            ]
        }
    },
    "beforeBattle": {},
    "afterBattle": {},
    "afterGetItem": {},
    "afterOpenDoor": {},
    "autoEvent": {},
    "cannotMove": {},
    "cannotMoveIn": {},
    "map": [
    [110016,110017,110019,110017,110017,110022,110017,110017,110019,110017,110018],
    [110024,110025,110027,110025,110025,110030,110025,110025,110027,110025,110026],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,110197],
    [  0,  0,  0,100188,110194,  0,110195,110180,  0,  0,  0],
    [  0,  0,110179,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,110001,  0,110179,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,128,  0,  0,  0,  0,  0,  0,  0,110199,  0],
    [  0,  0,  0,  0,  0,125,  0,121,  0,  0,  0],
    [  0,  0,  0,128,  0,  0,  0,  0,  0,  0,  0],
    [10290,10298,  0,  0,128,  0,  0,  0,  0,  0,110231]
],
    "bgmap": [
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,110001,110001,110001,110001,110001,110001,110001,  0,  0],
    [  0,  0,110001,110001,110001,110001,110001,110001,110001,  0,  0],
    [  0,  0,110001,110001,110001,110001,110001,110001,110001,  0,  0],
    [  0,  0,110001,110001,110001,110001,110001,110001,110001,  0,  0],
    [  0,  0,110001,110001,110001,110001,110001,110001,110001,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0]
],
    "fgmap": [
    [  0,40327,  0,110047,110226,  0,110227,110046,  0,40327,  0],
    [  0,40335,  0,110055,  0,  0,  0,110054,  0,40335,110189],
    [130102,  0,  0,  0,110186,  0,110187,  0,  0,  0,  0],
    [130110,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,120222,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,120230,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,110228,110229,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,110236,110237,  0]
],
    "upFloor": [
        5,
        2
    ],
    "downFloor": [
        0,
        10
    ],
    "flyPoint": [
        5,
        2
    ]
}