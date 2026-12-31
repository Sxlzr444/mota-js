main.floors.MH11=
{
    "floorId": "MH11",
    "title": "下水道 11 层",
    "name": "下水道 11 层",
    "width": 13,
    "height": 13,
    "canFlyTo": true,
    "canFlyFrom": true,
    "canUseQuickShop": true,
    "cannotViewMap": false,
    "images": [],
    "ratio": 1.5,
    "defaultGround": "ground",
    "firstArrive": [],
    "eachArrive": [],
    "parallelDo": "",
    "events": {
        "6,8": [
            "（牌子顶端单书一个大“禁”字，\n下面跟着“机括已坏 勿入”几个黑字。）",
            "（牌子中央是左右两图：右图一人抬腿踹门，腿上被朱笔画了个大叉；左图门闭锁闩，只留那人困在里面拍门。）"
        ],
        "6,10": {
            "trigger": "action",
            "data": [
                {
                    "type": "if",
                    "condition": "flag:MH11_ironGate610 === 0 && status:x === 6 && status:y === 11",
                    "true": [
                        {
                            "type": "setValue",
                            "name": "flag:MH11_ironGate610",
                            "value": "1"
                        },
                        {
                            "type": "openDoor",
                            "loc": [
                                6,
                                10
                            ]
                        }
                    ]
                }
            ]
        },
        "6,9": [
            {
                "type": "if",
                "condition": "((flag:MH11_ironGate610 === 1 )&&( status:direction === 'up'))",
                "true": [
                    {
                        "type": "setValue",
                        "name": "flag:MH11_ironGate610",
                        "value": "2"
                    },
                    {
                        "type": "closeDoor",
                        "id": "steelDoor",
                        "loc": [
                            6,
                            10
                        ]
                    },
                    {
                        "type": "hide",
                        "loc": [
                            [
                                6,
                                11
                            ]
                        ],
                        "remove": true
                    },
                    {
                        "type": "hide",
                        "loc": [
                            [
                                6,
                                9
                            ]
                        ],
                        "remove": true
                    }
                ]
            }
        ],
        "6,11": [
            {
                "type": "if",
                "condition": "((flag:MH11_ironGate610 === 1 )&&( status:direction === 'down'))",
                "true": [
                    {
                        "type": "setValue",
                        "name": "flag:MH11_ironGate610",
                        "value": "2"
                    },
                    {
                        "type": "closeDoor",
                        "id": "steelDoor",
                        "loc": [
                            6,
                            10
                        ]
                    },
                    {
                        "type": "hide",
                        "loc": [
                            [
                                6,
                                11
                            ]
                        ],
                        "remove": true
                    },
                    {
                        "type": "hide",
                        "loc": [
                            [
                                6,
                                9
                            ]
                        ],
                        "remove": true
                    }
                ]
            }
        ]
    },
    "changeFloor": {
        "5,0": {
            "floorId": "MH10",
            "loc": [
                5,
                12
            ]
        },
        "0,11": {
            "floorId": "MH12",
            "loc": [
                12,
                11
            ]
        }
    },
    "beforeBattle": {},
    "afterBattle": {},
    "afterGetItem": {
        "5,9": [
            {
                "type": "if",
                "condition": "core.enemyExists(6,7)",
                "true": [
                    {
                        "type": "move",
                        "loc": [
                            6,
                            7
                        ],
                        "time": 180,
                        "keep": true,
                        "steps": [
                            "left:1"
                        ]
                    },
                    {
                        "type": "move",
                        "loc": [
                            5,
                            7
                        ],
                        "time": 180,
                        "keep": true,
                        "steps": [
                            "down:1"
                        ]
                    },
                    "\t[神人]糟了！动静闹得忒大，把妖物给引来了！"
                ]
            }
        ]
    },
    "afterOpenDoor": {},
    "autoEvent": {
        "10,10": {
            "0": {
                "condition": "!(core.enemyExists(9,9)||core.enemyExists(11,9))",
                "currentFloor": true,
                "priority": 0,
                "delayExecute": false,
                "multiExecute": false,
                "data": [
                    {
                        "type": "openDoor"
                    }
                ]
            },
            "1": null
        }
    },
    "cannotMove": {},
    "cannotMoveIn": {},
    "map": [
    [  2,  2,  2,  2,  2, 91, 16, 16, 16, 16, 16, 16, 16],
    [  2, 21,100100,  0,  2,  0, 16, 16, 16, 16, 16, 16, 16],
    [  2,353,  0,271, 81,  0, 16, 16, 16, 23, 22, 16, 16],
    [  2,  0,  0, 32,  2, 31,  0, 16, 16,  0,  0, 16,  2],
    [  2,  2, 81,  2,  2,  0,170010,  0,  0,50061,224, 16,  2],
    [  2,  0,  0,  0,  2,  0,  0,206,  0,  0,  0, 16,  2],
    [  2, 28,206, 31,  2,277,  2,  2,  2, 81,  2,  2,  2],
    [  2,  2, 81,  2,  2,  0,207,  2,  2,  0,  0,103,  2],
    [  2,  0,  0,216, 82,  0,129, 21,  2,  0,50060,  0,  2],
    [  2,344,  0, 31,  2, 30,  0, 21,  2,353,  0,353,  2],
    [  2,  2,216,  2,  2,  2, 86,  2,  2,  2, 85,  2, 16],
    [ 92,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,170011, 16],
    [  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2, 16, 16]
],
    "bgmap": [

],
    "fgmap": [

],
    "upFloor": [
        5,
        0
    ],
    "flyPoint": [
        5,
        0
    ],
    "downFloor": [
        0,
        11
    ]
}