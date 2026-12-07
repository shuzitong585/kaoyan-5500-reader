// U25 · 5500 词｜原创示范单元（M-A-25：正文为原创撰写，非真题原文，不与任何考研阅读篇目对应）
// 由阶段 2 内容资产转换（U25_内容数据_V1.0.json）；字段骨架沿用 u17.js–u24.js（22 顶层键）。
// 阶段 3 补齐件（待人工终审）：段落对照译文 / 学习目标 / 搭配片段 / 阅读题重试引导。
// 扩展义为空字符串表示「本层无内容」，渲染层不输出占位文字。
// 隔离副本内测件：尚未正式登记，正式项目未包含本文件。
window.UnitRegistry.register({
  "id": "U25",
  "status": "official",
  "sequence": 25,
  "totalUnits": 112,
  "series": "考研核心2900词｜仿真语境记单词",
  "title": "The Going Stick",
  "subtitle": "高频实词 · 原创示范单元 U25",
  "stage": "原创示范｜阅读证据（M-A）",
  "newWordCount": 25,
  "storage": {
    "namespace": "kaoyan5500:U25",
    "version": "V0.1",
    "resetOnFirstVersion": true
  },
  "tier": "D",
  "anchorArticle": null,
  "examSource": {
    "materialClass": "M-A",
    "sourceType": "original",
    "sourceRef": null,
    "bodyMatchStatus": "not_applicable",
    "rightsStatus": "self_authored",
    "displayPermission": "allowed_with_label",
    "kicker": "CONTEXT EVIDENCE",
    "title": "材料应用",
    "summary": "4 题 · 用本篇材料作答并对照评分要点",
    "intro": "用本篇材料里的出现证据，<br>先写出你的判断，再对照参考答案。",
    "note": "本篇正文为原创示范材料，非真题原文；词频与词形统计来自 2005–2025 英语一阅读语料。",
    "verifiedAt": "2026-10-22",
    "reviewStatus": "pending_human_review"
  },
  "goals": [
    "在「雨后的赛马场与运动场共用同一片内场」的叙事里掌握 25 个高频词，分清 key 的「关键」义、scale 的「规模」义、bar 的「禁止」义与 feature 的「特点」义",
    "读懂六段叙事的证据线：雨量记录、土壤含水读数、雷达测绘剖面与检查组两页报告，学会用可查数据而不是判断天气的口气支撑结论",
    "区分「天气例外」与「工程失效」——proper survey 与 going stick 的读数，能说清一场暴雨能解释什么、解释不了什么"
  ],
  "paragraphs": [
    {
      "id": "p1",
      "title": "The Fourth Bend",
      "en": "The storm crossed Wren's Hill on the second Sunday of January and was gone by morning, leaving the infield under water from the fourth bend to the stands. Ada Prynne, clerk of the course in her first season, walked it at first light with a going stick and a notebook. The key question was not how much rain had fallen but where it had gone. In an ordinary year the field drank a night's rain by noon; this water had not moved in two days, and the ditch that carried it to the brook was not running at all.\n\nThe management company had an answer before anyone asked for one. Fennick Racing, which held the lease, sent a note to say that the storm had been exceptional and that the ground would recover by itself. On the Tuesday the inspectorate wrote: a panel would come on the twenty-sixth, and until it had reported, the course held no permission to race. The first fixture stood on the fourteenth of February.",
      "cn": "一月第二个星期天，风暴掠过雷恩山，天亮前就走了，把内场从第四个弯道到看台一段泡在水里。第一季当赛场管事的艾达·普林，天一亮就带着测地棒和笔记本走了一圈。关键问题不是下了多少雨，而是水去了哪里。寻常年份，这片场地到中午就能把一夜的雨喝干；这一次，水两天没动，而通向小河的那条沟根本不流。\n\n管理公司比谁都先有答案。持租约的芬尼克赛马公司发来一份说明：这场风暴属异常天气，地面会自行恢复。星期二，检查署来信：检查组将于二十六日到场；在检查组提交报告之前，本场没有举办赛事的许可。首场赛事定在二月十四日。"
    },
    {
      "id": "p2",
      "title": "A Proper Survey",
      "en": "The panel's chair was Marcus Webb, who had inspected forty courses and trusted records more than opinions. His letter had asked for two things, a plan of the ground and a statement of what it was made of, and Ada had neither. She had a rainfall log, six seasons of going readings and a file of photographs, none of which answered the question he had actually put.\n\nProfessor Ruth Ellery came up from the agricultural college on the Thursday with two students and a ground-penetrating radar. A proper survey, she said, means measuring before explaining, and it has to be done in weather you would rather not stand in. They took a range of readings across the infield, from four to twenty-two on the moisture index, and repeated each one a metre to the side. By four o'clock the printout had begun to reveal a line under the fourth bend, straight as a ruler, where the ground was wetter at every depth.\n\n'That is not rain,' she said. 'That is a drain.'",
      "cn": "检查组的主席是马库斯·韦布，查过四十个赛场，信记录胜过信意见。他的信要两样东西：一张场地图，一份说明这片地由什么构成；艾达两样都没有。她有雨量记录、六个赛季的场地读数、一夹照片，没有一样能回答他真正提出的问题。\n\n星期四，农业学院的露丝·埃勒里教授带着两名学生和一台探地雷达上来。她说，正规的勘测是先测量、后解释，而且得在你不愿意站的那种天气里做。他们在内场取了一系列读数，含水指数从四到二十二，每一点都往旁边一米再测一遍。到四点，打印图开始显出一条线，就在第四个弯道底下，笔直得像用尺画的，那下面的土每一层都更湿。\n\n「那不是雨，」她说，「那是排水管。」"
    },
    {
      "id": "p3",
      "title": "Fifty-two Thousand",
      "en": "The next question was money, and there was no reward in the answer. The culvert under the field had been laid in 1936 and had collapsed along nine metres; the repair meant opening the field, rebuilding the drain and putting the ground back — on a scale nobody at the course had costed, fifty-two thousand pounds and eleven weeks.\n\nFennick Racing would not fund it. The lease put land drainage on the landlord, and the landlord was Ewan Bly, who kept a small stud beside the course and had no cash either. What he had was two yearlings, a colt and a filly, due at the January sale. 'Sell them,' Ada said. 'Sell the pair and lend the course the money.' Bly looked at the flooded field for a while and said he would think about it. The sale was ten days away, which was either very good timing or very bad.\n\nThe gauge in the brook had begun to signal something else as well: the flow had fallen by half since Monday, which meant that the spring was going into the ground rather than out of it.",
      "cn": "下一个问题是钱，而答案里没有一点回报。场地下那条涵洞是 1936 年铺的，已经塌了九米；修它意味着挖开场地面、重砌排水、再把地复原——那个规模，赛场里没人算过价：五万二千英镑，十一周。\n\n芬尼克赛马公司不出这笔钱。租约把土地排水归给地主，地主是埃文·布莱——他在赛场边上有个小马场，同样没有现钱。他手上是两匹周岁马，一公一母，正等着一月拍卖会。「卖了它们，」艾达说，「卖这一对，把钱借给赛场。」布莱望着泡水的场地看了一会儿，说他要想想。拍卖会十天之后开，这时机要么很好，要么很糟。\n\n小河上的水尺也开始显出另一件事：流量从星期一起掉了一半——这意味着泉水在往地里走，而不是往外冒。"
    },
    {
      "id": "p4",
      "title": "The Same Field",
      "en": "The site had been a racecourse since 1908 and a sports field for longer than that. Three clubs used the infield — football in winter, cricket in summer, athletics on the flat — and the lease required the course to keep it fit for all three. In a normal January the sports field usually drained within a day of rain, which was why nobody had ever paid for a survey. The clubs had fixtures of their own, booked years ahead, and the football secretary had already rung twice about the state of the goalmouths.\n\nThe seed mix was part of the problem. The variety sown after the war was a rye grass bred for wear, not for water, and its roots had packed the top four inches into a mat. Water sat on the mat, found the broken culvert and went nowhere. Ada had walked that field in every kind of weather for six seasons and had never once thought of it as a piece of engineering. 'Nothing wrong with the grass,' the professor said. 'It is doing exactly what it was bred to do.' The fault was under it.",
      "cn": "这块场地从 1908 年起就是赛马场，作为运动场的历史还要更久。三家俱乐部共用内场——冬天踢足球、夏天打板球、平地上练田径——租约要求赛场把地养得三家都能用。正常的正月里，运动场通常一场雨一天就排干，所以从来没人花钱做过勘测。俱乐部各有赛程，多年前就订好了，足球俱乐部的秘书已经为球门区的地况打过两次电话。\n\n草种也是问题的一部分。战后播下的那个品种是育来抗踩踏的黑麦草，不是抗水的，根系把上面四英寸压成了一层毡。水停在毡上，找到破了的涵洞，然后哪儿也去不了。艾达在这片场地上走过六个赛季的每一种天气，从没把它当成一件工程来想。「草没有错，」教授说，「它正做着当初被培育出来要做的事。」错在草底下。"
    },
    {
      "id": "p5",
      "title": "Two Pages",
      "en": "The panel met on the twenty-sixth in the weighing room, with the drawings on the table. Hilary Fennick, who ran the management company, acknowledged the culvert before Webb could ask about it, which Ada had not expected and which changed the temperature of the room. The company would fund half the repair; Bly's yearlings would cover the rest. The colt was out of a mare whose ancestors had run at Wren's Hill for four generations, and Bly had bred him himself.\n\nWebb's report ran to two pages. The course would race, but the panel could have decided otherwise, and it said so: it had the power to bar a course whose ground could not be certified, and it had come close. Permission was granted from the seventh of March, for four fixtures instead of seven, and the three clubs were barred from the infield until the new drain had been tested.\n\nThe colt had been born in April, in the low barn behind the stud, and he was sold a week later for thirty-four thousand pounds, which paid for the culvert and left enough for the seed.",
      "cn": "二十六日，检查组在过磅室开会，图纸摊在桌上。管理公司的希拉里·芬尼克在韦布开口之前就承认了涵洞的事——艾达没有料到，而这一句改变了屋里的温度。公司出一半修理费；布莱的两匹周岁马补上其余。那匹小公马的母亲，往上四代的祖先都在这片山上跑过；马是布莱自己配的。\n\n韦布的报告只有两页。赛场可以办赛，但检查组本来可以作相反的决定，报告里也这么写了：它有权禁止一个地面无法认证的赛场办赛，而这一次离那一步很近。许可是从三月七日起，四场赛事，而不是七场；三家俱乐部在新排水管测试合格之前，被禁止进入内场。\n\n那匹小公马四月出生在馬房后头的矮棚里，一周后以三万四千英镑卖出——正好付清涵洞，还剩下买草籽的钱。"
    },
    {
      "id": "p6",
      "title": "The Going Stick",
      "en": "The first fixture was run on soft ground that made no sound under the hoof, and soft ground became the feature of the season: every meeting was read with the stick before a horse was declared. Gerald Rook, head of grounds for thirty-one years, called that sound the best there is, and retired in April. Ada kept his going stick on the shelf behind the weighing-room door and used it every morning, logging the readings in the book the panel had asked for.\n\nFennick still insisted that the storm had been exceptional, and perhaps it had been; the point, as the professor observed at the inquiry, was that a course cannot be run on the assumption that the worst weather is the only weather. The hatch at the fourth bend had the date painted on it in white, which was Rook's idea and, Ada thought, the best thing to come out of the year.\n\nIn May the three clubs came back to the infield. The football pitch stayed soft through the centre for a fortnight, and then it was not.",
      "cn": "首场赛事在软地上跑完，马蹄落地没有声音；软地成了这个赛季的特点：每一场赛前，都要先用测地棒读一遍地，才报马出赛。管了三十一年场地的杰拉尔德·鲁克说，那是世界上最好听的声音；他四月退休。艾达把他那根测地棒放在过磅室门后的架子上，每天早上都用，把读数记进检查组要的那本册子里。\n\n芬尼克仍然坚持那场风暴属于异常，也许它确实是；但正如教授在听证会上指出的，问题在于：一个赛场不能建立在「最坏的天气是唯一的天气」这个假设上。第四个弯道那口检修盖用白漆写上了日期——那是鲁克的主意，艾达觉得，那是这一年里最好的产物。\n\n五月，三家俱乐部回到内场。足球场中间软了两个星期，然后就不软了。"
    }
  ],
  "vocabulary": [
    {
      "word": "key",
      "pos": "adj./n.",
      "basicMeaning": "关键的；钥匙",
      "contextMeaning": "关键问题不在雨量，而在水的去向（The key question）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "The key question was not how much rain had fallen",
      "contextualExample": "The key question was not how much rain had fallen but where it had gone.",
      "readingNote": "「关键的」：The key question 里 key 作定语，直接压在名词前；not…but… 把「雨量」与「去向」对立起来，是全篇的提问方式。",
      "examTips": "key 作名词＝钥匙／关键（the key to market value，2007-T4）；作形容词＝关键的（key element，2008-T2）；keyboard／keyword 构词；钥匙义语料未命中",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 6 年　·　近10年 2 次　·　首次 2005 / 最近 2024　｜　语料词形：key(6)　｜　编入优先级 P0"
    },
    {
      "word": "management",
      "pos": "n.",
      "basicMeaning": "管理；管理层",
      "contextMeaning": "管理公司先给了答案（The management company）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "The management company had an answer",
      "contextualExample": "The management company had an answer before anyone asked for one.",
      "readingNote": "「管理层」：the management company 指持租约的经营方，是「管理层」而非抽象「管理」；had an answer before anyone asked 写出先有结论、后有问题的顺序。",
      "examTips": "management＝管理层（集体名词，可指人）；management issue＝管理问题（2007-T4）；manage 动词／manager 人；不要与「经营」抽象义混用",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 6 年　·　近10年 2 次　·　首次 2006 / 最近 2022　｜　语料词形：management(6)　｜　编入优先级 P0"
    },
    {
      "word": "panel",
      "pos": "n.",
      "basicMeaning": "专家组；面板",
      "contextMeaning": "检查署派来的检查组（a panel would come）",
      "extendedMeaning": "面板；太阳能板（solar panels，2025-T2）",
      "englishDefinition": "",
      "collocation": "a panel would come on the twenty-sixth",
      "contextualExample": "On the Tuesday the inspectorate wrote: a panel would come on the twenty-sixth, and until it had reported, the course held no permission to race.",
      "readingNote": "「专家组」：a panel would come 的 panel 是受官方委托的评议小组；until it had reported 用过去完成时表「先报告、后放行」的先后。",
      "examTips": "panel＝专家组／评审小组（a panel from the National Academy，2005-T2）；panel 亦指面板、太阳能板（solar panels，2025-T2）；panelist 成员",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 5 篇 / 5 年　·　近10年 2 次　·　首次 2005 / 最近 2025　｜　语料词形：panel(3)；panels(2)；panel's(1)　｜　编入优先级 P0"
    },
    {
      "word": "permission",
      "pos": "n.",
      "basicMeaning": "许可；准许",
      "contextMeaning": "报告未出，本场没有办赛许可（held no permission to race）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "the course held no permission to race",
      "contextualExample": "On the Tuesday the inspectorate wrote: a panel would come on the twenty-sixth, and until it had reported, the course held no permission to race.",
      "readingNote": "「许可」：hold no permission to do 是「不持有……的许可」，比 refuse 更冷；permission 是不可数，靠 to race 补出许可的内容。",
      "examTips": "permission 不可数（不用 a permission，但可用 permissions 表多项批准，2018-T3）；ask permission＝请求许可；without permission＝未经许可（2024-T3）；permit 动词／名词",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 4 篇 / 4 年　·　近10年 2 次　·　首次 2012 / 最近 2024　｜　语料词形：permission(4)；Permission(1)；permissions(1)　｜　编入优先级 P1"
    },
    {
      "word": "professor",
      "pos": "n.",
      "basicMeaning": "教授",
      "contextMeaning": "农业学院的土壤学教授（Professor Ruth Ellery）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "Professor Ruth Ellery came up from the agricultural college",
      "contextualExample": "Professor Ruth Ellery came up from the agricultural college on the Thursday with two students and a ground-penetrating radar.",
      "readingNote": "「教授」：Professor＋姓 是头衔用法，首字母大写且不加冠词；came up from 写出「从学院到山上」的方向。",
      "examTips": "Professor 作头衔置于姓名前（Professor Martin Green，2025-T2）；a professor of＋学科；professors 复数指群体（2014-T4）；不要与 teacher／lecturer 混用",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 6 年　·　近10年 2 次　·　首次 2007 / 最近 2025　｜　语料词形：professor(4)；Professor(1)；professors(1)　｜　编入优先级 P0"
    },
    {
      "word": "proper",
      "pos": "adj.",
      "basicMeaning": "恰当的；正规的；合乎礼节的",
      "contextMeaning": "正规的勘测＝先测量后解释（A proper survey）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "A proper survey, she said, means measuring before explaining",
      "contextualExample": "A proper survey, she said, means measuring before explaining, and it has to be done in weather you would rather not stand in.",
      "readingNote": "「正规的」：A proper survey 指合乎专业规范的勘测，不是「合适的」这种模糊评价；means 后接动名词 measuring 作宾语。",
      "examTips": "proper＝恰当的／正规的（proper investment level，2007-T4；proper functioning，2010-T4）；proper 亦可指「严格意义上的」（proper dentistry，2021-T3）；properly 副词",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 6 年　·　近10年 2 次　·　首次 2005 / 最近 2024　｜　语料词形：proper(6)　｜　编入优先级 P0"
    },
    {
      "word": "range",
      "pos": "n./v.",
      "basicMeaning": "范围；一系列",
      "contextMeaning": "在内场取一系列读数（a range of readings）",
      "extendedMeaning": "（在一定区间内）变动（ranging from…to…，2009-T2）",
      "englishDefinition": "",
      "collocation": "a range of readings across the infield",
      "contextualExample": "They took a range of readings across the infield, from four to twenty-two on the moisture index, and repeated each one a metre to the side.",
      "readingNote": "「一系列」：a range of readings 是「成组、跨区间」的读数；from four to twenty-two 把区间的两端写死。",
      "examTips": "a range of＋复数名词＝一系列（a wide range of pursuits，2007-T1）；range from…to…＝从……到……不等（2009-T2）；range 作名词也可指「射程／山脉」",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 6 年　·　近10年 2 次　·　首次 2007 / 最近 2020　｜　语料词形：range(4)；ranging(2)　｜　编入优先级 P1"
    },
    {
      "word": "reveal",
      "pos": "v.",
      "basicMeaning": "揭示；显露",
      "contextMeaning": "打印图显出一条笔直的线（begun to reveal a line）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "had begun to reveal a line under the fourth bend",
      "contextualExample": "By four o'clock the printout had begun to reveal a line under the fourth bend, straight as a ruler, where the ground was wetter at every depth.",
      "readingNote": "「显露」：reveal 的主语是 printout（物），不是人——数据把看不见的东西显出来；straight as a ruler 是明喻，反证人工而非自然。",
      "examTips": "reveal＝揭示／显示（The 1990 Census revealed that…，2006-T1）；reveal 不接双宾语；reveal 亦可指「透露」（2016-T3）；revelation 名词",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 5 年　·　近10年 2 次　·　首次 2006 / 最近 2018　｜　语料词形：reveal(4)；revealed(2)　｜　编入优先级 P1"
    },
    {
      "word": "reward",
      "pos": "n./v.",
      "basicMeaning": "回报；奖励",
      "contextMeaning": "答案里没有一点回报（no reward in the answer）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "there was no reward in the answer",
      "contextualExample": "The next question was money, and there was no reward in the answer.",
      "readingNote": "「回报」：there was no reward in the answer 用存在句否定「有好处」；reward 在此是经济回报，不是奖章。",
      "examTips": "reward 可数（a reward）也可作动词（reward high achievers，2012-T4）；without monetary reward＝没有金钱回报（2020-T2）；award 指奖项、prize 指奖品",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 5 年　·　近10年 2 次　·　首次 2005 / 最近 2020　｜　语料词形：reward(6)　｜　编入优先级 P1"
    },
    {
      "word": "scale",
      "pos": "n.",
      "basicMeaning": "规模；范围",
      "contextMeaning": "没人算过价的规模（on a scale nobody had costed）",
      "extendedMeaning": "缩减（scale back，2010-T2）；量表（Intelligence Scale，2007-T2）",
      "englishDefinition": "",
      "collocation": "on a scale nobody at the course had costed",
      "contextualExample": "The culvert under the field had been laid in 1936 and had collapsed along nine metres; the repair meant opening the field, rebuilding the drain and putting the ground back — on a scale nobody at the course had costed, fifty-two thousand pounds and eleven weeks.",
      "readingNote": "「规模」：on a scale＋定语，把工程体量量化到钱与周数；破折号后的数字是对 scale 的具体换算。",
      "examTips": "on a…scale＝以……规模（industrial scale，2015-T4）；scale back＝缩减（2010-T2）；量表义见 the Stanford-Binet Intelligence Scale（2007-T2）；scale 亦可指「刻度」",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 7 篇 / 6 年　·　近10年 2 次　·　首次 2007 / 最近 2025　｜　语料词形：scale(4)；Scale(1)；Scales(1)　｜　编入优先级 P0"
    },
    {
      "word": "sell",
      "pos": "v.",
      "basicMeaning": "卖；销售",
      "contextMeaning": "卖掉这对周岁马换修理费（Sell the pair）",
      "extendedMeaning": "卖点（selling point，2013-T2）",
      "englishDefinition": "",
      "collocation": "Sell the pair and lend the course the money",
      "contextualExample": "'Sell them,' Ada said. 'Sell the pair and lend the course the money.'",
      "readingNote": "「卖」：祈使句 Sell the pair 是决断而非建议；lend the course the money 是双宾语结构，钱借给赛场而不是捐给赛场。",
      "examTips": "sell sth to sb／sell sb sth；sell 的过去式 sold；selling point＝卖点（2013-T2）；sell out＝售罄；sale 名词",
      "forms": [
        "sold"
      ],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 6 年　·　近10年 2 次　·　首次 2009 / 最近 2021　｜　语料词形：selling(3)；sell(2)；sells(1)　｜　编入优先级 P0"
    },
    {
      "word": "signal",
      "pos": "v./n.",
      "basicMeaning": "表明；信号",
      "contextMeaning": "水尺读数表明泉水改道（begun to signal）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "had begun to signal something else as well",
      "contextualExample": "The gauge in the brook had begun to signal something else as well: the flow had fallen by half since Monday, which meant that the spring was going into the ground rather than out of it.",
      "readingNote": "「表明」：signal 的主语是 gauge（物），冒号后是它表明的内容；fallen by half 用 by 表落差幅度。",
      "examTips": "signal 作动词＝表明／示意（It signals a change，2008-T2）；作名词＝信号（a DNT signal，2013-T2）；signal 也可作形容词「显著的」（语料未命中，不列）",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 5 篇 / 4 年　·　近10年 2 次　·　首次 2008 / 最近 2016　｜　语料词形：signal(4)；signaled(1)；signals(1)　｜　编入优先级 P0"
    },
    {
      "word": "site",
      "pos": "n.",
      "basicMeaning": "场地；场址",
      "contextMeaning": "这块场地从 1908 年起就是赛马场（The site had been a racecourse）",
      "extendedMeaning": "网站（Web site，2011-T3）",
      "englishDefinition": "",
      "collocation": "The site had been a racecourse since 1908",
      "contextualExample": "The site had been a racecourse since 1908 and a sports field for longer than that.",
      "readingNote": "「场地」：The site 指整块用地，后接两个并列身份（racecourse／sports field），since 1908 与 for longer than that 形成时间对照。",
      "examTips": "site＝场地／选址（The TMT site was chosen to…，2017-T2）；Web site＝网站（2011-T3）；on site＝在现场；sight（视力/景象）与 cite（引用）同音异形",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 4 篇 / 4 年　·　近10年 2 次　·　首次 2011 / 最近 2019　｜　语料词形：site(6)　｜　编入优先级 P1"
    },
    {
      "word": "sport",
      "pos": "n.",
      "basicMeaning": "体育运动",
      "contextMeaning": "内场同时是运动场（a sports field）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "a sports field for longer than that",
      "contextualExample": "The site had been a racecourse since 1908 and a sports field for longer than that.",
      "readingNote": "「体育」：a sports field 用复数 sports 作定语（固定搭配），指供多项运动使用的场地；语料中 sport 全部以 sports 出现。",
      "examTips": "sports field／sports car／sports coach 中固定用复数（2024-T1 有 sports cars）；sport 单数指某项运动；a good sport＝输得起的人（语料未命中，不列）",
      "forms": [
        "sports"
      ],
      "examEvidence": "总频次 6 次　·　出现 4 篇 / 4 年　·　近10年 2 次　·　首次 2006 / 最近 2024　｜　语料词形：sports(6)　｜　编入优先级 P1"
    },
    {
      "word": "usually",
      "pos": "adv.",
      "basicMeaning": "通常；一般地",
      "contextMeaning": "正常年份一天就排干（usually drained within a day）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "the sports field usually drained within a day of rain",
      "contextualExample": "In a normal January the sports field usually drained within a day of rain, which was why nobody had ever paid for a survey.",
      "readingNote": "「通常」：usually 与 In a normal January 呼应，是「常态基线」的标记；which 从句把「没人勘测」归因于这个常态。",
      "examTips": "usually 位置在实义动词前、be 动词后；usual 形容词／unusually 副词；as usual＝照常；usual 与 ordinary 的区别",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 4 年　·　近10年 2 次　·　首次 2006 / 最近 2019　｜　语料词形：usually(6)　｜　编入优先级 P0"
    },
    {
      "word": "variety",
      "pos": "n.",
      "basicMeaning": "品种；种类；多样性",
      "contextMeaning": "战后播下的那个草种（The variety sown after the war）",
      "extendedMeaning": "变体；变种（varieties of human language，2005-T4）",
      "englishDefinition": "",
      "collocation": "The variety sown after the war",
      "contextualExample": "The variety sown after the war was a rye grass bred for wear, not for water, and its roots had packed the top four inches into a mat.",
      "readingNote": "「品种」：The variety 特指某一栽培品种，sown after the war 是过去分词短语作后置定语；bred for wear, not for water 点出选育目标。",
      "examTips": "a variety of＋复数＝各种各样的（2011-T1）；varieties of＝……的变体（2005-T4）；various 形容词；vary 动词「变化」",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 6 年　·　近10年 2 次　·　首次 2005 / 最近 2022　｜　语料词形：variety(5)；varieties(1)　｜　编入优先级 P0"
    },
    {
      "word": "wrong",
      "pos": "adj.",
      "basicMeaning": "错误的；有问题的",
      "contextMeaning": "草本身没有问题（Nothing wrong with the grass）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "Nothing wrong with the grass",
      "contextualExample": "'Nothing wrong with the grass,' the professor said. 'It is doing exactly what it was bred to do.'",
      "readingNote": "「有问题」：Nothing wrong with… 是排除法——先把草摘出去，再指认草底下的工程；exactly 加强「按设计运行」的意思。",
      "examTips": "wrong hands＝错误的人手里（2007-T4）；on the wrong planet＝完全看错（2010-T4）；go wrong＝出错（2022-T1）；wrong 作副词用 wrongly 更正式",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 5 年　·　近10年 2 次　·　首次 2007 / 最近 2022　｜　语料词形：wrong(6)　｜　编入优先级 P0"
    },
    {
      "word": "acknowledge",
      "pos": "v.",
      "basicMeaning": "承认；确认",
      "contextMeaning": "公司先于提问承认涵洞（acknowledged the culvert）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "acknowledged the culvert before Webb could ask",
      "contextualExample": "Hilary Fennick, who ran the management company, acknowledged the culvert before Webb could ask about it, which Ada had not expected and which changed the temperature of the room.",
      "readingNote": "「承认」：acknowledge 的宾语是事实（the culvert），不是过错；before Webb could ask 写出主动先认；两个 which 从句并列评价这一举动。",
      "examTips": "acknowledge that…＝承认（2006-T3）；acknowledge 亦可指「致谢／确认收到」（语料以致谢义出现于 2014-T3 的 acknowledging the discovery）；admit 含「不情愿」意味",
      "forms": [
        "acknowledged"
      ],
      "examEvidence": "总频次 6 次　·　出现 5 篇 / 5 年　·　近10年 1 次　·　首次 2005 / 最近 2018　｜　语料词形：acknowledges(3)；acknowledging(2)；acknowledged(1)　｜　编入优先级 P1"
    },
    {
      "word": "ancestor",
      "pos": "n.",
      "basicMeaning": "祖先；祖辈",
      "contextMeaning": "母马上四代祖先都在此出赛（whose ancestors had run here）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "whose ancestors had run at Wren's Hill",
      "contextualExample": "The colt was out of a mare whose ancestors had run at Wren's Hill for four generations, and Bly had bred him himself.",
      "readingNote": "「祖先」：ancestors 在此是血统意义上的祖辈；be out of a mare＝（马）出自某匹母马，是马业固定说法。",
      "examTips": "ancestor 可指人的祖先（our ancestors，2009-T3）也可指物种祖先（the common ancestor，2005-T1）；ancestry 血统；predecessor 指前任（人或物）",
      "forms": [
        "ancestors"
      ],
      "examEvidence": "总频次 6 次　·　出现 4 篇 / 3 年　·　近10年 1 次　·　首次 2005 / 最近 2021　｜　语料词形：ancestors(5)；ancestor(1)　｜　编入优先级 P1"
    },
    {
      "word": "bar",
      "pos": "v./n.",
      "basicMeaning": "禁止；酒吧",
      "contextMeaning": "检查组有权禁止地面不合格的赛场办赛（the power to bar a course）",
      "extendedMeaning": "律师界；律师资格考试（the bar exam，2014-T2）",
      "englishDefinition": "",
      "collocation": "the power to bar a course",
      "contextualExample": "The course would race, but the panel could have decided otherwise, and it said so: it had the power to bar a course whose ground could not be certified, and it had come close.",
      "readingNote": "「禁止」：bar a course (from racing) 是「以禁令排除」，与 permit 相对；could have decided otherwise 是虚拟语气，指「本可另作决定」。",
      "examTips": "bar sb from doing＝禁止某人做（bar broadband providers from meddling，2021-T4）；bar 作名词＝酒吧（Hamlet Hamburger Bars，2006-T2）；the bar＝律师界／律师资格考试（2014-T2）",
      "forms": [
        "barred"
      ],
      "examEvidence": "总频次 6 次　·　出现 3 篇 / 3 年　·　近10年 1 次　·　首次 2006 / 最近 2021　｜　语料词形：bar(4)；Bar(1)；Bars(1)　｜　编入优先级 P1"
    },
    {
      "word": "born",
      "pos": "adj./v.(过去分词)",
      "basicMeaning": "出生的；天生的",
      "contextMeaning": "四月出生在马房后头的矮棚（had been born in April）",
      "extendedMeaning": "天生的（made, not born，2007-T1）",
      "englishDefinition": "",
      "collocation": "had been born in April",
      "contextualExample": "The colt had been born in April, in the low barn behind the stud, and he was sold a week later for thirty-four thousand pounds, which paid for the culvert and left enough for the seed.",
      "readingNote": "「出生」：had been born 是 bear 的被动完成式，表「（马）出生于」；in the low barn 补出地点，与后文售价形成因果链。",
      "examTips": "be born in／on＋时间地点；born of／to＝出身于（born to families，2008-T3）；born 与 borne（bear 的完成式，用于「承担／生育」主动义）区别；made, not born＝后天造就（2007-T1）",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 6 年　·　近10年 1 次　·　首次 2006 / 最近 2024　｜　语料词形：born(5)　｜　编入优先级 P0"
    },
    {
      "word": "feature",
      "pos": "n./v.",
      "basicMeaning": "特点；以……为特色",
      "contextMeaning": "软地成了这个赛季的特点（became the feature of the season）",
      "extendedMeaning": "专题报道（News Feature，2014-T3）",
      "englishDefinition": "",
      "collocation": "soft ground became the feature of the season",
      "contextualExample": "The first fixture was run on soft ground that made no sound under the hoof, and soft ground became the feature of the season: every meeting was read with the stick before a horse was declared.",
      "readingNote": "「特点」：become the feature of 把某事物定为「贯穿整体的显著之处」；冒号后是对这一特点的具体说明（每场先读地）。",
      "examTips": "feature 作动词＝以……为特色（magazines feature celebrities，2006-T4）；作名词＝特点（a particular feature，2024-T1）；News Feature＝专题报道（2014-T3）",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 5 年　·　近10年 1 次　·　首次 2006 / 最近 2024　｜　语料词形：Feature(2)；feature(2)；features(2)；featured(1)　｜　编入优先级 P0"
    },
    {
      "word": "head",
      "pos": "n./v.",
      "basicMeaning": "负责人；头",
      "contextMeaning": "管了三十一年场地的场地主管（head of grounds）",
      "extendedMeaning": "前往（heading for，2023-T3）",
      "englishDefinition": "",
      "collocation": "head of grounds for thirty-one years",
      "contextualExample": "Gerald Rook, head of grounds for thirty-one years, called that sound the best there is, and retired in April.",
      "readingNote": "「负责人」：head of grounds 是职务名，head 前不加冠词（同位语用法）；for thirty-one years 说明任期长度。",
      "examTips": "head of＋机构＝……的负责人（head of a commodities exchange，2011-T2）；heads of state＝国家元首（2015-T1）；head for＝前往（2023-T3）；heads rolling＝有人丢官（2007-T4）",
      "forms": [],
      "examEvidence": "总频次 6 次　·　出现 5 篇 / 5 年　·　近10年 1 次　·　首次 2005 / 最近 2023　｜　语料词形：heads(4)；head(1)；heading(1)　｜　编入优先级 P0"
    },
    {
      "word": "insist",
      "pos": "v.",
      "basicMeaning": "坚持；坚称",
      "contextMeaning": "公司仍坚持风暴属异常（still insisted that…）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "Fennick still insisted that the storm had been exceptional",
      "contextualExample": "Fennick still insisted that the storm had been exceptional, and perhaps it had been; the point, as the professor observed at the inquiry, was that a course cannot be run on the assumption that the worst weather is the only weather.",
      "readingNote": "「坚称」：insist that… 表「反复主张」，still 点出与裁定相反的坚持；分号后的 the point 把争论从「是否异常」转到「能否以此经营」。",
      "examTips": "insist that＋陈述语气（坚称事实）／＋(should) do（坚决要求）；insist on doing＝坚持做（2012-T1）；persist 偏「持续」，stick to 偏「不改变」",
      "forms": [
        "insisted"
      ],
      "examEvidence": "总频次 6 次　·　出现 5 篇 / 5 年　·　近10年 1 次　·　首次 2005 / 最近 2018　｜　语料词形：insist(2)；insisted(2)；insisting(2)　｜　编入优先级 P0"
    },
    {
      "word": "observe",
      "pos": "v.",
      "basicMeaning": "指出；评论；观察",
      "contextMeaning": "正如教授在听证会上指出的（as the professor observed）",
      "extendedMeaning": "",
      "englishDefinition": "",
      "collocation": "as the professor observed at the inquiry",
      "contextualExample": "Fennick still insisted that the storm had been exceptional, and perhaps it had been; the point, as the professor observed at the inquiry, was that a course cannot be run on the assumption that the worst weather is the only weather.",
      "readingNote": "「指出」：as sb observed 是插入式引述，等于「某人评论道」；that 从句是 observed 的内容，不是结果。",
      "examTips": "observe＝指出／评论（she observes，2008-T1）；observe＝观察（observe what the other was getting，2005-T1）；observe＝遵守（法律、规则，语料未命中，不列）；observer 观察者",
      "forms": [
        "observed"
      ],
      "examEvidence": "总频次 6 次　·　出现 6 篇 / 4 年　·　近10年 1 次　·　首次 2005 / 最近 2024　｜　语料词形：observed(2)；observe(1)；observer(1)；observes(1)；observing(1)　｜　编入优先级 P0"
    }
  ],
  "questions": [
    {
      "id": "q1",
      "number": 1,
      "type": "细节理解 · 权限与条件",
      "paragraphId": "p1",
      "prompt": "What exactly did the inspectorate's letter withhold, and on what condition?",
      "options": {
        "A": "It withheld the lease itself until the landlord paid for the drainage works.",
        "B": "It withheld permission to race until the panel had reported, while the first fixture stood on 14 February.",
        "C": "It withheld the going stick and the rainfall log until Ada produced a survey.",
        "D": "It withheld the right to sell the two yearlings at the January sale."
      },
      "correctAnswer": "B",
      "locationText": "On the Tuesday the inspectorate wrote: a panel would come on the twenty-sixth, and until it had reported, the course held no permission to race.",
      "retryHint": "回到 S1 第 1 段：Ada 认为关键问题不是雨量而是去向，依据是哪两个事实（平常年份几小时排干、两天未动）？再看第 2 段检查组扣住的是哪项资格。",
      "analysis": {
        "answer": "B",
        "answerDetail": "信件写死两件事：检查组二十六日到场、报告未出则「没有办赛许可」，而首场赛事定在二月十四日，B 逐项对应。A 把租约当扣押对象（租约从未被扣，纠纷在排水责任）；C 的 going stick 与雨量记录一直在 Ada 手上；D 的拍卖权从未受限——卖马是 Ada 自己的筹资方案。",
        "location": "第 1 段 · S1",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 B",
            "content": "信件写死两件事：检查组二十六日到场、报告未出则「没有办赛许可」，而首场赛事定在二月十四日，B 逐项对应。A 把租约当扣押对象（租约从未被扣，纠纷在排水责任）；C 的 going stick 与雨量记录一直在 Ada 手上；D 的拍卖权从未受限——卖马是 Ada 自己的筹资方案。"
          },
          {
            "title": "定位句",
            "content": "On the Tuesday the inspectorate wrote: a panel would come on the twenty-sixth, and until it had reported, the course held no permission to race."
          }
        ]
      }
    },
    {
      "id": "q2",
      "number": 2,
      "type": "推理 · 证据与归因",
      "paragraphId": "p2",
      "prompt": "Why does the shape of the wet line matter more than the amount of water?",
      "options": {
        "A": "Because a straight line under the ground cannot be produced by rainfall, so the water must be coming from a structure — and the professor names it as a drain.",
        "B": "Because the line proves that the storm was the wettest on record at Wren's Hill.",
        "C": "Because it shows that the soil is uniformly wet, which means no repair is needed.",
        "D": "Because it marks where the three clubs had been playing football."
      },
      "correctAnswer": "A",
      "locationText": "By four o'clock the printout had begun to reveal a line under the fourth bend, straight as a ruler, where the ground was wetter at every depth.",
      "retryHint": "重读 S2 第 2 段：proper survey 的两个动作是什么？range of readings 的最小值与最大值差多少？reveal 出来的那条线为什么不是雨能形成的？",
      "analysis": {
        "answer": "A",
        "answerDetail": "「笔直得像用尺画的」是人工痕迹的判断依据：雨水只会形成斑块，不会画出直线；每一层都更湿说明水从下方结构里出来，教授随即指认「那是排水管」。B 把几何形状错读成雨量证据；C 与「每层更湿」相反，且正是需要修理；D 拿球场位置顶替工程判断，正文未给这条对应。",
        "location": "第 2 段 · S2",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 A",
            "content": "「笔直得像用尺画的」是人工痕迹的判断依据：雨水只会形成斑块，不会画出直线；每一层都更湿说明水从下方结构里出来，教授随即指认「那是排水管」。B 把几何形状错读成雨量证据；C 与「每层更湿」相反，且正是需要修理；D 拿球场位置顶替工程判断，正文未给这条对应。"
          },
          {
            "title": "定位句",
            "content": "By four o'clock the printout had begun to reveal a line under the fourth bend, straight as a ruler, where the ground was wetter at every depth."
          }
        ]
      }
    },
    {
      "id": "q3",
      "number": 3,
      "type": "因果分析 · 责任与资金",
      "paragraphId": "p3",
      "prompt": "How is the repair finally funded, and what does that reveal about the lease?",
      "options": {
        "A": "The inspectorate pays for it, because a certified course is a public asset.",
        "B": "The three clubs pay for it, since their fixtures caused the damage.",
        "C": "The company pays half and the landlord's two yearlings cover the rest — which shows the lease assigned drainage to a landlord who had no cash.",
        "D": "Nobody pays; the course simply waits for the ground to drain by itself."
      },
      "correctAnswer": "C",
      "locationText": "Fennick Racing would not fund it. The lease put land drainage on the landlord, and the landlord was Ewan Bly, who kept a small stud beside the course and had no cash either.",
      "retryHint": "看 S3 第 2 段：租约把排水责任放在谁身上？Bly 手上有什么、Ada 让他做什么？第 3 段水位计读数下降说明水去了哪里？",
      "analysis": {
        "answer": "C",
        "answerDetail": "S5 写明公司出一半、布莱的周岁马补其余（售价三万四千英镑付清涵洞）；S3 又点明租约把排水责任放在地主身上，而地主「同样没有现钱」——责任归属与支付能力脱节，正是这笔钱难凑的原因。A 检查组只给许可不给钱；B 俱乐部是被禁止进场的一方；D 与「两天没动」的事实相反。",
        "location": "第 3 段 · S3",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 C",
            "content": "S5 写明公司出一半、布莱的周岁马补其余（售价三万四千英镑付清涵洞）；S3 又点明租约把排水责任放在地主身上，而地主「同样没有现钱」——责任归属与支付能力脱节，正是这笔钱难凑的原因。A 检查组只给许可不给钱；B 俱乐部是被禁止进场的一方；D 与「两天没动」的事实相反。"
          },
          {
            "title": "定位句",
            "content": "Fennick Racing would not fund it. The lease put land drainage on the landlord, and the landlord was Ewan Bly, who kept a small stud beside the course and had no cash either."
          }
        ]
      }
    },
    {
      "id": "q4",
      "number": 4,
      "type": "结尾推断 · 让步与立场",
      "paragraphId": "p6",
      "prompt": "What does the sentence concede, and what does it refuse to accept?",
      "options": {
        "A": "It concedes that the course should close; it refuses to sell the yearlings.",
        "B": "It concedes that the storm may indeed have been exceptional; it refuses the inference that exceptional weather can therefore be left out of planning.",
        "C": "It concedes that the panel was wrong; it refuses to publish the report.",
        "D": "It concedes that the grass was at fault; it refuses to reseed the infield."
      },
      "correctAnswer": "B",
      "locationText": "Fennick still insisted that the storm had been exceptional, and perhaps it had been; the point, as the professor observed at the inquiry, was that a course cannot be run on the assumption that the worst weather is the only weather.",
      "retryHint": "注意 S4 第 2 段的归因链：variety（品种）→ roots 压实 → 水停在表层 → 找到破涵洞；教授那句「草没错」把责任指向哪里？再看 S3 第 2 段租约把责任给了谁。",
      "analysis": {
        "answer": "B",
        "answerDetail": "and perhaps it had been 让出「风暴确实异常」这一层；the point…was that 把结论压在「不能按最坏天气是唯一天气来经营」上——即拒绝以「异常」为免于准备的理由。A 的关闭与裁定相反（可以办赛）；C 报告已公开两页且裁定对赛场有利；D 与教授「草没有错」直接冲突。",
        "location": "第 6 段 · S6",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 B",
            "content": "and perhaps it had been 让出「风暴确实异常」这一层；the point…was that 把结论压在「不能按最坏天气是唯一天气来经营」上——即拒绝以「异常」为免于准备的理由。A 的关闭与裁定相反（可以办赛）；C 报告已公开两页且裁定对赛场有利；D 与教授「草没有错」直接冲突。"
          },
          {
            "title": "定位句",
            "content": "Fennick still insisted that the storm had been exceptional, and perhaps it had been; the point, as the professor observed at the inquiry, was that a course cannot be run on the assumption that the worst weather is the only weather."
          }
        ]
      }
    }
  ],
  "examPractice": [
    {
      "id": "e1",
      "number": 1,
      "type": "材料应用题 · 制度评价：检查组的权限与条件",
      "paragraphId": "",
      "prompt": "检查组的权力边界在哪里？它在 U25 里行使了哪些具体权限、又附加了哪些条件？这套安排解决了什么问题、留下什么问题？",
      "require": "先写权限的性质（可禁止／可附条件放行），再列至少三项具体处置（许可起始日、场次缩减、俱乐部禁入），最后各写一条「解决」与「遗留」。",
      "referenceAnswer": "权限性质：检查组不经营赛场，只掌握「认证—放行」的开关，最重的手段是 bar（禁止地面无法认证的赛场办赛），且报告明说「本来可以作相反决定」。具体处置：①许可自三月七日起，而非原定二月十四日；②场次由七场减为四场；③三家俱乐部在新排水管测试合格前不得进入内场；④要求把每日读数记入册子（S6）。解决了什么：把「地能不能跑」从口头判断变成可复核的书面条件，赛事得以在缩减规模下继续。遗留什么：许可只覆盖一个赛季的场次，修理费仍要赛场自筹（公司一半＋卖马），「谁来长期养护」没有答案；Fennick 仍坚持风暴异常，说明归因分歧未消。",
      "scoringPoints": "权限性质 2 分（须含「可禁止」）；三项处置各 1.5 分；解决 1 分；遗留至少一条 1.5 分。",
      "locationText": "",
      "analysis": {
        "answer": "参考答案（开放题）",
        "answerDetail": "",
        "location": "S1 第 2 段；S5 第 2 段；S6 第 2 段",
        "navigation": "text",
        "sections": [
          {
            "title": "参考答案",
            "content": "权限性质：检查组不经营赛场，只掌握「认证—放行」的开关，最重的手段是 bar（禁止地面无法认证的赛场办赛），且报告明说「本来可以作相反决定」。具体处置：①许可自三月七日起，而非原定二月十四日；②场次由七场减为四场；③三家俱乐部在新排水管测试合格前不得进入内场；④要求把每日读数记入册子（S6）。解决了什么：把「地能不能跑」从口头判断变成可复核的书面条件，赛事得以在缩减规模下继续。遗留什么：许可只覆盖一个赛季的场次，修理费仍要赛场自筹（公司一半＋卖马），「谁来长期养护」没有答案；Fennick 仍坚持风暴异常，说明归因分歧未消。"
          },
          {
            "title": "评分要点",
            "content": "权限性质 2 分（须含「可禁止」）；三项处置各 1.5 分；解决 1 分；遗留至少一条 1.5 分。"
          }
        ]
      }
    },
    {
      "id": "e2",
      "number": 2,
      "type": "材料应用题 · 证据结构：四类记录如何互补",
      "paragraphId": "",
      "prompt": "雨量记录、场地读数（going readings）、雷达剖面、小河水位计，在论证中各承担什么功能？如果只有其中一类，结论会弱在哪里？",
      "require": "四类各写一句功能；「弱在哪里」要指名缺失的那一环（时间纵深／空间定位／因果方向／日常复核），并举正文依据。",
      "referenceAnswer": "①雨量记录：给出「这场雨有多大」的基准，用来反驳「异常风暴」的说法——它证明雨量在寻常范围（S1：寻常年份中午就排干）。②六季场地读数：提供时间纵深，说明「两天没动」是偏离常态而非偶发。③雷达剖面：提供空间定位与人工痕迹证据——直线、每层更湿，指认涵洞（S2）。④水位计：提供因果方向——流量掉一半说明泉水往地里走，不是往外冒（S3）。⑤赛后每日 reading 入册：把一次性论证变成可复核的日常制度（S6）。只有雨量记录，则只能争「雨大雨小」；只有雷达，则难以说明为何往年没事；只有水位计，则无法定位到第四个弯道。",
      "scoringPoints": "四类功能各 1.5 分；「弱在哪里」对应环节 3 分；正文依据至少两处 1 分。",
      "locationText": "",
      "analysis": {
        "answer": "参考答案（开放题）",
        "answerDetail": "",
        "location": "S1 第 1 段；S2 第 2 段；S3 第 3 段；S6 第 1 段",
        "navigation": "text",
        "sections": [
          {
            "title": "参考答案",
            "content": "①雨量记录：给出「这场雨有多大」的基准，用来反驳「异常风暴」的说法——它证明雨量在寻常范围（S1：寻常年份中午就排干）。②六季场地读数：提供时间纵深，说明「两天没动」是偏离常态而非偶发。③雷达剖面：提供空间定位与人工痕迹证据——直线、每层更湿，指认涵洞（S2）。④水位计：提供因果方向——流量掉一半说明泉水往地里走，不是往外冒（S3）。⑤赛后每日 reading 入册：把一次性论证变成可复核的日常制度（S6）。只有雨量记录，则只能争「雨大雨小」；只有雷达，则难以说明为何往年没事；只有水位计，则无法定位到第四个弯道。"
          },
          {
            "title": "评分要点",
            "content": "四类功能各 1.5 分；「弱在哪里」对应环节 3 分；正文依据至少两处 1 分。"
          }
        ]
      }
    },
    {
      "id": "e3",
      "number": 3,
      "type": "材料应用题 · 人物分析：Fennick 的「先承认」",
      "paragraphId": "",
      "prompt": "Fennick 在会上抢在提问之前承认涵洞，为什么「改变了屋里的温度」？这与她后来仍坚持「风暴异常」矛盾吗？",
      "require": "先写承认的事实与时机，再写它改变了什么（责任、钱、谈判位置），最后判断是否矛盾并给出理由（区分「事实」与「归因」）。",
      "referenceAnswer": "事实与时机：她承认的是涵洞塌了（S5），而此前公司的主张是「风暴异常、地面会自行恢复」（S1）。改变的东西：①责任落地——公司不再争「有没有工程问题」，转而只争「谁付钱」，并当场出一半；②谈判位置——先认事实让检查组的追问失去着力点，报告只写两页；③屋里气氛——Ada「没有料到」，敌意下降。是否矛盾：不矛盾，因为两者层次不同。承认的是事实（culvert collapsed），坚持的是归因（storm exceptional，S6）；她可以同时认为「洞确实塌了」与「诱因是异常暴雨」。真正的分歧被推到「一个赛场该按什么天气标准经营」，这正是教授在听证会上重新定义的问题。",
      "scoringPoints": "事实与时机 2 分；三点改变各 1.5 分（须含责任与钱）；矛盾判断 2 分（须区分事实/归因）；表达 1 分。",
      "locationText": "",
      "analysis": {
        "answer": "参考答案（开放题）",
        "answerDetail": "",
        "location": "S5 第 1 段；S3 第 2 段；S6 第 2 段",
        "navigation": "text",
        "sections": [
          {
            "title": "参考答案",
            "content": "事实与时机：她承认的是涵洞塌了（S5），而此前公司的主张是「风暴异常、地面会自行恢复」（S1）。改变的东西：①责任落地——公司不再争「有没有工程问题」，转而只争「谁付钱」，并当场出一半；②谈判位置——先认事实让检查组的追问失去着力点，报告只写两页；③屋里气氛——Ada「没有料到」，敌意下降。是否矛盾：不矛盾，因为两者层次不同。承认的是事实（culvert collapsed），坚持的是归因（storm exceptional，S6）；她可以同时认为「洞确实塌了」与「诱因是异常暴雨」。真正的分歧被推到「一个赛场该按什么天气标准经营」，这正是教授在听证会上重新定义的问题。"
          },
          {
            "title": "评分要点",
            "content": "事实与时机 2 分；三点改变各 1.5 分（须含责任与钱）；矛盾判断 2 分（须区分事实/归因）；表达 1 分。"
          }
        ]
      }
    },
    {
      "id": "e4",
      "number": 4,
      "type": "材料应用题 · 结尾评价：测地棒与那口检修盖",
      "paragraphId": "",
      "prompt": "「测地棒」与「刷了日期的检修盖」在全文结构里各起了什么作用？如果把结尾改成「赛场通过检查、皆大欢喜」，会失去什么？",
      "require": "先解两件物件的象征（日常判断／可查的工程记录），再与开头对读（第一天的测地棒），最后写改写的损失（至少两点）。",
      "referenceAnswer": "测地棒：从 S1 第一天「带着测地棒走一圈」到 S6「每天早上都用、记进册子」，它把一次危机的应对变成赛季的日常制度——判断不靠口气，靠读数。检修盖：白漆写日期，是可被后来者查验的工程记忆；它把「修好了」变成「某年某月修过、可复查」，也让 Rook 的经验以物的形式留下（他的主意）。与开头对读：开篇的测地棒只是 Ada 一个人的工具，结尾它成了检查组要求的记录方式——个人习惯升为制度。改写损失：①失去「制度化的日常复核」这层，故事退回一次危机公关；②失去「经验以物传下去」的意味（Rook 退休、盖子留字）；③失去「异常天气之争未消」的余味——Fennick 的坚持仍在，赛场只是学会了不依赖好天气。",
      "scoringPoints": "两件物件各 2 分；与开头对读 2 分；改写损失至少两点 3 分；表达 1 分。",
      "locationText": "",
      "analysis": {
        "answer": "参考答案（开放题）",
        "answerDetail": "",
        "location": "S6 全段；S1 第 1 段",
        "navigation": "text",
        "sections": [
          {
            "title": "参考答案",
            "content": "测地棒：从 S1 第一天「带着测地棒走一圈」到 S6「每天早上都用、记进册子」，它把一次危机的应对变成赛季的日常制度——判断不靠口气，靠读数。检修盖：白漆写日期，是可被后来者查验的工程记忆；它把「修好了」变成「某年某月修过、可复查」，也让 Rook 的经验以物的形式留下（他的主意）。与开头对读：开篇的测地棒只是 Ada 一个人的工具，结尾它成了检查组要求的记录方式——个人习惯升为制度。改写损失：①失去「制度化的日常复核」这层，故事退回一次危机公关；②失去「经验以物传下去」的意味（Rook 退休、盖子留字）；③失去「异常天气之争未消」的余味——Fennick 的坚持仍在，赛场只是学会了不依赖好天气。"
          },
          {
            "title": "评分要点",
            "content": "两件物件各 2 分；与开头对读 2 分；改写损失至少两点 3 分；表达 1 分。"
          }
        ]
      }
    }
  ],
  "sentences": [
    {
      "id": "s1",
      "number": 1,
      "paragraphId": "p1",
      "original": "In an ordinary year the field drank a night's rain by noon; this water had not moved in two days, and the ditch that carried it to the brook was not running at all.",
      "sections": [
        {
          "title": "先找主干",
          "content": "the field drank a night's rain by noon; this water had not moved …, and the ditch … was not running at all.（分号并列 + 并列谓语 + that 定语从句）"
        },
        {
          "title": "结构拆解",
          "content": "分号前是常态基线（In an ordinary year 作时间状语，drank 用拟人动词表「吸干」）；分号后是本例的反常：两个并列分句由 and 连接，前者说水不动、后者说沟不流；that carried it to the brook 是定语从句修饰 the ditch，at all 在否定句末加强「完全不」。"
        },
        {
          "title": "语法点",
          "content": "① 分号连接两个独立分句；② that 引导限制性定语从句（修饰物，可换成 which）；③ not…at all＝完全不；④ 过去完成 had not moved 表「到那时为止仍未动」；⑤ 拟人动词 drink 的修辞用法。"
        },
        {
          "title": "目标词",
          "content": "key：关键（The key question）｜usually：通常（与 In an ordinary year 同义的常态标记，见 S4）"
        }
      ],
      "reminder": ""
    },
    {
      "id": "s2",
      "number": 2,
      "paragraphId": "p4",
      "original": "The variety sown after the war was a rye grass bred for wear, not for water, and its roots had packed the top four inches into a mat.",
      "sections": [
        {
          "title": "先找主干",
          "content": "The variety … was a rye grass …, and its roots had packed … into a mat.（过去分词后置定语 + 并列分句 + pack…into… 结构）"
        },
        {
          "title": "结构拆解",
          "content": "主语 The variety 后接 sown after the war 过去分词短语作后置定语（＝which was sown）；表语 a rye grass 后又有 bred for wear, not for water 作后置定语，not for water 是对 for wear 的否定对照；and 并列第二分句，packed the top four inches into a mat 是「把……压成……」的动宾补结构。"
        },
        {
          "title": "语法点",
          "content": "① 过去分词短语作后置定语（sown／bred）；② 并列结构中的否定对照（for wear, not for water）；③ pack A into B；④ 分数/量词作宾语（the top four inches）；⑤ had packed 过去完成表「在积水之前已完成」。"
        },
        {
          "title": "目标词",
          "content": "variety：品种（The variety sown after the war）｜wrong：有问题的（Nothing wrong with the grass）"
        }
      ],
      "reminder": ""
    },
    {
      "id": "s3",
      "number": 3,
      "paragraphId": "p6",
      "original": "Fennick still insisted that the storm had been exceptional, and perhaps it had been; the point, as the professor observed at the inquiry, was that a course cannot be run on the assumption that the worst weather is the only weather.",
      "sections": [
        {
          "title": "先找主干",
          "content": "Fennick … insisted that …, and perhaps it had been; the point, as …, was that …（宾语从句 + 省略式让步 + 插入式引述 + 表语从句 + 同位语从句）"
        },
        {
          "title": "结构拆解",
          "content": "前半句 insisted that 引导宾语从句，用过去完成 had been 表「更早的判断」；and perhaps it had been 是省略式让步（＝perhaps it had been exceptional），先让一步；分号后 the point was that… 是主句，as the professor observed at the inquiry 插入作引述状语；表语从句里 on the assumption that… 又带一个同位语从句，说明 assumption 的内容。"
        },
        {
          "title": "语法点",
          "content": "① insist that＋陈述语气（坚称事实）；② 省略式让步（perhaps it had been）；③ as sb observed＝正如某人指出的（as 引导非限制性定语从句/插入语）；④ the point is that…；⑤ assumption that…＝……的假设（同位语从句，that 不可省）。"
        },
        {
          "title": "目标词",
          "content": "insist：坚称（insisted that…）｜observe：指出（as the professor observed）"
        }
      ],
      "reminder": ""
    }
  ],
  "recallCards": [
    {
      "id": "r1",
      "type": "reveal",
      "typeLabel": "情节回忆",
      "stem": "风暴与那根测地棒",
      "context": "定位：S1 两段",
      "prompt": "风暴过后内场哪里积水？Ada 的身份与她当天的工具是什么？她认为关键问题是什么、依据是什么？管理公司与检查署各做了什么？",
      "answer": "内场从第四个弯道到看台一段积水。Ada 是第一季的赛场管事，天一亮带着测地棒和笔记本走场。她认为关键问题不是雨量而是水的去向：寻常年份中午就排干，这次两天没动、通小河的沟根本不流。管理公司芬尼克发来说明「风暴异常、地面会自行恢复」；检查署来信：检查组二十六日到场，报告未出前没有办赛许可，首场定在二月十四日。",
      "hint": "先自己回答一遍，再展开对照。",
      "correctFeedback": "",
      "answerLabel": "参考答案",
      "resolved": "内场从第四个弯道到看台一段积水。Ada 是第一季的赛场管事，天一亮带着测地棒和笔记本走场。她认为关键问题不是雨量而是水的去向：寻常年份中午就排干，这次两天没动、通小河的沟根本不流。管理公司芬尼克发来说明「风暴异常、地面会自行恢复」；检查署来信：检查组二十六日到场，报告未出前没有办赛许可，首场定在二月十四日。",
      "word": ""
    },
    {
      "id": "r2",
      "type": "reveal",
      "typeLabel": "情节回忆",
      "stem": "韦布的两样东西与一场勘测",
      "context": "定位：S2 三段",
      "prompt": "检查组主席是谁、他要哪两样东西？Ada 有什么、缺什么？教授带了什么来、怎么取读数？四点时打印图显出什么？",
      "answer": "主席马库斯·韦布，查过四十个赛场，要一张场地图与一份「这片地由什么构成」的说明；Ada 有雨量记录、六季场地读数、照片，缺勘测。埃勒里教授带两名学生与探地雷达来，主张「先测量后解释」，在内场取含水标度四到二十二的一系列读数，每点旁边一米复测。四点时打印图显出第四个弯道下一条笔直的线，每层都更湿——她说：那是排水管，不是雨。",
      "hint": "先自己回答一遍，再展开对照。",
      "correctFeedback": "",
      "answerLabel": "参考答案",
      "resolved": "主席马库斯·韦布，查过四十个赛场，要一张场地图与一份「这片地由什么构成」的说明；Ada 有雨量记录、六季场地读数、照片，缺勘测。埃勒里教授带两名学生与探地雷达来，主张「先测量后解释」，在内场取含水标度四到二十二的一系列读数，每点旁边一米复测。四点时打印图显出第四个弯道下一条笔直的线，每层都更湿——她说：那是排水管，不是雨。",
      "word": ""
    },
    {
      "id": "r3",
      "type": "reveal",
      "typeLabel": "情节回忆",
      "stem": "五万二千与两匹马",
      "context": "定位：S3 三段",
      "prompt": "修理的规模是多少？公司为何不出钱、租约把责任给了谁？Bly 有什么、Ada 让他做什么？水位计的读数说明了什么？",
      "answer": "涵洞 1936 年铺、塌了九米；修理要挖开场地面、重砌排水、复原地面，规模五万二千英镑、十一周。公司不出钱：租约把土地排水归地主，地主 Bly 有小马场、也没现钱。他手上有两匹周岁马（一公一母）等着拍卖；Ada 让他卖掉、把钱借给赛场。水位计流量掉一半，说明泉水往地里走而不是往外冒。",
      "hint": "先自己回答一遍，再展开对照。",
      "correctFeedback": "",
      "answerLabel": "参考答案",
      "resolved": "涵洞 1936 年铺、塌了九米；修理要挖开场地面、重砌排水、复原地面，规模五万二千英镑、十一周。公司不出钱：租约把土地排水归地主，地主 Bly 有小马场、也没现钱。他手上有两匹周岁马（一公一母）等着拍卖；Ada 让他卖掉、把钱借给赛场。水位计流量掉一半，说明泉水往地里走而不是往外冒。",
      "word": ""
    },
    {
      "id": "r4",
      "type": "reveal",
      "typeLabel": "情节回忆",
      "stem": "同一片地：三个俱乐部与一层草毡",
      "context": "定位：S4 两段",
      "prompt": "这块地的双重身份是什么？三家俱乐部怎么用内场？为什么从没人做过勘测？草种出了什么问题？教授怎么判定责任？",
      "answer": "1908 年起是赛马场，作为运动场更久。三家俱乐部共用内场：冬天足球、夏天板球、平地田径，租约要求三家都能用；俱乐部各有多年预定的赛程。正常正月一场雨一天就排干，所以没人花钱勘测。草种是战后播下、育来抗踩踏而非抗水的黑麦草，根系把上面四英寸压成毡，水停在毡上、找到破涵洞、哪儿也去不了。教授说「草没有错，它正做着被培育要做的事」——错在草底下。",
      "hint": "先自己回答一遍，再展开对照。",
      "correctFeedback": "",
      "answerLabel": "参考答案",
      "resolved": "1908 年起是赛马场，作为运动场更久。三家俱乐部共用内场：冬天足球、夏天板球、平地田径，租约要求三家都能用；俱乐部各有多年预定的赛程。正常正月一场雨一天就排干，所以没人花钱勘测。草种是战后播下、育来抗踩踏而非抗水的黑麦草，根系把上面四英寸压成毡，水停在毡上、找到破涵洞、哪儿也去不了。教授说「草没有错，它正做着被培育要做的事」——错在草底下。",
      "word": ""
    },
    {
      "id": "r5",
      "type": "reveal",
      "typeLabel": "情节回忆",
      "stem": "两页报告与三项条件",
      "context": "定位：S5 三段",
      "prompt": "会上 Fennick 先做了什么、公司出多少？韦布报告多长、写了什么权限？许可与条件各是什么？小公马的来历与售价？",
      "answer": "Fennick 抢在韦布提问前承认涵洞，公司出一半修理费，Bly 的周岁马补其余；小公马的母亲上四代祖先都在雷恩山出赛，马由 Bly 自己配。报告两页：可以办赛，但检查组本来可以作相反决定——它有权禁止地面无法认证的赛场，且「离那一步很近」。许可自三月七日起、四场而非七场；三家俱乐部在新排水管测试合格前禁入内场。小公马四月出生在马房后的矮棚，一周后卖得三万四千英镑，付清涵洞、余钱买草籽。",
      "hint": "先自己回答一遍，再展开对照。",
      "correctFeedback": "",
      "answerLabel": "参考答案",
      "resolved": "Fennick 抢在韦布提问前承认涵洞，公司出一半修理费，Bly 的周岁马补其余；小公马的母亲上四代祖先都在雷恩山出赛，马由 Bly 自己配。报告两页：可以办赛，但检查组本来可以作相反决定——它有权禁止地面无法认证的赛场，且「离那一步很近」。许可自三月七日起、四场而非七场；三家俱乐部在新排水管测试合格前禁入内场。小公马四月出生在马房后的矮棚，一周后卖得三万四千英镑，付清涵洞、余钱买草籽。",
      "word": ""
    },
    {
      "id": "r6",
      "type": "reveal",
      "typeLabel": "情节回忆",
      "stem": "测地棒与那口盖",
      "context": "定位：S6 三段",
      "prompt": "首场在什么地上跑完？软地为何成了赛季特点？Rook 是谁、说了什么？Fennick 与教授的分歧落在哪句话上？检修盖上写了什么？五月三家俱乐部怎样？",
      "answer": "首场在软地跑完，马蹄落地无声；软地成了赛季特点：每场报马出赛前先用测地棒读地。Rook 管了三十一年场地，说那是最好的声音，四月退休；Ada 把他的测地棒放在过磅室门后，每天用并记入册子。Fennick 仍坚持风暴异常，教授在听证会上指出：赛场不能建立在「最坏的天气是唯一的天气」这个假设上。第四个弯道的检修盖用白漆写了日期（Rook 的主意）。五月俱乐部回到内场，足球场中间软了两周，然后就不软了。",
      "hint": "先自己回答一遍，再展开对照。",
      "correctFeedback": "",
      "answerLabel": "参考答案",
      "resolved": "首场在软地跑完，马蹄落地无声；软地成了赛季特点：每场报马出赛前先用测地棒读地。Rook 管了三十一年场地，说那是最好的声音，四月退休；Ada 把他的测地棒放在过磅室门后，每天用并记入册子。Fennick 仍坚持风暴异常，教授在听证会上指出：赛场不能建立在「最坏的天气是唯一的天气」这个假设上。第四个弯道的检修盖用白漆写了日期（Rook 的主意）。五月俱乐部回到内场，足球场中间软了两周，然后就不软了。",
      "word": ""
    }
  ],
  "reviewWords": [
    {
      "word": "key",
      "meaning": "关键问题",
      "collocation": "S1：开场提问",
      "recallQuestion": "The key question 指的是什么？",
      "recallAnswer": "不是下了多少雨，而是水去了哪里——由「平常中午排干、这次两天未动」支撑。"
    },
    {
      "word": "management",
      "meaning": "管理公司",
      "collocation": "S1：先有答案",
      "recallQuestion": "The management company 指谁、做了什么？",
      "recallAnswer": "持租约的芬尼克赛马公司；没人问就先发说明：风暴异常、地面会自行恢复。"
    },
    {
      "word": "panel",
      "meaning": "检查组",
      "collocation": "S1：检查署来信",
      "recallQuestion": "a panel would come 的 panel 是什么性质的群体？",
      "recallAnswer": "检查署派来的评议小组，二十六日到场；报告未出前赛场没有办赛许可。"
    },
    {
      "word": "permission",
      "meaning": "办赛许可",
      "collocation": "S1：被扣住的资格",
      "recallQuestion": "the course held no permission to race 意味着什么？",
      "recallAnswer": "在检查组报告出来之前，赛场不具备办赛资格，而首场定在二月十四日。"
    },
    {
      "word": "professor",
      "meaning": "土壤学教授",
      "collocation": "S2：勘测者",
      "recallQuestion": "Professor Ruth Ellery 带了什么来？",
      "recallAnswer": "两名学生和一台探地雷达；主张先测量后解释，在不愿站立的天气里也要做。"
    },
    {
      "word": "proper",
      "meaning": "正规的勘测",
      "collocation": "S2：方法论",
      "recallQuestion": "A proper survey 的两个要点是什么？",
      "recallAnswer": "先测量、后解释；必须在坏天气里完成，而不是等天晴再看。"
    },
    {
      "word": "range",
      "meaning": "一系列读数",
      "collocation": "S2：数据范围",
      "recallQuestion": "a range of readings 的区间是多少、怎么复核？",
      "recallAnswer": "含水标度四到二十二；每点旁边一米复测一次。"
    },
    {
      "word": "reveal",
      "meaning": "显出暗线",
      "collocation": "S2：打印图",
      "recallQuestion": "打印图 reveal 出什么形状的线？",
      "recallAnswer": "第四个弯道下一条笔直如尺的线，每层都更湿——人工结构，不是雨。"
    },
    {
      "word": "reward",
      "meaning": "没有任何回报",
      "collocation": "S3：钱的答案",
      "recallQuestion": "there was no reward in the answer 指什么？",
      "recallAnswer": "修理要花钱而非带来收益：五万二千英镑、十一周，没人算过这个价。"
    },
    {
      "word": "scale",
      "meaning": "工程规模",
      "collocation": "S3：体量换算",
      "recallQuestion": "on a scale nobody had costed 具体落到哪两个数字？",
      "recallAnswer": "五万二千英镑与十一周——把「规模」折算成钱与时间。"
    },
    {
      "word": "sell",
      "meaning": "卖马筹钱",
      "collocation": "S3：筹资方案",
      "recallQuestion": "Ada 让 Bly 做什么？",
      "recallAnswer": "卖掉两匹周岁马（一公一母），把所得借给赛场修涵洞。"
    },
    {
      "word": "signal",
      "meaning": "水尺表明",
      "collocation": "S3：因果方向",
      "recallQuestion": "水位计 signal 出的「另一件事」是什么？",
      "recallAnswer": "流量掉一半：泉水在往地里走，而不是往外冒。"
    },
    {
      "word": "site",
      "meaning": "整块场地",
      "collocation": "S4：双重身份",
      "recallQuestion": "The site 有哪两重身份、时间各多久？",
      "recallAnswer": "1908 年起是赛马场；作为运动场的历史更长。"
    },
    {
      "word": "sport",
      "meaning": "运动场",
      "collocation": "S4：三家共用",
      "recallQuestion": "a sports field 由谁使用、租约要求什么？",
      "recallAnswer": "三家俱乐部：冬天足球、夏天板球、平地田径；租约要求赛场把地养得三家都能用。"
    },
    {
      "word": "usually",
      "meaning": "常态基线",
      "collocation": "S4：为何从不勘测",
      "recallQuestion": "usually drained within a day 带来什么后果？",
      "recallAnswer": "正常正月一天排干，所以从来没人花钱做过勘测。"
    },
    {
      "word": "variety",
      "meaning": "草品种",
      "collocation": "S4：草种问题",
      "recallQuestion": "The variety sown after the war 是什么草、育来做什么？",
      "recallAnswer": "育来抗踩踏（wear）而非抗水的黑麦草；根系把上面四英寸压成毡。"
    },
    {
      "word": "wrong",
      "meaning": "草没有问题",
      "collocation": "S4：排除法",
      "recallQuestion": "Nothing wrong with the grass 的言下之意？",
      "recallAnswer": "草按设计运行，责任在草下的工程——破涵洞。"
    },
    {
      "word": "acknowledge",
      "meaning": "先认事实",
      "collocation": "S5：屋里的温度",
      "recallQuestion": "Fennick 承认了什么、为何重要？",
      "recallAnswer": "抢在提问前承认涵洞塌了；责任落地，公司改争「谁付钱」，当场出一半。"
    },
    {
      "word": "ancestor",
      "meaning": "母马血统",
      "collocation": "S5：小公马来历",
      "recallQuestion": "whose ancestors had run at Wren's Hill 说明了什么？",
      "recallAnswer": "母马上四代都在本场出赛，马由 Bly 自己配——这匹马与场地有血统上的连续性。"
    },
    {
      "word": "bar",
      "meaning": "禁止办赛",
      "collocation": "S5：权限",
      "recallQuestion": "the power to bar a course 的含义与本次距离？",
      "recallAnswer": "检查组有权禁止地面无法认证的赛场办赛；报告说「本来可以作相反决定」，这次「离那一步很近」。"
    },
    {
      "word": "born",
      "meaning": "四月出生",
      "collocation": "S5：售价链",
      "recallQuestion": "had been born in April 与后文哪件事相连？",
      "recallAnswer": "一周后以三万四千英镑卖出，付清涵洞、余钱买草籽。"
    },
    {
      "word": "feature",
      "meaning": "赛季特点",
      "collocation": "S6：整季主题",
      "recallQuestion": "soft ground became the feature of the season 具体表现？",
      "recallAnswer": "每场报马出赛前都要先用测地棒读地，软地贯穿整季。"
    },
    {
      "word": "head",
      "meaning": "场地主管",
      "collocation": "S6：三十一年",
      "recallQuestion": "head of grounds 是谁、任期多久？",
      "recallAnswer": "杰拉尔德·鲁克，管了三十一年，四月退休；他说马蹄无声是最好听的声音。"
    },
    {
      "word": "insist",
      "meaning": "仍坚称异常",
      "collocation": "S6：未消的分歧",
      "recallQuestion": "Fennick still insisted 的内容是什么？",
      "recallAnswer": "风暴属于异常天气——也许确实是，但这不构成不设防的理由。"
    },
    {
      "word": "observe",
      "meaning": "听证会上指出",
      "collocation": "S6：重新定义问题",
      "recallQuestion": "as the professor observed 的落点是什么？",
      "recallAnswer": "赛场不能建立在「最坏的天气是唯一的天气」这个假设上。"
    }
  ],
  "sections": [
    {
      "id": "training",
      "kicker": "READING PRACTICE",
      "title": "阅读训练",
      "summary": "4 题 · 逐题回到原文定位"
    },
    {
      "id": "exam",
      "kicker": "CONTEXT EVIDENCE",
      "title": "材料应用",
      "summary": "4 题 · 用本篇材料作答并对照评分要点"
    },
    {
      "id": "sentences",
      "kicker": "SENTENCE LAB",
      "title": "长难句区",
      "summary": "3 句 · 逐字取自正文"
    },
    {
      "id": "recall",
      "kicker": "ACTIVE RECALL",
      "title": "主动回忆区",
      "summary": "6 卡 · 先想再看"
    },
    {
      "id": "review",
      "kicker": "25-WORD REVIEW",
      "title": "25词复盘区",
      "summary": "标记记忆状态"
    }
  ]
});
