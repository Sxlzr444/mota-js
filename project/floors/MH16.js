main.floors.MH16=
{
    "floorId": "MH16",
    "title": "下水道 16 层",
    "name": "下水道 16 层",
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
    "events": {},
    "changeFloor": {
        "5,12": {
            "floorId": "MH15",
            "loc": [
                5,
                0
            ]
        },
        "6,0": {
            "floorId": "MH17",
            "loc": [
                6,
                12
            ]
        }
    },
    "beforeBattle": {},
    "afterBattle": {},
    "afterGetItem": {
        "3,7": [
            "获得装备：\\i[ashigaruShoe]斥候鞋\n（防御+6，护盾+8，坚韧+10）\n【Q键更换装备】",
            "\t[神人]这鞋穿着跟脚。早知有此好鞋，我又何必去西市白花冤枉钱？",
            "\t[神人]若早省下这笔冤枉钱，我身上便有余钱交那井盖税，哪里有后面那些事端……",
            "\t[神人]（不对，这真是鞋的问题吗……）",
            "\t[神人]（杀死师父的是我，不是少的那十文钱…）",
            {
                "type": "text",
                "text": "\t[神人]\\r[red]\\d（但若没有那妖派雷郡守，没有那妖派奸商！）\\d\\r",
                "code": 1,
                "async": true
            },
            {
                "type": "vibrate",
                "direction": "horizontal",
                "time": 120,
                "speed": 12,
                "power": 5
            },
            {
                "type": "wait"
            },
            {
                "type": "clearTextBox",
                "code": [
                    1
                ]
            },
            "\t[神人]可……",
            "\t[神人]唉，罢了，事已至此，多想无益。好歹这双旧鞋还能寻个收赃的，换回两文铜钱来。"
        ]
    },
    "afterOpenDoor": {},
    "autoEvent": {},
    "cannotMove": {},
    "cannotMoveIn": {},
    "map": [
    [  2,  2,  2,  2,  2,  2, 91,  2,  2,  2, 16, 16, 16],
    [  2, 31,  2,  0, 28,  2,  0,  2, 21,  0,206, 16, 16],
    [  2,  0,360,  0,  0,  2,224,  2,  2,  2,  0,170010, 16],
    [  2, 32,  0,  2, 27,  2,  0, 81,204,  0,216,  0,  2],
    [  2,  2, 81,  2,  2,  2,277,  2,  2,  2, 81,  2,  2],
    [  2,  0,  0, 32,  0,  0,  0,  0,  0, 30,  0,  0,  2],
    [  2,  2,  2,  2,  2,360,  2,  2, 81,  2,  2, 81,  2],
    [  2, 31,  0,361,  0,  0,204,  0,271,  2,  0, 31,  2],
    [ 16,  0, 21,  0,  2,  0,  2,  2,  0,  2, 21,  0,  2],
    [ 16, 16,204,  2,  2,  2,  2,359,  0,  2,  0,  2,  2],
    [ 16, 16,  0,206, 82,  0,  2,  0,  2,  2,359,  0,  2],
    [ 16, 16,  0,  0,  2,  0,  2, 31,  0,216,  0, 27,  2],
    [ 16, 16, 16, 16,  2, 93,  2,  2,  2,  2,  2,  2,  2]
],
    "bgmap": [

],
    "fgmap": [

],
    "upFloor": [
        6,
        0
    ],
    "downFloor": [
        5,
        12
    ],
    "flyPoint": [
        5,
        12
    ]
}