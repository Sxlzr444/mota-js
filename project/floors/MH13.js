main.floors.MH13=
{
    "floorId": "MH13",
    "title": "下水道 13 层",
    "name": "下水道 13 层",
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
        "4,2": [
            {
                "type": "if",
                "condition": "flag:MH13_chated",
                "true": [
                    {
                        "type": "exit"
                    }
                ]
            },
            "\t[老人,man]这暗渠里的铁栅门，多半已被巴尔鲁帮动了手脚，少侠务必当心。",
            "\t[老人,man]更糟的是，有几处机关年久失修，早已不受控制。",
            "\t[神人]老儿，此时才说，又有何用？",
            "获得 \\i[exp]+5！",
            {
                "type": "setValue",
                "name": "status:exp",
                "operator": "+=",
                "value": "5"
            },
            {
                "type": "setValue",
                "name": "flag:MH13_chated",
                "value": "1"
            }
        ]
    },
    "changeFloor": {
        "0,2": {
            "floorId": "MH12",
            "loc": [
                12,
                2
            ]
        },
        "12,5": {
            "floorId": "MH14",
            "loc": [
                0,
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
    [  2,  2,  2, 16, 16, 16, 16,  2,  2,  2,  2,  2,  2],
    [  2,  0,  2, 29,  0, 16, 16,10298,353,  0,  0,359,  2],
    [ 92,  0,  0,  0,121, 16, 16, 16,  0,  2,  2,  0,  2],
    [  2,  0,  2,  2,  2, 16, 16, 16,  0,271,  2,271,  2],
    [  2,355,  0, 81, 31,  0,  2,  0,10157,  0,  2,  0,  2],
    [  2,  0,  0,  2,  0, 31,  2, 31,  0,  0,  2,  0, 94],
    [  2,  2,206,  2,  2, 81,  2,353,  2,  2,  2, 81,  2],
    [  2,  0,205,  2, 31,  0,  2,  0,  0,  0,359,  0,  2],
    [  2,  0,  0, 81,  0,  0,204,353,  2,  2,  2, 81,  2],
    [  2,204,  2,  2,216,  2,  2,  0,  2,  0, 31,355,  2],
    [  2,201,  0,  2,  0, 21,  2,  0, 81,207,100095,  0,  2],
    [  2,  0, 31,  2, 21,  0, 81,  0,  2, 32,100103,  0,  2],
    [  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2,  2]
],
    "bgmap": [

],
    "fgmap": [

],
    "upFloor": [
        0,
        2
    ],
    "flyPoint": [
        0,
        2
    ],
    "downFloor": [
        12,
        5
    ]
}