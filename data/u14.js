// U14 · 5500 词｜原创示范单元（M-A-12：正文为原创撰写，非真题原文，不与任何考研阅读篇目对应）
// 证据字段（词频/词形统计）由母表直出（5500_D档考研阅读层全量名单_V0.1.csv Unit=14 行；提取件 _check\U14_25词语料统计提取.csv）。
// 正文定稿：_draft\U14_body_V1.0.md。字段骨架沿用已验收的 u13.js（22 顶层键）。
// 本单元母表「官方词形」与「规范词形」25/25 严格相等，manifest 零修正。
window.UnitRegistry.register({
  "id": "U14",
  "status": "official",
  "sequence": 14,
  "totalUnits": 112,
  "series": "考研核心2900词｜仿真语境记单词",
  "title": "The Register in the Foyer",
  "subtitle": "高频实词 · 原创示范单元 U14",
  "stage": "原创示范｜阅读证据（M-A）",
  "newWordCount": 25,
  "storage": {
    "namespace": "kaoyan5500:U14",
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
    "summary": "4 题 · 用本篇原创材料反推词义",
    "intro": "用本篇材料里的出现证据，<br>反推这个词该怎么用。",
    "note": "本篇正文为原创示范材料，非真题原文；词频与词形统计来自 2005–2025 英语一阅读语料。",
    "verifiedAt": "2026-10-18",
    "reviewStatus": "pending_human_review"
  },
  "goals": [
    "在地方档案、土地开发与公共记忆的语域中掌握 25 个高频实词",
    "吃透 hotel 的篇内密度与 B 级证据、consequence 的全复数形态、transform / exist / depend 的分词为主分布",
    "识别 current / order / subject 的同形多义，readers / opportunity 的大写边界，以及四词「已在500」的归属待裁定"
  ],
  "paragraphs": [
    {
      "id": "p1",
      "en": "The Bellevue is not a grand hotel. It has stood on the same strip of land since 1911, when the railway company built it for passengers who came for the air and stayed for the winter, and it has sixty-one rooms, forty of them available in February. The current owner, Eileen Prosser, inherited it from an aunt in 2009 and has run it, as she puts it, the way the tide runs: by noticing rather than by deciding. Guests still sign a leather-bound register in the foyer. There are forty-one volumes of it, and those volumes are the reason a doctoral student from the university first wrote to her.",
      "cn": "贝尔维尤算不上什么豪华酒店。它自 1911 年起就立在同一块地上——当年铁路公司建起它，是给那些来呼吸海风、并且留下来过冬的旅客住的——共有六十一间客房，二月里有四十间可以入住。现任主人艾琳·普罗瑟 2009 年从一位姑母手里继承了它，用她自己的话说，她经营这家店的方式就像潮水运行：靠观察，而不是靠决断。客人如今仍在门厅里那本皮面登记簿上签名。这样的簿子共有四十一册，而这四十一册，正是大学里一位博士生最初写信给她的原因。"
    },
    {
      "id": "p2",
      "en": "Tomás Reyer studies the social history of coastal towns, and he had spent two years on trains to reach archives that turned out to be incomplete. The Bellevue's register was different. In it, every guest since 1911 had written a name, a home town, and occasionally a sentence about the weather or the food. No reader had ever asked what such a record could prove. Tomás asked, and the answer took him four weeks, most of which he spent learning to read the handwriting: the ability to tell a capital L from a capital S turned out to matter more than the theory he had brought with him. Compared with tax records, the register was anecdotal. Compared with nothing, it was a spine.",
      "cn": "托马斯·雷耶研究沿海城镇的社会史，为了到达那些后来发现并不完整的档案所在地，他在火车上花掉了两年时间。贝尔维尤的登记簿不一样。在这本簿子里，1911 年以来的每一位客人都写下了姓名、籍贯，偶尔还有一句关于天气或饭菜的话。从来没有哪位读者问过：这样一份记录能证明什么。托马斯问了，而答案花了他四个星期——其中大部分时间他都在学着辨认笔迹：分清大写字母 L 和大写字母 S 的能力，结果比他带来的那套理论更重要。与税务记录相比，这本登记簿只是一些轶事。可与空无一物相比，它是一根脊梁。"
    },
    {
      "id": "p3",
      "en": "His first findings were modest and, to Eileen, obvious. The hotel had always depended on the railway, and when the branch line closed in 1963 the guests who replaced the railway passengers were largely families from the Midlands who came by car. What surprised her was the shape of the decline: the register did not thin out gradually. It emptied in three separate years, each time for a reason that had nothing to do with the hotel — a fuel shortage, a closure on the road, a summer of rain so persistent that the beach itself seemed to be leaving. The consequences were visible in the handwriting. After each gap the same names returned, older, with children, and then with grandchildren.",
      "cn": "他最初的发现并不惊人，对艾琳而言甚至是显而易见的。这家酒店一直依赖铁路；1963 年支线停运后，取代铁路旅客的那批客人，主要是中部地区开车前来的家庭。让她吃惊的是衰落的样子：登记簿并不是渐渐变薄的。它在三个不同的年份里被清空过，每一次的原因都与酒店无关——一次燃料短缺，一次公路封闭，还有一个雨水连绵到连海滩本身都像在退走的夏天。后果在笔迹里看得见。每一次空档之后，回来的都是同一批名字，人更老了，带着孩子，后来又带着孙辈。"
    },
    {
      "id": "p4",
      "en": "In April a letter arrived that changed the subject. A development company had bought the field behind the hotel and wanted the strip of land the Bellevue stood on, in order to build a spa and forty apartments. The offer was, by the standards of the town, enormous. It was also, Eileen discovered, largely theoretical: the land was subject to a coastal regulation passed in 2019 that limited new building within fifty metres of the high-water mark, and the Bellevue sat eleven metres inside that line. The company's answer was that the hotel could be transformed rather than demolished — kept as a facade, with the investment going into everything behind it. Eileen read the letter twice and felt the particular exhaustion of being offered an opportunity that required her to agree with someone else's idea of what her life had been.",
      "cn": "四月来了一封信，把话题整个换掉了。一家开发公司买下了酒店后面的那片田，又想要贝尔维尤所在的那一条地，用途是建一座水疗馆和四十套公寓。以这座镇子的标准衡量，这个报价数额惊人。艾琳后来发现，它同时也在很大程度上只是理论上的：这块地受 2019 年通过的一项海岸法规约束，该法规限制在高潮线五十米以内新建建筑，而贝尔维尤正坐在这条线以内十一米处。公司的答复是，酒店可以被改造，而不必拆掉——只保留立面，把投资花在它背后的一切上。艾琳把信读了两遍，感到一种特别的疲惫：有人递给她一个机会，而这机会要求她认同别人对她这一生的设想。"
    },
    {
      "id": "p5",
      "en": "What she felt, more precisely, was a sense that the decision had already been made somewhere else and was now being delivered to her in a pleasant envelope. She had a responsibility, she knew, to the forty-one volumes in the foyer, and to whatever they existed to prove. She telephoned Tomás, who came back in June with a further question: what would happen to the register if the building changed hands? No archive had offered to take it; the town museum had space for four volumes and no reader to work on them. The answer, when she finally reached it, was not the one the company expected. She would sell the field, keep the hotel, and give the register to the county record office on condition that it stayed in the town and stayed open to anyone who wanted to compare one decade with another.",
      "cn": "更准确地说，她的感受是：这个决定早就在别处做完了，现在只是被装在一只漂亮的信封里送到她手上。她明白自己对门厅里那四十一册负有责任，也对它们存在所要证明的东西负有责任。她给托马斯打了电话；他六月回来时，又带来了一个问题：如果这栋楼换了主人，登记簿会怎么样？没有任何档案馆提出要接收它；镇博物馆只有放四册的地方，也没有能整理它们的读者。她最终得出的答案，并不是公司预期的那个。她要卖掉那片田，留下酒店，把登记簿交给郡档案处，条件是它留在本镇，并向任何想把这一个十年与那一个十年作比较的人开放。"
    },
    {
      "id": "p6",
      "en": "The company built its spa on the field and, to its credit, did not build the apartments. The Bellevue still has sixty-one rooms and forty of them available in February. Tomás published his findings, which affected the way the town talked about itself for about a month and were then largely forgotten, as findings usually are. Eileen has not been asked to sell again. What remains, and what will remain after her, is the register: a record of who could afford to stay, kept by a hotel that could not afford to leave, and still, on a wet Tuesday, signed by whoever happens to be standing at the desk.",
      "cn": "公司在那片田上建了水疗馆，而且值得称道的是，他们没有建那四十套公寓。贝尔维尤仍然有六十一间客房，二月里仍有四十间可以入住。托马斯发表了他的研究结果；这些结果大约有一个月的时间里影响了这座镇子谈论自己的方式，随后就基本被遗忘了——研究结果通常都是这样。没有人再要求艾琳卖地。留下来的，以及在她之后仍会留下来的，是那本登记簿：一份关于谁付得起住店费用的记录，由一家付不起离开代价的酒店保存着，而且在一个下雨的星期二，仍会由碰巧站在前台的那个人签下名字。"
    }
  ],
  "vocabulary": [
    {
      "word": "available",
      "pos": "adj.",
      "contextMeaning": "可获得的；（房间）可入住的",
      "englishDefinition": "able to be used, bought or obtained; (of a room) free for someone to occupy",
      "collocation": "forty of them available in February　/　available to the public",
      "contextualExample": "forty of them available in February",
      "readingNote": "available(10)——10 次全部为本形，无复数、无比较级、无大写。出现 8 篇 / 7 年，但近 10 年只有 2 次，首次 2005、最近 2022，证据明显偏早期，不能表述为「近年高频词」。母表「500复现」列标记为「是」，且「机器候选等级」列同格写作「已在500」，属跨词库归属问题，待人工裁定，本轮不改词表。",
      "examEvidence": "总频次 10 次　·　出现 8 篇 / 7 年　·　近10年 2 次　·　首次 2005 / 最近 2022　｜　语料词形：available(10)　｜　母表标记：已在500",
      "examTips": "available 常作表语或后置定语（the rooms available），不用 an available room 时更常写 a vacant room；be available to sb＝可供某人使用；名词为 availability。",
      "forms": [
        "availability"
      ]
    },
    {
      "word": "finding",
      "pos": "n.",
      "contextMeaning": "发现；（研究的）结果",
      "englishDefinition": "a piece of information discovered as the result of study or investigation",
      "collocation": "His first findings were modest　/　the findings of the survey",
      "contextualExample": "His first findings were modest and, to Eileen, obvious",
      "readingNote": "finding(7)/findings(3)——单数 7、复数 3。finding 同时是动词 find 的 -ing 形式，统计只记词形、不分词性，因此不能说「名词占 7 次」。机器候选等级 A。",
      "examEvidence": "总频次 10 次　·　出现 8 篇 / 7 年　·　近10年 2 次　·　首次 2008 / 最近 2023　｜　语料词形：finding(7)　findings(3)　｜　机器候选等级 A",
      "examTips": "表示「研究结果」时几乎总用复数 findings；finding 另有「裁定 / 判决」义；注意与 finding out（查明）这一动词短语区分。",
      "forms": [
        "findings"
      ]
    },
    {
      "word": "stay",
      "pos": "v./n.",
      "contextMeaning": "停留；留宿（v.）；逗留（n.）",
      "englishDefinition": "to remain in a place rather than leave; a period of time spent somewhere",
      "collocation": "stayed for the winter　/　a short stay",
      "contextualExample": "passengers who came for the air and stayed for the winter",
      "readingNote": "stay(8)/stayed(2)——原形 8、过去式 2。10 次散在 9 篇 / 8 年，表面分布很广，但近 10 年只有 1 次，是本单元「早期集中」最极端的一个，不能因为篇数多就说「近年常见」。机器候选等级 A。",
      "examEvidence": "总频次 10 次　·　出现 9 篇 / 8 年　·　近10年 1 次　·　首次 2005 / 最近 2022　｜　语料词形：stay(8)　stayed(2)　｜　机器候选等级 A",
      "examTips": "stay 后直接接地点或时间，不加介词（stay home / stay three days）；stay up＝熬夜；stay with sb＝住在某人处。",
      "forms": [
        "stays",
        "staying"
      ]
    },
    {
      "word": "responsibility",
      "pos": "n.",
      "contextMeaning": "责任；职责",
      "englishDefinition": "a duty to deal with something or to take care of someone",
      "collocation": "a responsibility to the volumes　/　take responsibility for",
      "contextualExample": "She had a responsibility, she knew, to the forty-one volumes in the foyer",
      "readingNote": "responsibility(9)——9 次全部为本形，无复数 responsibilities。只落在 6 篇 / 5 年，但近 10 年占 8 次，是本单元「近年突增」最明显的一个，与 stay / available 的早期集中方向相反。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 6 篇 / 5 年　·　近10年 8 次　·　首次 2007 / 最近 2025　｜　语料词形：responsibility(9)　｜　机器候选等级 A",
      "examTips": "take responsibility for sth＝对…负责；a sense of responsibility；形容词 responsible 与 responsive（反应快的）常被混淆。",
      "forms": [
        "responsibilities",
        "responsible"
      ]
    },
    {
      "word": "land",
      "pos": "n./v.",
      "contextMeaning": "土地（n.）；着陆、落到（v.）",
      "englishDefinition": "the surface of the earth, or an area of ground owned by someone; to come down to the ground",
      "collocation": "the same strip of land　/　land on the beach",
      "contextualExample": "the same strip of land since 1911",
      "readingNote": "land(7)/landed(2)——名词「土地」与动词过去式 landed「着陆 / 落到」混装在同一词形统计里，只能按词形报数，不能按词性归属。7 篇 / 7 年、近 10 年 7 次，分布均匀。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 7 篇 / 7 年　·　近10年 7 次　·　首次 2008 / 最近 2025　｜　语料词形：land(7)　landed(2)　｜　机器候选等级 A",
      "examTips": "land 作「土地」通常不可数（a piece of land），作「国土」可加 -s（foreign lands）；land a job＝弄到一份工作；landing 为名词。",
      "forms": [
        "lands",
        "landed",
        "landing"
      ]
    },
    {
      "word": "regulation",
      "pos": "n.",
      "contextMeaning": "法规；规章；监管、调节",
      "englishDefinition": "an official rule made by a government or authority; the act of controlling an activity",
      "collocation": "a coastal regulation passed in 2019　/　government regulation of the industry",
      "contextualExample": "a coastal regulation passed in 2019",
      "readingNote": "regulations(5)/regulation(4)——复数略多，但两类形式语义不同：复数多指「一批具体规定」，单数为不可数的「监管 / 调节」，不能合并成「同一个意思出现 9 次」。首次 2012 是本单元最晚，9 次中近 10 年占 7 次。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 7 篇 / 6 年　·　近10年 7 次　·　首次 2012 / 最近 2024　｜　语料词形：regulations(5)　regulation(4)　｜　机器候选等级 A",
      "examTips": "regulations 复数＝具体规章；regulation 不可数＝监管行为；comply with regulations；动词 regulate、形容词 regulatory。",
      "forms": [
        "regulations",
        "regulate",
        "regulatory"
      ]
    },
    {
      "word": "sense",
      "pos": "n./v.",
      "contextMeaning": "感觉；意识（n.）；感觉到（v.）",
      "englishDefinition": "a feeling or awareness; the meaning of something; to become aware of something",
      "collocation": "a sense that the decision had been made　/　make sense of",
      "contextualExample": "a sense that the decision had already been made somewhere else",
      "readingNote": "sense(8)/sensing(1)——sensing(1) 是动词 -ing 形式，说明 9 次里至少 1 次为动词用法；其余 8 次不分「感觉 / 意义 / 理智」三种义项，统计只能给词形，不能给义项分布。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 7 篇 / 6 年　·　近10年 7 次　·　首次 2005 / 最近 2024　｜　语料词形：sense(8)　sensing(1)　｜　机器候选等级 A",
      "examTips": "make sense＝有道理；a sense of＋抽象名词（a sense of duty）；in a sense＝在某种意义上；sensible（明智的）与 sensitive（敏感的）不可互换。",
      "forms": [
        "senses",
        "sensed",
        "sensing",
        "sensible",
        "sensitive"
      ]
    },
    {
      "word": "further",
      "pos": "adj./adv./v.",
      "contextMeaning": "进一步的；更远地；促进",
      "englishDefinition": "additional; at a greater distance; to help something develop",
      "collocation": "a further question　/　further back",
      "contextualExample": "came back in June with a further question",
      "readingNote": "further(8)/Further(1)——Further(1) 首字母大写，仅凭词形统计无法判定是句首大写还是固定名称，按专名边界处理，不计入普通形容词 / 副词证据。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 7 篇 / 7 年　·　近10年 6 次　·　首次 2008 / 最近 2023　｜　语料词形：further(8)　Further(1)　｜　机器候选等级 A",
      "examTips": "further 既是 far 的比较级，也可独立作「进一步的」；further to your letter 为商务信函套语；表距离时 farther 与 further 通用，表「进一步」只用 further。",
      "forms": [
        "furthest"
      ]
    },
    {
      "word": "order",
      "pos": "n./v.",
      "contextMeaning": "顺序；命令；订单（n.）；命令、订购（v.）",
      "englishDefinition": "the arrangement of things in a sequence; an instruction that must be obeyed; to ask for goods",
      "collocation": "in order to build a spa　/　the order of the names",
      "contextualExample": "in order to build a spa and forty apartments",
      "readingNote": "order(9)——9 次全部为本形，无 orders / ordered。该词条至少混装三种义项（顺序 / 命令 / 订单），统计只记词形，不能据此判断哪一义为主，属「同形多义」而非「单义高频」。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 6 篇 / 5 年　·　近10年 6 次　·　首次 2010 / 最近 2021　｜　语料词形：order(9)　｜　机器候选等级 A",
      "examTips": "in order to do＝为了做；out of order＝出故障；order sb to do sth；in order that＋从句（常带情态动词）。",
      "forms": [
        "orders",
        "ordered",
        "ordering"
      ]
    },
    {
      "word": "reach",
      "pos": "v./n.",
      "contextMeaning": "到达；够到（v.）；可及范围（n.）",
      "englishDefinition": "to arrive at a place or level; to stretch out for something; the distance within which something can be touched",
      "collocation": "to reach archives　/　reach a decision",
      "contextualExample": "spent two years on trains to reach archives",
      "readingNote": "reach(6)/reached(2)/reaching(1)——三种形态都有：原形 6、过去式 / 过去分词 2、-ing 1。reach 既可及物（reach a decision）又可作名词（within reach），统计不分词性。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 7 篇 / 6 年　·　近10年 6 次　·　首次 2008 / 最近 2025　｜　语料词形：reach(6)　reached(2)　reaching(1)　｜　机器候选等级 A",
      "examTips": "reach＋地点，不加 to（reach the station）；reach a conclusion / decision；beyond the reach of＝超出…的范围；reach for＝伸手去拿。",
      "forms": [
        "reaches",
        "reached",
        "reaching"
      ]
    },
    {
      "word": "affect",
      "pos": "v.",
      "contextMeaning": "影响；使受到感染",
      "englishDefinition": "to produce a change in someone or something",
      "collocation": "affected the way the town talked　/　be affected by",
      "contextualExample": "which affected the way the town talked about itself",
      "readingNote": "affect(5)/affected(3)/affecting(1)——原形、过去式 / 过去分词、-ing 三种形态齐全，属「形态齐全」而非「单一形态」。母表「500复现」列标记为「是」，等级列同格写作「已在500」，属跨词库归属，待人工裁定。",
      "examEvidence": "总频次 9 次　·　出现 7 篇 / 6 年　·　近10年 5 次　·　首次 2008 / 最近 2022　｜　语料词形：affect(5)　affected(3)　affecting(1)　｜　母表标记：已在500",
      "examTips": "affect 是动词，effect 多作名词（have an effect on）；affect 另有「装作」义（affect indifference）；affected 作形容词时意为「做作的」，与「受影响的」同形。",
      "forms": [
        "affects",
        "affected",
        "affecting",
        "effect"
      ]
    },
    {
      "word": "hotel",
      "pos": "n.",
      "contextMeaning": "酒店；旅馆",
      "englishDefinition": "a building where people pay to stay overnight",
      "collocation": "not a grand hotel　/　stay at a hotel",
      "contextualExample": "The Bellevue is not a grand hotel",
      "readingNote": "hotel(6)/hotels(3)——单数 6、复数 3。9 次只落在 4 篇 / 4 个年份，篇内密度是本单元最高，机器候选等级 B（证据强度低于 A），不能表述为「广泛出现」。",
      "examEvidence": "总频次 9 次　·　出现 4 篇 / 4 年　·　近10年 5 次　·　首次 2006 / 最近 2023　｜　语料词形：hotel(6)　hotels(3)　｜　机器候选等级 B",
      "examTips": "stay at / in a hotel；hotel 前用 at 表「住店」，用 in 强调「在建筑内」；注意 hospitality（款待业）与 hospital 拼写接近。",
      "forms": [
        "hotels"
      ]
    },
    {
      "word": "transform",
      "pos": "v.",
      "contextMeaning": "使转变；改造",
      "englishDefinition": "to change something completely, usually into a better form",
      "collocation": "could be transformed rather than demolished　/　transform A into B",
      "contextualExample": "the hotel could be transformed rather than demolished",
      "readingNote": "transformed(3)/transforming(3)/transform(2)/transforms(1)——分词形式合计 6 次，占 2/3，原形只有 2 次：语料中该词主要以被动或分词定语出现，不能按「原形 2 次」低估其活跃度。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 6 篇 / 5 年　·　近10年 5 次　·　首次 2007 / 最近 2024　｜　语料词形：transformed(3)　transforming(3)　transform(2)　transforms(1)　｜　机器候选等级 A",
      "examTips": "transform A into B；be transformed from A into B；名词 transformation；注意与 transfer（转移）、transmit（传送）区分。",
      "forms": [
        "transformed",
        "transforming",
        "transforms",
        "transformation"
      ]
    },
    {
      "word": "answer",
      "pos": "n./v.",
      "contextMeaning": "答案；回答（n.）；回答、答复（v.）",
      "englishDefinition": "a reply to a question; to reply to someone or to a question",
      "collocation": "the answer took him four weeks　/　answer a question",
      "contextualExample": "the answer took him four weeks",
      "readingNote": "answer(6)/answers(2)/answering(1)——名词单数 6 次为主，复数 2 次，-ing 形式 1 次（可能是动名词）。answer 名动同形，统计不分。8 篇 / 8 年、近 10 年只有 4 次。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 8 篇 / 8 年　·　近10年 4 次　·　首次 2005 / 最近 2025　｜　语料词形：answer(6)　answers(2)　answering(1)　｜　机器候选等级 A",
      "examTips": "the answer to a question（介词用 to，不用 of）；answer for＝对…负责；answer to＝符合、与…相符（answer to a description）。",
      "forms": [
        "answers",
        "answered",
        "answering"
      ]
    },
    {
      "word": "consequence",
      "pos": "n.",
      "contextMeaning": "后果；结果",
      "englishDefinition": "a result of an action or situation, especially a bad one",
      "collocation": "The consequences were visible　/　as a consequence of",
      "contextualExample": "The consequences were visible in the handwriting",
      "readingNote": "consequences(9)——9 次全部是复数，单数 consequence 出现 0 次。词形单一说明语料里该词几乎总以复数指「一系列后果」，但不能由此推断它没有单数用法。母表「500复现」列标记「是」，等级列同格写作「已在500」，待人工裁定。",
      "examEvidence": "总频次 9 次　·　出现 9 篇 / 7 年　·　近10年 4 次　·　首次 2005 / 最近 2024　｜　语料词形：consequences(9)　｜　母表标记：已在500",
      "examTips": "as a consequence of＝由于；in consequence＝因此；of little consequence＝无关紧要；consequent 是形容词，consequently 是副词。",
      "forms": [
        "consequences",
        "consequent",
        "consequently"
      ]
    },
    {
      "word": "current",
      "pos": "adj./n.",
      "contextMeaning": "当前的、现行的（adj.）；水流、电流（n.）",
      "englishDefinition": "happening or existing now; a flow of water, air or electricity",
      "collocation": "The current owner　/　an electric current",
      "contextualExample": "The current owner, Eileen Prosser",
      "readingNote": "current(9)——9 次全部为本形，无 currents、无比较级。形容词「当前的」与名词「水流 / 电流 / 趋势」同形，统计无法区分义项，属典型同形多义。8 篇 / 8 年，分布均匀。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 8 篇 / 8 年　·　近10年 4 次　·　首次 2006 / 最近 2025　｜　语料词形：current(9)　｜　机器候选等级 A",
      "examTips": "current 作形容词只表「当前的」，不表「流行的」（后者用 popular / prevalent）；副词 currently；注意 current 与 currency（货币）同源不同义。",
      "forms": [
        "currents",
        "currently"
      ]
    },
    {
      "word": "exist",
      "pos": "v.",
      "contextMeaning": "存在；生存",
      "englishDefinition": "to be real or present; to live, especially with difficulty",
      "collocation": "they existed to prove　/　exist on a small income",
      "contextualExample": "to whatever they existed to prove",
      "readingNote": "existing(4)/exist(2)/exists(2)/existed(1)——existing 占 4 次，是最常见形式，多作前置定语（existing rules）；原形仅 2 次。只按原形计数会严重低估该词活跃度。9 篇 / 9 年，是本单元分布最广的一个。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 9 篇 / 9 年　·　近10年 4 次　·　首次 2005 / 最近 2025　｜　语料词形：existing(4)　exist(2)　exists(2)　existed(1)　｜　机器候选等级 A",
      "examTips": "there exist(s)＋名词是正式文体中的存在句；exist on＝靠…生存；existing 作定语意为「现有的」，与 existent 语义重叠但更常用。",
      "forms": [
        "exists",
        "existed",
        "existing",
        "existence"
      ]
    },
    {
      "word": "reader",
      "pos": "n.",
      "contextMeaning": "读者；审读者",
      "englishDefinition": "a person who reads, especially one who reads a particular publication",
      "collocation": "No reader had ever asked　/　a regular reader of the paper",
      "contextualExample": "No reader had ever asked what such a record could prove",
      "readingNote": "readers(4)/reader(3)/Readers(2)——Readers(2) 首字母大写，疑为期刊名（如 Reader's Digest 一类）或句首大写，按专名边界处理，不计入普通名词证据。可用证据为 readers(4) 与 reader(3) 共 7 次。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 8 篇 / 7 年　·　近10年 4 次　·　首次 2010 / 最近 2022　｜　语料词形：readers(4)　reader(3)　Readers(2)　｜　机器候选等级 A",
      "examTips": "reader 可指「读者」也可指「读本」（a French reader）；readership＝读者群；注意与 readership 这类集合名词作主语时的单复数处理。",
      "forms": [
        "readers"
      ]
    },
    {
      "word": "ability",
      "pos": "n.",
      "contextMeaning": "能力；才能",
      "englishDefinition": "the physical or mental power to do something",
      "collocation": "the ability to tell a capital L　/　the ability to do sth",
      "contextualExample": "the ability to tell a capital L from a capital S",
      "readingNote": "ability(8)/abilities(1)——单数 8 次占绝对多数，复数 1 次。母表「500复现」列标记「是」，等级列同格写作「已在500」，属跨词库归属，待人工裁定，本轮不改词表。9 篇 / 8 年，分布均匀。",
      "examEvidence": "总频次 9 次　·　出现 9 篇 / 8 年　·　近10年 3 次　·　首次 2007 / 最近 2023　｜　语料词形：ability(8)　abilities(1)　｜　母表标记：已在500",
      "examTips": "the ability to do sth（不用 ability of doing）；to the best of one's ability；able 为形容词，enable 为动词，disable 表「使失能」。",
      "forms": [
        "abilities",
        "able"
      ]
    },
    {
      "word": "compare",
      "pos": "v.",
      "contextMeaning": "比较；相比",
      "englishDefinition": "to examine two or more things in order to see how they are alike or different",
      "collocation": "Compared with tax records　/　compare A with B",
      "contextualExample": "Compared with tax records, the register was anecdotal",
      "readingNote": "compared(6)/compare(2)/compares(1)——过去分词 compared 占 6 次，其中多数应是 Compared with / compared to 这类句首或插入结构，说明语料里该词主要作「比较状语」使用，而不是作谓语。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 8 篇 / 8 年　·　近10年 3 次　·　首次 2008 / 最近 2025　｜　语料词形：compared(6)　compare(2)　compares(1)　｜　机器候选等级 A",
      "examTips": "compare A with B＝比较两者异同；compare A to B＝把 A 比作 B；compared with / to 作状语时逻辑主语须与主句一致；名词 comparison。",
      "forms": [
        "compared",
        "compares",
        "comparing",
        "comparison"
      ]
    },
    {
      "word": "depend",
      "pos": "v.",
      "contextMeaning": "依赖；取决于",
      "englishDefinition": "to be decided by something else; to need someone or something in order to survive",
      "collocation": "had always depended on the railway　/　depend on",
      "contextualExample": "The hotel had always depended on the railway",
      "readingNote": "depend(3)/depending(2)/depends(2)/depended(1)/Depending(1)——Depending(1) 首字母大写，多为句首 Depending on 的常规大写，也可能属固定表述。原形仅 3 次，各屈折形式分散，单看原形会低估使用频率。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 8 篇 / 7 年　·　近10年 3 次　·　首次 2006 / 最近 2023　｜　语料词形：depend(3)　depending(2)　depends(2)　depended(1)　Depending(1)　｜　机器候选等级 A",
      "examTips": "depend on / upon；That depends＝视情况而定；dependent 是形容词，dependant 是「受抚养者」（英式拼写区分）；depending on 作状语时逻辑主语须一致。",
      "forms": [
        "depends",
        "depended",
        "depending",
        "dependent"
      ]
    },
    {
      "word": "investment",
      "pos": "n.",
      "contextMeaning": "投资；投资额",
      "englishDefinition": "the act of putting money into something to make a profit; the money put in",
      "collocation": "the investment going into everything behind it　/　make an investment in",
      "contextualExample": "with the investment going into everything behind it",
      "readingNote": "investment(9)——9 次全部为本形，无复数 investments，是本单元第三个「单一形态」词条（另两个为 consequence、largely）。8 篇 / 7 年，近 10 年 3 次，首次 2007、最近 2021。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 8 篇 / 7 年　·　近10年 3 次　·　首次 2007 / 最近 2021　｜　语料词形：investment(9)　｜　机器候选等级 A",
      "examTips": "make an investment in；return on investment（ROI）；invest 为动词，investor 为「投资者」；investment 既可为可数（an investment）也可为不可数（外资本身）。",
      "forms": [
        "investments",
        "invest",
        "investor"
      ]
    },
    {
      "word": "largely",
      "pos": "adv.",
      "contextMeaning": "主要地；大体上",
      "englishDefinition": "mostly; to a great extent",
      "collocation": "were then largely forgotten　/　largely because of",
      "contextualExample": "were then largely forgotten",
      "readingNote": "largely(9)——9 次全部为本形，无比较级、无大写，是本单元词形最单纯的一个。9 篇 / 8 年、近 10 年 3 次，分布均匀但近年偏少。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 9 篇 / 8 年　·　近10年 3 次　·　首次 2005 / 最近 2025　｜　语料词形：largely(9)　｜　机器候选等级 A",
      "examTips": "largely＝mostly，不表示「大」（不用 large 的副词义去理解）；largely because of / due to 是常见搭配；注意与 at large（逍遥法外 / 总体上）区分。",
      "forms": []
    },
    {
      "word": "opportunity",
      "pos": "n.",
      "contextMeaning": "机会；时机",
      "englishDefinition": "a situation that makes it possible to do something",
      "collocation": "being offered an opportunity　/　an opportunity to do sth",
      "contextualExample": "being offered an opportunity that required her to agree",
      "readingNote": "opportunities(5)/opportunity(3)/Opportunities(1)——复数 5、单数 3、Opportunities(1) 首字母大写疑为标题或句首，按专名 / 版式边界处理，不计入普通名词证据。首次 2007、最近 2020，最近年份是本单元最早的一个。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 8 篇 / 6 年　·　近10年 2 次　·　首次 2007 / 最近 2020　｜　语料词形：opportunities(5)　opportunity(3)　Opportunities(1)　｜　机器候选等级 A",
      "examTips": "an opportunity to do sth / of doing sth；take / seize an opportunity；opportunity 与 chance 语域不同，前者更正式；注意不要写 opportunity for doing 之外的生造结构。",
      "forms": [
        "opportunities"
      ]
    },
    {
      "word": "subject",
      "pos": "n./adj./v.",
      "contextMeaning": "主题、科目、受试者（n.）；受…支配的（adj.）；使遭受（v.）",
      "englishDefinition": "the thing being discussed or studied; likely to be affected by something; to force someone to experience something",
      "collocation": "was subject to a coastal regulation　/　change the subject",
      "contextualExample": "the land was subject to a coastal regulation",
      "readingNote": "subject(5)/subjects(4)——单数 5、复数 4。该词条至少混装三种词性：名词（主题 / 科目 / 受试者 / 主语）、形容词短语 be subject to（受…约束）、动词 subject sb to（使遭受），统计只记词形，无法判断义项与词性分布，是本单元同形多义最严重的一个。机器候选等级 A。",
      "examEvidence": "总频次 9 次　·　出现 8 篇 / 6 年　·　近10年 2 次　·　首次 2007 / 最近 2023　｜　语料词形：subject(5)　subjects(4)　｜　机器候选等级 A",
      "examTips": "be subject to＋名词＝受…约束 / 易受…影响（subject 为形容词，不接 -ed）；subject sb to sth＝使某人遭受；change the subject＝换个话题；注意 subject 与 object 在语法术语中的对立。",
      "forms": [
        "subjects",
        "subjected",
        "subjective"
      ]
    }
  ],
  "questions": [
    {
      "id": "q1",
      "number": 1,
      "type": "细节题",
      "paragraphId": "p1",
      "prompt": "According to the first paragraph, why did the doctoral student first write to Eileen?",
      "options": {
        "A": "Because of the forty-one volumes of the hotel's register",
        "B": "Because the hotel had sixty-one rooms and few winter guests",
        "C": "Because he was studying the railway that once served the town",
        "D": "Because his own university archive had turned out to be incomplete"
      },
      "correctAnswer": "A",
      "locationText": "those volumes are the reason a doctoral student from the university first wrote to her",
      "retryHint": "看 p1 最后一句：reason 后面紧跟的就是原因。",
      "analysis": {
        "answer": "A",
        "answerDetail": "p1 末句写明 There are forty-one volumes of it, and those volumes are the reason a doctoral student from the university first wrote to her，原因直接指向登记簿本身（四十一位客人留下的四十一册）。B 的房数与冬季客人只是背景，不是写信原因；C 混淆了铁路的作用——铁路是酒店客流的历史条件，不是研究的切入点；D 把 p2 中托马斯过去两年的经历（档案不完整）误当成写信动机，而那件事发生在他接触这本登记簿之前，且与「为什么写信给艾琳」无关。",
        "location": "第 1 段 末句",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 A",
            "content": "定位句是 those volumes are the reason ... first wrote to her，把原因明确落在 volumes 上。A 用 the forty-one volumes of the hotel's register 复述同一对象，属同义改写。B 属于用背景信息充当因果；C 把「铁路公司建了这栋楼」的历史事实误置为研究动机；D 的时间与主体都不对：档案不完整是托马斯过去的遭遇，不是他写信的原因。"
          },
          {
            "title": "怎么定位",
            "content": "题干关键词 first wrote to her 与原文 last 句几乎逐词对应，属直接定位题。段首两句交代建筑与房数，第三句交代现任主人，第四、五句才是「登记簿」这条线索，答案必落在最后一句。"
          }
        ]
      }
    },
    {
      "id": "q2",
      "number": 2,
      "type": "推理判断题",
      "paragraphId": "p3",
      "prompt": "The pattern of names after each gap in the register suggests that",
      "options": {
        "A": "the hotel replaced its clientele completely after 1963",
        "B": "the road closures did more damage than the other two events",
        "C": "the same families kept coming back even when travelling had become harder",
        "D": "the handwriting deteriorated because the guests were growing older"
      },
      "correctAnswer": "C",
      "locationText": "After each gap the same names returned, older, with children, and then with grandchildren",
      "retryHint": "注意 older, with children, and then with grandchildren 这三个递进成分。",
      "analysis": {
        "answer": "C",
        "answerDetail": "p3 先说登记簿不是渐渐变薄，而是在三个年份被清空，原因都与酒店无关（燃料短缺、公路封闭、多雨的夏天）；随后写 After each gap the same names returned, older, with children, and then with grandchildren。同一批名字跨代返回，说明客源并未被替换，而是出行条件变难之后仍然回来。A 与 same names 直接冲突；B 原文把三次事件并列，没有任何一次被写成更严重；D 把 older 误读为「笔迹因年迈而变差」，而 older 修饰的是返回的客人本人。",
        "location": "第 3 段 末句",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 C",
            "content": "推理的落点是「改名与不改名」：如果客源被替换，登记簿上应出现一批新名字；原文强调 same names returned，并且用 older → with children → with grandchildren 标出跨代连续性。C 把这一观察概括为「出行更难时仍然回来」。A 与之相反；B 属无据比较；D 偷换主语，把 older 从「客人」挪到「笔迹」。"
          },
          {
            "title": "怎么定位",
            "content": "题干关键词 after each gap 只在段末出现一次，且紧跟 same names returned。推理题要区分「作者写的观察」与「作者未写的比较」：本段三次事件是并列列举，没有程度差异的表述。"
          }
        ]
      }
    },
    {
      "id": "q3",
      "number": 3,
      "type": "细节推断题",
      "paragraphId": "p4",
      "prompt": "By proposing to keep the hotel \"as a facade\", the company indicates that it",
      "options": {
        "A": "intended to preserve the register along with the building",
        "B": "valued the building's appearance more than the business inside it",
        "C": "had already obtained permission to build inside the coastal line",
        "D": "wanted Eileen to remain as manager of the new spa"
      },
      "correctAnswer": "B",
      "locationText": "kept as a facade, with the investment going into everything behind it",
      "retryHint": "facade 是「立面」，后面的 everything behind it 才是钱要去的地方。",
      "analysis": {
        "answer": "B",
        "answerDetail": "p4 写公司答复：the hotel could be transformed rather than demolished — kept as a facade, with the investment going into everything behind it。保留立面、把钱投在立面之后的一切，意味着保留的只是外观，内部功能被整体替换，因此 B 成立。A 与原文无关：登记簿在 p5 才成为争点，公司从未提及；C 与原文相反，法规限制正是公司方案的障碍，公司并未取得许可，只是换了说法；D 全文没有任何留任安排。",
        "location": "第 4 段 第 5 句",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 B",
            "content": "facade 一词本身已经点明「只剩外壳」：kept as a facade 与 the investment going into everything behind it 构成对照——保留的是可见的外表，投入的是不可见的内部。B 用 valued ... more than 概括这一取舍。A 属于把后文争议前移；C 把「规避限制的说法」读成「已经获批」；D 属无中生有。"
          },
          {
            "title": "怎么定位",
            "content": "题干引号内 as a facade 是原文原词，可直接定位。破折号后的 kept as a facade 是对 transformed rather than demolished 的解释，读引语题要顺着破折号读完解释部分，再判断态度。"
          }
        ]
      }
    },
    {
      "id": "q4",
      "number": 4,
      "type": "主旨观点题",
      "paragraphId": "p6",
      "prompt": "Which statement best captures the author's view of the register?",
      "options": {
        "A": "It is a commercial asset that should have been sold with the field",
        "B": "It is an incomplete archive of interest only to academic historians",
        "C": "It is a legal document proving the hotel's right to the land",
        "D": "It is a modest record that outlasts the people who keep it"
      },
      "correctAnswer": "D",
      "locationText": "a record of who could afford to stay, kept by a hotel that could not afford to leave",
      "retryHint": "注意结尾 kept by ... could not afford to leave 这组对照。",
      "analysis": {
        "answer": "D",
        "answerDetail": "p6 结尾把登记簿定义为 a record of who could afford to stay, kept by a hotel that could not afford to leave，并在前一句写 What remains, and what will remain after her, is the register。afford to stay 与 afford to leave 构成对照：客人有钱来去，酒店没钱离开，而记录本身留了下来。D 同时保留「不起眼」（a record，不是资产或法律文件）与「比人更久」（outlasts）两层。A 与 p5 的决定相反——艾琳卖田、留下登记簿；B 与 p2 的「与空无一物相比它是一根脊梁」相悖，且托马斯的研究正是要说明它对非学术读者也有意义；C 全文没有任何法律效力主张。",
        "location": "第 6 段 末句",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 D",
            "content": "结尾句的结构是关键：a record of who could afford to stay（记录对象）＋ kept by a hotel that could not afford to leave（保存者）＋ still ... signed（仍在被使用）。作者既没有把它说成资产（A）或证据（C），也没有把它限定为学术材料（B），而是强调它作为「记录」的持续性。D 的 modest 对应 a record 的朴素，outlasts 对应 what will remain after her。"
          },
          {
            "title": "怎么定位",
            "content": "主旨题读结尾段时，先找作者自己的判断句，而不是人物的话。p6 前两句交代公司行为与酒店现状，第三句写研究结果被遗忘，第四句写艾琳不再被要求卖地，最后一句才是作者的定论，也是唯一含评价性对照的句子。"
          }
        ]
      }
    }
  ],
  "examPractice": [
    {
      "id": "e1",
      "number": 1,
      "type": "词形分布",
      "paragraphId": "p4",
      "prompt": "transform 在母表语料中累计 9 次，词形为 transformed(3) / transforming(3) / transform(2) / transforms(1)。关于这组统计，下列判断正确的是：",
      "options": {
        "A": "四种词形分布平均，说明该词各形式在语料中同样常见",
        "B": "分词形式 transformed 与 transforming 合计 6 次，占三分之二，说明语料中该词以分词 / 被动用法为主",
        "C": "transforms(1) 说明该词在语料中只作第三人称单数谓语",
        "D": "原形 transform 只有 2 次，因此该词不应算作高频实词"
      },
      "correctAnswer": "B",
      "locationText": "the hotel could be transformed rather than demolished",
      "retryHint": "把四个数字排一下：3 / 3 / 2 / 1，看哪一类合计最多。",
      "analysis": {
        "answer": "B",
        "answerDetail": "母表原值：总频次 9、出现 6 篇 / 5 年、近 10 年 5 次、首次 2007 / 最近 2024，词形为 transformed(3)、transforming(3)、transform(2)、transforms(1)。过去分词与现在分词合计 6 次，占 9 次的三分之二，说明语料中该词主要出现在被动结构或分词定语里。A 错在「平均」——3/3/2/1 并不平均；C 由 1 次第三人称单数推出「只作谓语」属过度推断，分词形式同样可以作谓语的一部分；D 混淆了「原形次数」与「整词频次」，9 次是整词频次，不是原形频次。",
        "location": "第 4 段 第 5 句（教学用法）",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 B",
            "content": "统计口径是「同词条下各词形分别计数」。transformed(3) 与 transforming(3) 合计 6，占 9 次的 2/3，且这两类形式在语料中多见于 be transformed / transforming 一类结构，故可概括为「以分词 / 被动用法为主」。A 与 3/3/2/1 的实际分布冲突；C 把一次词形当成全部用法；D 用原形次数替代整词频次，是本单元最容易犯的统计错误（transform / exist / depend 三词都存在原形偏少的情况）。"
          },
          {
            "title": "实测数据",
            "content": "母表 Unit=14 第 13 行：总频次 9；出现篇数 6；出现年份数 5；近10年频次 5；首次年份 2007；最近年份 2024；考研阅读实际词形 transformed(3)、transforming(3)、transform(2)、transforms(1)；机器候选等级 A；500复现 否；锚点 2008-T2；锚点覆盖本 Unit 词数 7。"
          }
        ]
      }
    },
    {
      "id": "e2",
      "number": 2,
      "type": "词形单一性",
      "paragraphId": "p3",
      "prompt": "consequence 在母表语料中累计 9 次，词形只有 consequences(9)，单数 consequence 出现 0 次。关于这组统计，下列判断正确的是：",
      "options": {
        "A": "单数出现 0 次，说明该词在语料中不可数",
        "B": "9 次全为复数，说明该词只用于负面后果",
        "C": "既然只有一种词形，该词的义项不存在歧义",
        "D": "9 次全部为复数，说明该词在本语料中固定以复数形式出现，但不能据此推断它没有单数用法"
      },
      "correctAnswer": "D",
      "locationText": "The consequences were visible in the handwriting",
      "retryHint": "区分「本语料里的词形分布」与「这个词本身的语法可能性」。",
      "analysis": {
        "answer": "D",
        "answerDetail": "母表原值：总频次 9、出现 9 篇 / 7 年、近 10 年 4 次、首次 2005 / 最近 2024，词形只有 consequences(9)。词形单一只能说明本语料中的实际分布，不能反推语法性质：consequence 既可数也可作不可数抽象名词，单数用法在别处完全存在。D 精确区分了这两件事——一是「本语料固定以复数出现」（可由 9/9 证明），二是「不能推断没有单数用法」（统计只覆盖这 2872 词的语料切片）。A 把「语料中未出现」当成「语言中不存在」；B 由词形推语义，复数化并不等于「只用于负面」；C 更明显——义项歧义与词形数量无关（同形多义的 order、subject 在本单元就是反例）。",
        "location": "第 3 段 末段第 4 句（教学用法）",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 D",
            "content": "D 的表述精确区分了两件事：一是「本语料固定以复数出现」（可由 9/9 证明），二是「不能推断没有单数用法」（统计只覆盖这 2872 词的语料切片）。A 把语料事实升级为语言事实；B 把词形问题偷换成语义色彩；C 把词形单一与义项单一混为一谈。"
          },
          {
            "title": "实测数据",
            "content": "母表 Unit=14 第 15 行：总频次 9；出现篇数 9；出现年份数 7；近10年频次 4；首次年份 2005；最近年份 2024；考研阅读实际词形 consequences(9)；机器候选等级列写作「已在500」；500复现 是；锚点 2008-T2；覆盖 7。"
          }
        ]
      }
    },
    {
      "id": "e3",
      "number": 3,
      "type": "密度与等级",
      "paragraphId": "p1",
      "prompt": "hotel 在母表语料中累计 9 次，词形为 hotel(6) / hotels(3)，只出现在 4 篇 / 4 个年份，机器候选等级为 B。关于这组统计，下列判断正确的是：",
      "options": {
        "A": "9 次摊在 9 篇里，说明该词在语料中稳定复现",
        "B": "4 篇 / 4 年说明篇内密度较高，且等级 B 表示证据强度低于 A，不能表述为「广泛出现」",
        "C": "等级 B 说明该词不属于 D 档",
        "D": "hotel 与 hotels 词形不同，应拆成两个词条分别统计"
      },
      "correctAnswer": "B",
      "locationText": "The Bellevue is not a grand hotel",
      "retryHint": "先核对篇数：4 篇还是 9 篇？再看等级列写的是什么。",
      "analysis": {
        "answer": "B",
        "answerDetail": "母表原值：总频次 9、出现 4 篇 / 4 年、近 10 年 5 次、首次 2006 / 最近 2023，等级 B。9 次挤在 4 篇里，平均每篇出现 2 次以上，属篇内密度高而非「广泛分布」；等级 B 在本项目口径中表示机器候选强度低于 A，阅读时应降一档表述。A 把 4 篇记成 9 篇，与母表直接冲突；C 混淆了两个不同维度——等级是本单元内的候选强度标记，D 档指学习层级，二者不可互相推导；D 违反词条立目规则：同一词元的屈折形式归入同一词条，拆条会重复计数。",
        "location": "第 1 段 第 1 句（教学用法）",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 B",
            "content": "B 同时处理了两个字段：篇数（4 篇 / 4 年 → 密度高）与等级（B → 证据强度低于 A）。A 只错一个数字，但足以推翻整个判断；C 属于维度混淆，是本项目反复强调的口径问题（等级 ≠ 学习层级）；D 违反「词元归并」原则，hotel / hotels 是同一词条的屈折形式，不能拆条。"
          },
          {
            "title": "实测数据",
            "content": "母表 Unit=14 第 12 行：总频次 9；出现篇数 4；出现年份数 4；近10年频次 5；首次年份 2006；最近年份 2023；考研阅读实际词形 hotel(6)、hotels(3)；机器候选等级 B；500复现 否；锚点 2008-T2；覆盖 7。"
          }
        ]
      }
    },
    {
      "id": "e4",
      "number": 4,
      "type": "跨词库归属",
      "paragraphId": "p5",
      "prompt": "本单元四个词在母表语料中各自累计 10 次、9 次、9 次、9 次（依次为 available、affect、consequence、ability），词形含 available(10)、affect(5)、consequences(9)、ability(8)；四词的「500复现」列均标记为「是」（已在500），「机器候选等级」列同格写作「已在500」。关于这一标记，下列判断正确的是：",
      "options": {
        "A": "四词应立刻从 U14 词表中删除，避免与 500 词库重复",
        "B": "标记为「已在500」说明这四词的词频统计无效",
        "C": "该标记反映的是跨产品词表归属，与本单元的词频统计是两件事，须待人工裁定，本轮不改词表",
        "D": "应在两个词库中合并计算频次，取较高值作为该词频次"
      },
      "correctAnswer": "C",
      "locationText": "to whatever they existed to prove",
      "retryHint": "想清楚「归属」和「频次」是不是同一件事。",
      "analysis": {
        "answer": "C",
        "answerDetail": "母表原值：available 10 次 / 8 篇 / 7 年 / 近 10 年 2 次；affect 9 次 / 7 篇 / 6 年 / 近 10 年 5 次；consequence 9 次 / 9 篇 / 7 年 / 近 10 年 4 次；ability 9 次 / 9 篇 / 8 年 / 近 10 年 3 次。四词的「500复现」列均为「是」，且等级列同格写作「已在500」——这说明该标记占用的是等级字段，表达的是词表归属判断，而不是频次或证据强度的度量。归属属待人工裁定事项，生产过程中不得擅自删词或改词表，故 C 正确。A 越权裁定并擅自删词；B 把归属问题误当统计失效，四词的频次仍在 5500 语料中独立计数；D 虚构了「合并计算取高值」的规则，母表并无此口径。",
        "location": "第 5 段 第 2 句（教学用法）",
        "navigation": "text",
        "sections": [
          {
            "title": "为什么选 C",
            "content": "关键在字段语义：「500复现」是归属标记，「机器候选等级」是证据强度标记，四词的等级格被「已在500」占位，说明母表在这一格表达的不是 A/B/C 分级，而是「此词另属 500 词库」。两件事混在一起，就会出现 A（据此删词）、B（据此否定频次）两种越界结论。C 保持了二者的分离，并把处置权交回人工裁定。"
          },
          {
            "title": "实测数据",
            "content": "母表 Unit=14 第 1 / 11 / 15 / 19 行：available（10 次·8 篇·7 年·近10年 2·首次 2005·最近 2022·available(10)）；affect（9·7·6·5·2008·2022·affect(5)/affected(3)/affecting(1)）；consequence（9·9·7·4·2005·2024·consequences(9)）；ability（9·9·8·3·2007·2023·ability(8)/abilities(1)）。四行「500复现」均为「是」，等级列均为「已在500」。"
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
      "original": "It has stood on the same strip of land since 1911, when the railway company built it for passengers who came for the air and stayed for the winter, and it has sixty-one rooms, forty of them available in February.",
      "sections": [
        {
          "title": "先找主干",
          "content": "两个并列主句共用主语 It：It has stood ... 与 it has sixty-one rooms ...。第一个主句的谓语是 has stood（现在完成时），第二个是 has（实义动词「有」）。since 1911 是第一个主句的时间状语。"
        },
        {
          "title": "两个定语从句的分工",
          "content": "when the railway company built it ... 是关系副词 when 引导的非限制性定语从句，修饰 1911，说明这一年的具体事件；who came for the air and stayed for the winter 是 who 引导的限制性定语从句，修饰 passengers，说明这批客人的来意与停留时长。两层从句一外一内，把「建筑年代」与「客源性质」压进同一句。"
        },
        {
          "title": "forty of them available in February 的独立主格",
          "content": "forty of them available in February 不是完整分句：them 指 sixty-one rooms，available 是形容词，二者构成「名词 + 形容词」的独立主格结构，作伴随说明，相当于 of which forty are available in February。这种结构省掉了关系词与 be 动词，是书面语压缩信息的重要手段。"
        }
      ],
      "reminder": "独立主格「名词 + 形容词 / 分词 / 介词短语」没有谓语，不能加 be 动词；非限制性定语从句用逗号隔开，删去后主句仍成立；since＋过去时间点要求主句用现在完成时。"
    },
    {
      "id": "s2",
      "number": 2,
      "paragraphId": "p4",
      "original": "It was also, Eileen discovered, largely theoretical: the land was subject to a coastal regulation passed in 2019 that limited new building within fifty metres of the high-water mark, and the Bellevue sat eleven metres inside that line.",
      "sections": [
        {
          "title": "先找主干",
          "content": "主干是 It was also largely theoretical，冒号后是对这一判断的解释。Eileen discovered 是插入语，用双逗号隔开，交代判断的来源。"
        },
        {
          "title": "冒号后的两个并列分句",
          "content": "冒号后由 and 连接两个分句：the land was subject to a coastal regulation ... 与 the Bellevue sat eleven metres inside that line。前一句给规则，后一句给位置，两句合起来才构成「报价在理论上不可行」的论证。"
        },
        {
          "title": "be subject to 与两个后置修饰",
          "content": "was subject to 是「受…约束」的形容词短语，subject 在此不是名词，也不接 -ed。regulation 后接两个后置修饰：passed in 2019 是过去分词短语（法规被通过），that limited new building within fifty metres of the high-water mark 是 that 引导的定语从句，修饰 regulation 而非 2019。"
        }
      ],
      "reminder": "be subject to＋名词＝受…约束，subject 为形容词；过去分词短语与 that 从句可同时后置修饰同一名词，翻译时按「先短后长」的顺序还原；插入语 Eileen discovered 的位置提示这是人物视角，而非客观陈述。"
    },
    {
      "id": "s3",
      "number": 3,
      "paragraphId": "p5",
      "original": "She would sell the field, keep the hotel, and give the register to the county record office on condition that it stayed in the town and stayed open to anyone who wanted to compare one decade with another.",
      "sections": [
        {
          "title": "先找主干",
          "content": "主干是 She would sell ..., keep ..., and give ...：三个并列谓语共用情态动词 would，后两个承前省略 would。would 在此不表过去将来，而是表「当时决定的方案」，属过去语境中的意愿。"
        },
        {
          "title": "on condition that 引导的条件从句",
          "content": "on condition that it stayed in the town and stayed open to anyone 是条件状语从句，意为「以…为条件」。从句用 stayed 而非 stays，是因为整个决定发生在过去的叙述框架内，属过去时的呼应，不是虚拟语气。两个 stayed 并列，第二个承前省略主语 it。"
        },
        {
          "title": "who wanted to compare one decade with another",
          "content": "who 引导定语从句修饰 anyone；to compare one decade with another 是目的状语，compare A with B 表「把 A 与 B 作比较」。one ... another 是「一个…另一个」的对应结构，此处指任意两个十年，不是特指。"
        }
      ],
      "reminder": "并列谓语中情态动词只在第一个动词后出现，其余承前省略；on condition that 后接陈述语气（不用 should）；compare A with B 与 compare A to B 语义不同，前者比较异同，后者比作。"
    }
  ],
  "recallCards": [
    {
      "id": "r1",
      "type": "input",
      "typeLabel": "词义回忆",
      "stem": "U14 · subject",
      "context": "subject 在考研阅读语料里累计 9 次，词形为 subject(5) / subjects(4)，名词、形容词短语与动词三种用法同形。",
      "prompt": "In April a letter arrived that changed the subject 中的 subject 意为「______」。（填两个字）",
      "answer": "话题",
      "hint": "信来了，把正在谈的那件事换掉了——换掉的是什么？",
      "correctFeedback": "✓ 正确",
      "answerLabel": "正确答案：话题",
      "resolved": "subject(5)/subjects(4)——change the subject＝换个话题；be subject to＝受…约束；subject sb to sth＝使某人遭受。",
      "word": "subject"
    },
    {
      "id": "r2",
      "type": "choice",
      "typeLabel": "词义辨析",
      "stem": "U14 · current",
      "context": "current 在考研阅读语料里累计 9 次，全部为本形，形容词「当前的」与名词「水流 / 电流」同形。",
      "prompt": "The current owner, Eileen Prosser, inherited it from an aunt in 2009 中的 current 意为：",
      "options": {
        "A": "水流；水流方向",
        "B": "电流",
        "C": "现任的；当前的",
        "D": "流通的；通用的"
      },
      "answer": "C",
      "hint": "它后面紧跟 owner，修饰的是人——哪一种意思能和「主人」搭配？",
      "correctFeedback": "✓ 正确",
      "answerLabel": "正确答案：C（现任的；当前的）",
      "resolved": "current(9)——the current owner＝现任主人；current affairs＝时事；名词义为水流 / 电流。",
      "word": "current"
    },
    {
      "id": "r3",
      "type": "input",
      "typeLabel": "词义回忆",
      "stem": "U14 · responsibility",
      "context": "responsibility 在考研阅读语料里累计 9 次，全部为本形，无复数；近 10 年占 8 次。",
      "prompt": "She had a responsibility, she knew, to the forty-one volumes in the foyer 中的 responsibility 意为「______」。（填两个字）",
      "answer": "责任",
      "hint": "她对那四十一册簿子负有的，是哪种东西？",
      "correctFeedback": "✓ 正确",
      "answerLabel": "正确答案：责任",
      "resolved": "responsibility(9)——take responsibility for sth＝对…负责；a sense of responsibility＝责任感。",
      "word": "responsibility"
    },
    {
      "id": "r4",
      "type": "choice",
      "typeLabel": "词义辨析",
      "stem": "U14 · sense",
      "context": "sense 在考研阅读语料里累计 9 次，其中 sensing(1) 为动词 -ing 形式，其余不区分「感觉 / 意义 / 理智」。",
      "prompt": "What she felt, more precisely, was a sense that the decision had already been made somewhere else 中的 sense 意为：",
      "options": {
        "A": "感官；感觉器官",
        "B": "感觉；意识",
        "C": "意义；含义",
        "D": "理智；判断力"
      },
      "answer": "B",
      "hint": "注意前面的 What she felt——这里 sense 指的是她心里的一种什么？",
      "correctFeedback": "✓ 正确",
      "answerLabel": "正确答案：B（感觉；意识）",
      "resolved": "sense(8)/sensing(1)——a sense that ...＝一种…的感觉；make sense＝有道理；in a sense＝在某种意义上。",
      "word": "sense"
    },
    {
      "id": "r5",
      "type": "input",
      "typeLabel": "词义回忆",
      "stem": "U14 · further",
      "context": "further 在考研阅读语料里累计 9 次，其中 Further(1) 首字母大写，属专名 / 版式边界。",
      "prompt": "who came back in June with a further question 中的 further 意为「______」。（填三个字）",
      "answer": "进一步的",
      "hint": "他六月回来时，带的是「又一个」问题——further 在这里修饰什么性质？",
      "correctFeedback": "✓ 正确",
      "answerLabel": "正确答案：进一步的",
      "resolved": "further(8)/Further(1)——a further question＝又一个 / 进一步的问题；further to your letter 为信函套语。",
      "word": "further"
    },
    {
      "id": "r6",
      "type": "choice",
      "typeLabel": "词义辨析",
      "stem": "U14 · regulation",
      "context": "regulation 在考研阅读语料里累计 9 次，regulations(5) 指具体规章，regulation(4) 多为不可数的「监管」。",
      "prompt": "a coastal regulation passed in 2019 that limited new building 中的 regulation 意为：",
      "options": {
        "A": "调整；校准",
        "B": "法规；条例",
        "C": "规律性；常规",
        "D": "调节器；控制器"
      },
      "answer": "B",
      "hint": "它被 passed（通过），还能 limited（限制）新建——只有哪一种东西会被「通过」？",
      "correctFeedback": "✓ 正确",
      "answerLabel": "正确答案：B（法规；条例）",
      "resolved": "regulations(5)/regulation(4)——a coastal regulation＝一项海岸法规；comply with regulations＝遵守规定。",
      "word": "regulation"
    }
  ],
  "reviewWords": [
    {
      "word": "available",
      "meaning": "可获得的；可入住的",
      "collocation": "forty of them available in February"
    },
    {
      "word": "finding",
      "meaning": "发现；研究结果",
      "collocation": "His first findings were modest"
    },
    {
      "word": "stay",
      "meaning": "停留；留宿",
      "collocation": "stayed for the winter"
    },
    {
      "word": "responsibility",
      "meaning": "责任；职责",
      "collocation": "a responsibility, she knew"
    },
    {
      "word": "land",
      "meaning": "土地；着陆",
      "collocation": "the same strip of land"
    },
    {
      "word": "regulation",
      "meaning": "法规；监管",
      "collocation": "a coastal regulation passed in 2019"
    },
    {
      "word": "sense",
      "meaning": "感觉；意识",
      "collocation": "a sense that the decision had already been made"
    },
    {
      "word": "further",
      "meaning": "进一步的；更远地",
      "collocation": "a further question"
    },
    {
      "word": "order",
      "meaning": "顺序；命令；订单",
      "collocation": "in order to build a spa"
    },
    {
      "word": "reach",
      "meaning": "到达；够到",
      "collocation": "to reach archives"
    },
    {
      "word": "affect",
      "meaning": "影响",
      "collocation": "affected the way the town talked"
    },
    {
      "word": "hotel",
      "meaning": "酒店；旅馆",
      "collocation": "The Bellevue is not a grand hotel"
    },
    {
      "word": "transform",
      "meaning": "使转变；改造",
      "collocation": "could be transformed rather than demolished"
    },
    {
      "word": "answer",
      "meaning": "答案；回答",
      "collocation": "the answer took him four weeks"
    },
    {
      "word": "consequence",
      "meaning": "后果；结果",
      "collocation": "The consequences were visible"
    },
    {
      "word": "current",
      "meaning": "当前的；水流",
      "collocation": "The current owner"
    },
    {
      "word": "exist",
      "meaning": "存在；生存",
      "collocation": "they existed to prove"
    },
    {
      "word": "reader",
      "meaning": "读者",
      "collocation": "No reader had ever asked"
    },
    {
      "word": "ability",
      "meaning": "能力；才能",
      "collocation": "the ability to tell a capital L"
    },
    {
      "word": "compare",
      "meaning": "比较；相比",
      "collocation": "Compared with tax records"
    },
    {
      "word": "depend",
      "meaning": "依赖；取决于",
      "collocation": "had always depended on the railway"
    },
    {
      "word": "investment",
      "meaning": "投资；投资额",
      "collocation": "the investment going into everything behind it"
    },
    {
      "word": "largely",
      "meaning": "主要地；大体上",
      "collocation": "were then largely forgotten"
    },
    {
      "word": "opportunity",
      "meaning": "机会；时机",
      "collocation": "being offered an opportunity"
    },
    {
      "word": "subject",
      "meaning": "主题；受…约束的",
      "collocation": "was subject to a coastal regulation"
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
      "summary": "4 题 · 用本篇原创材料反推词义"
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
