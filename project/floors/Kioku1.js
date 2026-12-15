main.floors.Kioku1=
{
    "floorId": "Kioku1",
    "title": "武馆\n（回忆）",
    "name": "武馆",
    "width": 8,
    "height": 8,
    "canFlyTo": false,
    "canFlyFrom": false,
    "canUseQuickShop": false,
    "cannotViewMap": true,
    "images": [],
    "ratio": 1,
    "defaultGround": "X130009",
    "firstArrive": [
        {
            "type": "setCurtain",
            "time": 0
        },
        "\t[陆真义,wizard]端云！你除了给门派惹事，还会干什么？",
        "\t[陆真义,wizard]那算命先生碍着你什么了？与你有仇？",
        "\t[神人]可师父，算命都是假的！妖言惑众，都是妖派——",
        "\t[陆真义,wizard]妖什么妖！我看你才最会作妖。",
        "\t[陆真义,wizard]人家算命，是人家的行当，有人家的行会行规。\n我们习武的，与人井水不犯河水。",
        "\t[陆真义,wizard]算命若是假的，朝廷为何不禁？郡里为何不禁？\n天下那么多人，偏你一个看不顺眼？",
        "\t[陆真义,wizard]别再给为师添麻烦！在城里大打出手也就罢了，还报上我的名号——\n你不是在外自称什么“神人”吗？怎么事情闹大了，就想起为师了？",
        "\t[陆真义,wizard]回头官府里递上一句“侠以武犯禁”，你让为师如何分说？",
        "\t[陆真义,wizard]端云啊，当年你娘把你托付给我……",
        "\t[神人]是，是，师父教训得是。",
        "\t[神人]（……可那算命的，分明就是妖派。）",
        "\t[陆真义,wizard]你说什么？",
        "\t[神人]……没什么。弟子告退！",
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
            "type": "comment",
            "text": "【隐藏切层音效】\n原理：changeFloor 内部会同步调用 _changeFloor_playSound() 播放「上下楼」音效，无法用事件参数关闭。\n所以在切层前把 core.musicStatus.soundStatus 置为 false，让 core.playSound 直接 return，只跳过这一次切层音效；\n切层结束（changeFloor 的回调执行完）后再还原成原来的值。\nsoundStatus 仅控制音效 SE，不影响 BGM；还原用原值，玩家本来就关了音效时不会被强制打开。"
        },
        {
            "type": "function",
            "function": "function(){\ncore.__tmpSoundStatus = core.musicStatus.soundStatus;\ncore.musicStatus.soundStatus = false;\n}"
        },
        {
            "type": "changeFloor",
            "floorId": "Dormitory",
            "loc": [
                8,
                4
            ],
            "direction": "up",
            "time": 0
        },
        {
            "type": "function",
            "function": "function(){\nif (core.__tmpSoundStatus != null) core.musicStatus.soundStatus = core.__tmpSoundStatus;\ncore.__tmpSoundStatus = null;\n}"
        },
        {
            "type": "setCurtain",
            "time": 1000
        },
        "\t[神人]……陆师父，也不理解我。",
        "\t[神人]娘，我小时候你说，这世上的人虽然都是两只眼睛一张嘴…",
        "\t[神人]但也有人面妖心的坏人，让我不要受他们的当。\n你说，“娘就是受了坏人的骗”。",
        "\t[神人]——所以我发誓，要斩尽这世上一切妖魔。",
        "\t[神人]这是惹事吗？这是作妖吗？",
        "\t[玩偶,teddyBear]…",
        "\t[神人]娘啊！我有错吗？",
        "\t[玩偶,teddyBear]…",
        "\t[玩偶,teddyBear]……",
        {
            "type": "setCurtain",
            "color": [
                0,
                0,
                0,
                1
            ],
            "time": 1500,
            "keep": true
        },
        "（第二天）",
        {
            "type": "hide",
            "loc": [
                [
                    6,
                    4
                ]
            ],
            "floorId": "Dormitory",
            "remove": true
        },
        {
            "type": "moveHero",
            "steps": [
                "left:2"
            ]
        },
        {
            "type": "setCurtain",
            "time": 1000
        },
        {
            "type": "showStatusBar"
        },
        {
            "type": "autoSave"
        },
        "\t[神人]（先去市集买一双能穿的鞋子吧）"
    ],
    "eachArrive": [],
    "parallelDo": "",
    "events": {},
    "changeFloor": {},
    "beforeBattle": {},
    "afterBattle": {},
    "afterGetItem": {},
    "afterOpenDoor": {},
    "autoEvent": {},
    "cannotMove": {},
    "cannotMoveIn": {},
    "map": [
    [110016,110017,110017,110017,110017,110017,110017,110018],
    [110024,110025,110025,110025,110025,110025,140046,110026],
    [50060,  0,  0,  0,  0,  0,130100,130101],
    [50060,  0,  0,  0,  0,125,  0,150181],
    [  0,  0,150144,  0,150144,  0,150144,  0],
    [  0,  0,150152,  0,150152,  0,150152,  0],
    [  0,  0,150160,  0,150160,  0,150160,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0]
],
    "bgmap": [
    [  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,110025,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,  0,  0]
],
    "fgmap": [
    [  0,150164,  0,150161,150162,  0,140038,  0],
    [  0,  0,  0,140145,140146,  0,130092,130093],
    [  0,  0,  0,  0,  0,  0,130100,150173],
    [  0,  0,  0,  0,  0,  0,  0,150181],
    [  0,  0,  0,  0,  0,  0,  0,  0],
    [  0,  0,  0,  0,  0,  0,130157,  0],
    [130119,  0,  0,  0,  0,  0,  0,  0],
    [130127,  0,  0,  0,  0,  0,  0,  0]
]
}