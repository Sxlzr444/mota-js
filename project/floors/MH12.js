main.floors.MH12=
{
    "floorId": "MH12",
    "title": "下水道 12 层",
    "name": "下水道 12 层",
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
        "6,9": [
            "\t[巴尔鲁斥候,scout826]报——城中生变！",
            "\t[巴尔鲁斥候,scout826]陆家武馆内忽有熊妖作祟，陆真义与数名弟子、访客尽遭毒手！",
            "\t[巴尔鲁斥候,scout826]（发现主角）有人闯入！",
            "\t[巴尔鲁斥候,scout826]快将此人拿下，莫教他走了！",
            {
                "type": "closeDoor",
                "id": "specialDoor",
                "loc": [
                    6,
                    10
                ]
            },
            {
                "type": "closeDoor",
                "id": "specialDoor",
                "loc": [
                    6,
                    5
                ]
            },
            {
                "type": "move",
                "loc": [
                    5,
                    6
                ],
                "time": 100,
                "keep": true,
                "async": true,
                "steps": [
                    "down:3"
                ]
            },
            {
                "type": "move",
                "loc": [
                    7,
                    6
                ],
                "time": 100,
                "keep": true,
                "async": true,
                "steps": [
                    "down:3"
                ]
            },
            {
                "type": "sleep",
                "time": 100
            },
            {
                "type": "move",
                "loc": [
                    4,
                    6
                ],
                "time": 100,
                "keep": true,
                "async": true,
                "steps": [
                    "down:2",
                    "right:1"
                ]
            },
            {
                "type": "move",
                "loc": [
                    8,
                    6
                ],
                "time": 100,
                "keep": true,
                "async": true,
                "steps": [
                    "down:2",
                    "left:1"
                ]
            },
            {
                "type": "waitAsync"
            },
            {
                "type": "setValue",
                "name": "flag:MH12_surrounded",
                "value": "1"
            },
            {
                "type": "hide",
                "remove": true
            }
        ]
    },
    "changeFloor": {
        "12,11": {
            "floorId": "MH11",
            "loc": [
                0,
                11
            ]
        },
        "12,2": {
            "floorId": "MH13",
            "loc": [
                0,
                2
            ]
        }
    },
    "beforeBattle": {},
    "afterBattle": {},
    "afterGetItem": {},
    "afterOpenDoor": {},
    "autoEvent": {
        "6,9": {
            "0": {
                "condition": "(flag:MH12_surrounded === 1) && !(core.enemyExists(6,8)||core.enemyExists(5,9)||core.enemyExists(7,9)||core.enemyExists(5,8)||core.enemyExists(7,8))",
                "currentFloor": true,
                "priority": 0,
                "delayExecute": false,
                "multiExecute": false,
                "data": [
                    {
                        "type": "openDoor",
                        "loc": [
                            6,
                            10
                        ]
                    },
                    {
                        "type": "openDoor",
                        "loc": [
                            6,
                            5
                        ]
                    }
                ]
            },
            "1": null
        }
    },
    "cannotMove": {},
    "cannotMoveIn": {},
    "map": [
    [  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2],
    [  2,  0,  0,205,  0,  0, 81, 81,205, 81,  0, 31,  2],
    [  2,271,  2,  2,  0,  2,  2,  2,  0,  2,353,  0, 94],
    [  2,  0,  0,  2,  0,10292,  0,  2,  0,  2,  0,  2,  2],
    [  2, 27,  0, 82,  0,  0,  0,271,  0,  0,359,  0,  2],
    [  2,  0, 28,  2,  2,  2,  0,  2,  2,  2,  0, 32,  2],
    [  2,  2,  2,  2,353,353,  0,359,353,  2,  2,  2,  2],
    [  2,  0, 22,  2,  0,  0,  0,  0,  0,  2,  0, 31,  2],
    [  2,206,  0,  2,  0,  0,359,  0,  0,  2, 32,  0,  2],
    [  2,  0,10297,  2,120217,  0,  0,  0,120218,  2,  0, 32,  2],
    [  2, 81,  2,  2,  2,  2, 81,  2,  2,  2,  2, 82,  2],
    [  2, 81,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0, 94],
    [  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2]
],
    "bgmap": [

],
    "fgmap": [
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,103,  0,  0,  0,103,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,103,  0,  0,  0,  0,  0,103,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0]
],
    "upFloor": [
        12,
        11
    ],
    "flyPoint": [
        12,
        11
    ],
    "downFloor": [
        12,
        2
    ]
}