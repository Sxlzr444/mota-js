main.floors.MH17=
{
    "floorId": "MH17",
    "title": "下水道 17 层",
    "name": "下水道 17 层",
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
            {
                "type": "autoSave"
            },
            "本区测试结束，已自动存档！",
            "点击水晶提交测试成绩，感谢测试！",
            {
                "type": "hide",
                "remove": true
            }
        ],
        "6,7": [
            {
                "type": "win",
                "reason": "感谢三区测试！",
                "noexit": 1
            }
        ],
        "6,6": [
            {
                "type": "win",
                "reason": "感谢三区测试！",
                "noexit": 1
            }
        ]
    },
    "changeFloor": {
        "6,12": {
            "floorId": "MH16",
            "loc": [
                6,
                0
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
    [  2,  2,  2,  2,  2,  2, 91,  2,  2,  2,  2,  2,  2],
    [  2,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  2],
    [  2,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  2],
    [  2,  2,  2,  2,  2,  2, 85,  2,  2,  2,  2,  2,  2],
    [  2,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  2],
    [  2,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  2],
    [  2,  0,  0,  0,  0,  0,101,  0,  0,  0,  0,  0,  2],
    [  2,  0,  0,  0,  0,  0,102,  0,  0,  0,  0,  0,  2],
    [  2,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  2],
    [  2,  2,  2,  2,  2,  2, 83,  2,  2,  2,  2,  2,  2],
    [  2,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  2],
    [  2,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  2],
    [  2,  2,  2,  2,  2,  2, 93,  2,  2,  2,  2,  2,  2]
],
    "bgmap": [

],
    "fgmap": [

],
    "downFloor": [
        6,
        12
    ],
    "flyPoint": [
        6,
        12
    ],
    "upFloor": [
        6,
        0
    ]
}