main.floors.MH6=
{
    "floorId": "MH6",
    "title": "下水道 6 层",
    "name": "下水道 6 层",
    "width": 13,
    "height": 13,
    "canFlyTo": true,
    "canFlyFrom": true,
    "canUseQuickShop": true,
    "cannotViewMap": false,
    "images": [],
    "ratio": 1,
    "defaultGround": "ground",
    "firstArrive": [],
    "eachArrive": [],
    "parallelDo": "",
    "events": {},
    "changeFloor": {
        "10,12": {
            "floorId": "MH5",
            "loc": [
                10,
                0
            ]
        },
        "9,0": {
            "floorId": "MH7",
            "loc": [
                9,
                12
            ]
        }
    },
    "beforeBattle": {},
    "afterBattle": {},
    "afterGetItem": {},
    "afterOpenDoor": {},
    "autoEvent": {
        "2,4": {
            "0": {
                "condition": "!(core.enemyExists(1,3)||core.enemyExists(3,3))",
                "currentFloor": true,
                "priority": 0,
                "delayExecute": false,
                "multiExecute": false,
                "data": [
                    {
                        "type": "openDoor"
                    }
                ]
            }
        }
    },
    "cannotMove": {},
    "cannotMoveIn": {},
    "map": [
    [ 16, 16, 16,  2,  2,  2,  2,  2,  2, 91,  2,  2,  2],
    [ 16, 16, 16,  0,344,  0,  0,  0,  0,250,  0,  0,  2],
    [ 16, 16,  0,  0,  2,  2, 81,  2,  2,  2,  2, 81,  2],
    [ 16,206,  0,207,  2,  0,206,  0,  2, 31,  0,  0,  2],
    [ 16,  2, 85,  2,  2,  0,  0, 27, 82,  0, 30,  0,  2],
    [ 16,  0,  0,  0,  2,217,  0,  0,  2,  0,  0, 31,  2],
    [ 16,  0, 23,  0,  2,  0,344,  0,  2,  2,  2,  2,  2],
    [ 16, 16,170011,  2,  2, 81,  2,  2,  2,  2, 21,  0,  2],
    [ 16,170010, 31,  2,  0,344,  0,217,  0,  2,  0,  0,  2],
    [ 16, 22,  0,  2,  0,  0,  2,  0, 31,  2,  2,217,  2],
    [ 16,  0,206,180135,  0,  2,  2,  0,  2,  2,  0,  0,  2],
    [ 16, 16,  0,355,  0,  0, 81,  0,  0,205,  0,  0,  2],
    [ 16, 16,  2,  2,  2,  2,  2,  2,  2,  2, 93,  2,  2]
],
    "bgmap": [

],
    "fgmap": [

],
    "upFloor": [
        10,
        12
    ],
    "flyPoint": [
        10,
        12
    ],
    "downFloor": [
        9,
        0
    ]
}