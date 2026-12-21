export const DIRECTORY_DATE = "2026-12-21";

export const categories = [
  { id: "daily", name: "生活实用", icon: "⌂", description: "天气、快递、政务、日常小工具" },
  { id: "travel", name: "出行旅行", icon: "◇", description: "购票、地图、航班与旅游攻略" },
  { id: "consumer", name: "吃喝消费", icon: "◎", description: "菜谱、美食、比价与消费服务" },
  { id: "leisure", name: "休闲探索", icon: "☀", description: "影视、广播、风景与趣味网站" },
  { id: "ai", name: "AI 助手", icon: "✦", description: "写作、搜索、研究、灵感与编程" },
  { id: "office", name: "办公效率", icon: "▤", description: "PDF、笔记、翻译与协作" },
  { id: "design", name: "设计与素材", icon: "◈", description: "图片处理、设计与免费素材" },
  { id: "video", name: "视频创作", icon: "▶", description: "剪辑、录屏、字幕与口播" },
  { id: "learning", name: "学习资源", icon: "◫", description: "公开课程、书籍与知识探索" },
  { id: "developer", name: "开发工具", icon: "⌘", description: "代码、调试与开源项目" },
] as const;

export type CategoryId = typeof categories[number]["id"];
export type Pricing = "free" | "freemium" | "paid";
export type Tool = {
  slug: string;
  name: string;
  category: CategoryId;
  url: string;
  source?: string;
  description: string;
  pricing: Pricing;
  account: "可直接使用" | "通常需账号" | "按功能而定";
  language: string;
  tags: string[];
  use: string;
  steps: string[];
  caution: string;
  featured?: boolean;
  addedAt?: string;
  addedBatch?: number;
};

export const pricingLabels: Record<Pricing, string> = {
  free: "免费使用",
  freemium: "免费入门",
  paid: "付费方案",
};

export const tools: Tool[] = [
  {
    slug: "worldtimebuddy", name: "World Time Buddy 时差表", category: "daily", url: "https://www.worldtimebuddy.com/",
    description: "并排查看多个城市的时间，找出跨时区通话和会议的合适时间。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["时差","时间","会议"], addedAt: "2026-12-21", addedBatch: 40,
    use: "和在国外的亲友约电话或安排线上会议时。",
    steps: ["添加自己所在城市。","添加对方所在城市。","沿时间轴查看双方方便的时段。"],
    caution: "注意夏令时切换和当地日期，重要约定再次确认。"
  },
  {
    slug: "calculatornet", name: "Calculator.net 计算器大全", category: "daily", url: "https://www.calculator.net/",
    description: "集合日期、百分比、分数和多种常用计算器。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["计算器","百分比","日期"], addedAt: "2026-12-21", addedBatch: 40,
    use: "临时计算折扣、日期间隔或数学表达式时。",
    steps: ["选择所需的计算器。","填入数值及单位。","核对输入并查看结果。"],
    caution: "复杂财务、医疗或专业判断需要独立核对和相应专业意见。"
  },
  {
    slug: "onlineocr", name: "OnlineOCR 图片转文字", category: "daily", url: "https://www.onlineocr.net/",
    description: "识别扫描件或图片中的文字，方便整理成可编辑文本。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["文字识别","OCR","图片转文字"], addedAt: "2026-12-21", addedBatch: 40,
    use: "遇到需要录入旧文档、纸质资料或图片上的文字时。",
    steps: ["上传允许处理的图片。","选择识别语言和输出格式。","逐项校对识别结果并保存。"],
    caution: "识别可能有误，敏感证件或私密资料优先使用本地工具。"
  },
  {
    slug: "pairdrop", name: "PairDrop 网页互传", category: "daily", url: "https://pairdrop.net/",
    description: "通过浏览器在手机和电脑等设备之间发送文件。", pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["文件互传","手机传电脑","局域网"], addedAt: "2026-12-21", addedBatch: 40,
    use: "手机拍完照片，想快速传到附近的电脑时。",
    steps: ["两台设备进入网站。","按页面提示识别并选择接收设备。","发送文件并在接收端确认。"],
    caution: "在公共网络上仔细核对设备，避免发送给陌生人。"
  },
  {
    slug: "swisstransfer", name: "SwissTransfer 大文件分享", category: "daily", url: "https://www.swisstransfer.com/",
    description: "将较大的文件上传后通过分享链接发给收件人。", pricing: "free", account: "按功能而定", language: "多语言界面", tags: ["大文件","文件分享","传输"], addedAt: "2026-12-21", addedBatch: 40,
    use: "邮件附件太大，需要分享非敏感文件时。",
    steps: ["选择需要分享的文件。","查看有效期等设置。","复制分享链接并只交给预期收件人。"],
    caution: "第三方存储有保留期限和使用规则，敏感文件应使用可信授权渠道。"
  },
  {
    slug: "printfriendly", name: "PrintFriendly 网页打印", category: "daily", url: "https://www.printfriendly.com/",
    description: "将网页整理成更方便打印或保存为 PDF 的版式。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["打印","网页转PDF","保存文章"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想离线阅读公开文章或打印食谱，减少无关页面内容时。",
    steps: ["输入公开文章网址。","预览并按需要调整选项。","保存 PDF 或打印。"],
    caution: "登录后页面和动态内容可能无法转换；遵守原文的使用权利。"
  },
  {
    slug: "wheelofnames", name: "Wheel of Names 随机转盘", category: "daily", url: "https://wheelofnames.com/",
    description: "输入名字或选项，转动网页转盘随机选出一个结果。", pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["随机抽签","转盘","选择困难"], addedAt: "2026-12-21", addedBatch: 40,
    use: "家庭活动、课堂分组或决定周末吃什么时。",
    steps: ["填入若干选项。","检查是否有重复项。","点击转盘查看随机结果。"],
    caution: "适合轻量娱乐场景，正式抽奖应依据相应规则并可核验。"
  },
  {
    slug: "voicerecorder", name: "Online Voice Recorder", category: "daily", url: "https://online-voice-recorder.com/",
    description: "用浏览器麦克风录制语音，并按需裁剪和下载。", pricing: "free", account: "按功能而定", language: "多语言界面", tags: ["在线录音","语音","音频"], addedAt: "2026-12-21", addedBatch: 40,
    use: "录制口头笔记、练习外语或准备简短音频时。",
    steps: ["允许浏览器使用麦克风。","开始录音并在合适时停止。","试听、裁剪和下载。"],
    caution: "尊重被录音者意愿，私密音频适合使用可信本地录音工具。"
  },
  {
    slug: "hanziwu", name: "汉字屋 笔顺查询", category: "daily", url: "https://www.hanziwu.com/",
    description: "查看汉字逐笔书写动画，也能尝试手写查字。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["笔顺","手写查字","汉字"], addedAt: "2026-12-21", addedBatch: 40,
    use: "孩子写字、学习汉语或遇到不认识的生僻字时。",
    steps: ["输入汉字或尝试手写输入。","查看笔画顺序演示。","跟着逐笔练习。"],
    caution: "手写识别和个别字形可能存在差异，以规范字典为参考。"
  },
  {
    slug: "hivejoint", name: "蜂巢帮 汉字工具集", category: "daily", url: "https://www.hivejoint.com/",
    description: "为文字加拼音、查询多音字、组词和成语等中文知识。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["拼音","成语","组词"], addedAt: "2026-12-21", addedBatch: 40,
    use: "帮助孩子预习课文或检查汉字读音时。",
    steps: ["选择所需的拼音或组词工具。","输入汉字或文字。","核对多音字语境后使用结果。"],
    caution: "自动注音可能无法准确判断所有特定语境。"
  },
  {
    slug: "aerolopa", name: "AeroLOPA 飞机座位图", category: "travel", url: "https://www.aerolopa.com/",
    description: "参考不同航空公司和机型的客舱布局及座位分布。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["飞机座位","选座","航班"], addedAt: "2026-12-21", addedBatch: 40,
    use: "购票选座前，想了解窗户、过道和机舱布局时。",
    steps: ["选择航空公司。","找到具体机型与布局版本。","对照实际订票页面选座。"],
    caution: "航班机型和布局可能临时更换，以航空公司实际安排为准。"
  },
  {
    slug: "seat61", name: "The Man in Seat 61", category: "travel", url: "https://www.seat61.com/",
    description: "提供许多国家的火车旅行经验、路线及买票指引。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["国际铁路","火车旅行","路线"], addedAt: "2026-12-21", addedBatch: 40,
    use: "打算在海外体验火车旅行，或比较不同铁路出行路线时。",
    steps: ["选择旅行国家或线路。","阅读相关路线和购票说明。","通过铁路官方渠道核对时刻票价。"],
    caution: "指南更新时间与各地交通条件不同，出发前确认最新规定。"
  },
  {
    slug: "openrailwaymap", name: "OpenRailwayMap 铁路地图", category: "travel", url: "https://www.openrailwaymap.org/",
    description: "用地图探索各地公开铁路轨道与线路信息。", pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["铁路地图","轨道","火车"], addedAt: "2026-12-21", addedBatch: 40,
    use: "对铁路网络好奇或想了解城市附近有哪些铁路线时。",
    steps: ["找到感兴趣的城市。","切换铁路地图图层。","缩放查看线路分布。"],
    caution: "社区地图可能不完整或过时，不作实际乘车或通行依据。"
  },
  {
    slug: "earthcam", name: "EarthCam 世界实时摄像头", category: "travel", url: "https://www.earthcam.com/",
    description: "浏览部分世界城市、景点和风景的公开网络摄像头。", pricing: "free", account: "按功能而定", language: "英文界面", tags: ["直播","旅行风景","城市"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想看看远方城市此刻的街景，或了解景点当前氛围时。",
    steps: ["搜索目的地。","打开可用摄像头。","关注当地时区及摄像头更新时间。"],
    caution: "网络摄像头可能离线、延时或有地区限制。"
  },
  {
    slug: "zoom-earth", name: "Zoom Earth 卫星天气图", category: "travel", url: "https://zoom.earth/",
    description: "查看卫星云图以及降雨、风和天气系统地图。", pricing: "freemium", account: "按功能而定", language: "多语言界面", tags: ["卫星云图","天气","台风"], addedAt: "2026-12-21", addedBatch: 40,
    use: "旅行前观察大范围云雨变化或学习天气现象时。",
    steps: ["找到需要关注的地区。","切换云图和气象图层。","查看时间轴及对应数据说明。"],
    caution: "地图信息仅供参考，出行安全遵循当地官方预警和应急指引。"
  },
  {
    slug: "budgetbytes", name: "Budget Bytes 家常省钱食谱", category: "consumer", url: "https://www.budgetbytes.com/",
    description: "按食材和份量寻找面向日常做饭的经济食谱。", pricing: "free", account: "按功能而定", language: "英文界面", tags: ["省钱","食谱","家常菜"], addedAt: "2026-12-21", addedBatch: 40,
    use: "希望控制做饭预算又想尝试不同菜式时。",
    steps: ["选择手边食材或菜式。","阅读份量、步骤和成本说明。","按照本地食材价格调整。"],
    caution: "网站的标价不能直接套用到其他地区，注意食品安全。"
  },
  {
    slug: "happycow", name: "HappyCow 素食餐厅地图", category: "consumer", url: "https://www.happycow.net/",
    description: "搜索不同城市的素食及对素食者友好的餐厅。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["素食","餐厅","旅行美食"], addedAt: "2026-12-21", addedBatch: 40,
    use: "旅行或聚餐时需要寻找适合素食饮食选择的地点。",
    steps: ["输入目的地或城市。","按饮食偏好查看餐馆。","核对营业信息和实际菜单。"],
    caution: "覆盖范围及评价会变化，有过敏需要直接向餐厅核实。"
  },
  {
    slug: "openrice", name: "OpenRice 开饭喇", category: "consumer", url: "https://www.openrice.com/zh/hongkong",
    description: "查香港及部分其他地区的餐厅、菜单与用餐评价。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["香港","餐厅","美食"], addedAt: "2026-12-21", addedBatch: 40,
    use: "计划香港之旅或在当地寻找适合聚餐的餐厅时。",
    steps: ["选择地区或商圈。","浏览菜式、照片和评价。","到店前确认营业和预订信息。"],
    caution: "餐厅套餐、价格和营业状态可能变化，以商家实际说明为准。"
  },
  {
    slug: "justtherecipe", name: "Just the Recipe 菜谱整理", category: "consumer", url: "https://www.justtherecipe.com/",
    description: "从支持的菜谱网页中提取食材与步骤，方便做饭时集中阅读。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["菜谱","食材","阅读"], addedAt: "2026-12-21", addedBatch: 40,
    use: "打开食谱后希望快速找到实际用料与烹饪步骤时。",
    steps: ["复制公开菜谱链接。","粘贴到整理页面。","对照原文核对食材和步骤。"],
    caution: "部分链接可能无法解析，使用及保存内容应尊重原作者权益。"
  },
  {
    slug: "weavesilk", name: "Silk 对称光绘", category: "leisure", url: "https://weavesilk.com/",
    description: "通过鼠标拖动画出对称的发光线条和生成艺术图案。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["创意绘画","艺术","放松"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想在几分钟内体验轻松的数字绘画时。",
    steps: ["打开空白画布。","拖动鼠标绘制线条。","调整颜色和对称方式或保存。"],
    caution: "网站主题和运行效果依设备、浏览器而不同。"
  },
  {
    slug: "quickdraw", name: "Quick, Draw! 涂鸦猜猜", category: "leisure", url: "https://quickdraw.withgoogle.com/",
    description: "为给定词语快速画简笔画，让机器尝试猜出你画的东西。", pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["涂鸦","绘画游戏","亲子"], addedAt: "2026-12-21", addedBatch: 40,
    use: "朋友或亲子休息时玩几轮限时涂鸦。",
    steps: ["开始绘画挑战。","按提示画出物体。","查看机器识别和其他绘画示例。"],
    caution: "地区可用性可能不同，留意服务对用户绘画样本的使用说明。"
  },
  {
    slug: "worldguessr", name: "WorldGuessr 街景猜地", category: "leisure", url: "https://www.worldguessr.com/",
    description: "通过陌生街景的道路、建筑和标志来猜测自己位于哪里。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["地理游戏","猜地点","街景"], addedAt: "2026-12-21", addedBatch: 40,
    use: "喜欢地图和旅行，想和朋友比拼地理观察能力时。",
    steps: ["开始一局街景挑战。","观察地貌、文字和路牌。","在地图上选择猜测的位置。"],
    caution: "部分玩法依赖第三方街景、账号或网络可用性。"
  },
  {
    slug: "true-size", name: "The True Size 国家面积比较", category: "leisure", url: "https://thetruesize.com/",
    description: "把国家轮廓拖动到不同纬度，直观感受世界地图投影造成的比例差异。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["地图","地理","国家面积"], addedAt: "2026-12-21", addedBatch: 40,
    use: "和孩子聊世界地理，或好奇不同国家的真实相对大小时。",
    steps: ["搜索一个国家。","把高亮轮廓拖到另一处。","比较接近同一纬度时的大小。"],
    caution: "轮廓是学习地图投影的可视化示意，边界和数据请参考权威地图。"
  },
  {
    slug: "pointerpointer", name: "Pointer Pointer 鼠标指向实验", category: "leisure", url: "https://pointerpointer.com/",
    description: "把鼠标停在哪里，网站就尝试展示一张人物手指指向该处的趣味照片。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["趣味网站","互动","惊喜"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想体验一个轻松古怪的互联网创意时。",
    steps: ["进入页面。","移动鼠标后停住几秒。","改变位置观察新照片。"],
    caution: "图片来自站点自身集合，加载可能因设备或网络而变化。"
  },
  {
    slug: "incredibox", name: "Incredibox 音乐混音", category: "leisure", url: "https://www.incredibox.com/",
    description: "拖动不同声音配件组合节奏、人声和旋律，试着创作一段混音。", pricing: "freemium", account: "按功能而定", language: "多语言界面", tags: ["音乐创作","节奏","小游戏"], addedAt: "2026-12-21", addedBatch: 40,
    use: "没有乐理背景也想感受音乐编排和节奏搭配时。",
    steps: ["进入可用在线体验。","将音效拖给角色。","切换组合并聆听效果。"],
    caution: "完整版本和部分模式可能需要购买，留意作品发布的许可条件。"
  },
  {
    slug: "chrome-music-lab", name: "Chrome Music Lab 音乐实验室", category: "leisure", url: "https://musiclab.chromeexperiments.com/",
    description: "通过可操作的小实验体验节奏、音高和旋律的关系。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["音乐实验","亲子","旋律"], addedAt: "2026-12-21", addedBatch: 40,
    use: "带孩子用直观方式感受音乐，或者自己试着做小曲子时。",
    steps: ["从实验中挑选一种。","点击不同形状或格子。","观察声音和画面如何变化。"],
    caution: "依赖浏览器音频功能，地区网络可用性可能不同。"
  },
  {
    slug: "lichess", name: "Lichess 在线国际象棋", category: "leisure", url: "https://lichess.org/",
    description: "在浏览器玩国际象棋、练习残局和学习棋谱。", pricing: "free", account: "按功能而定", language: "多语言界面", tags: ["国际象棋","棋类","休闲"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想学棋、练习战术或和其他棋友对弈时。",
    steps: ["进入练习或对弈页面。","选择棋局和时间设置。","对弈后查看棋谱复盘。"],
    caution: "部分社区功能和排名需要账号，遵守公平竞赛规则。"
  },
  {
    slug: "met-collection", name: "大都会艺术博物馆馆藏", category: "leisure", url: "https://www.metmuseum.org/art/collection",
    description: "在线探索纽约大都会艺术博物馆的馆藏图像与作品说明。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["博物馆","艺术","在线馆藏"], addedAt: "2026-12-21", addedBatch: 40,
    use: "希望在家欣赏绘画、雕塑和来自不同文明的历史文物时。",
    steps: ["搜索艺术家、时期或藏品。","打开作品详情。","查看年代、材质和图像授权。"],
    caution: "开放获取和其他作品的使用许可不同，转载前核对详情。"
  },
  {
    slug: "shanghai-museum", name: "上海博物馆", category: "leisure", url: "https://www.shanghaimuseum.net/",
    description: "通过博物馆官网了解展览、藏品与数字文化资源。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["博物馆","古代艺术","云逛展"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想了解上海博物馆的古代艺术馆藏，或安排参观时。",
    steps: ["浏览展览和馆藏栏目。","查看感兴趣的数字内容。","现场参观前确认开放及预约信息。"],
    caution: "部分线下活动、数字体验或预约需要独立操作，遵循官网说明。"
  },
  {
    slug: "thisissand", name: "Thisissand 数字沙画", category: "leisure", url: "https://thisissand.com/",
    description: "用彩色虚拟沙粒堆出层层叠叠的图案，体验数字沙画。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["沙画","创意","放松"], addedAt: "2026-12-21", addedBatch: 40,
    use: "休息时想做一些不需要绘画基础的慢节奏创作。",
    steps: ["进入画布。","选择沙粒颜色并倾倒。","通过层叠变化形成图案。"],
    caution: "网页可能提示使用应用或付费功能，以当前页面为准。"
  },
  {
    slug: "ethnic-museum", name: "中国民族博物馆", category: "leisure", url: "https://www.cnmuseum.com/",
    description: "查看民族文化展览、馆藏与数字专题，探索不同地域的传统文化。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["民族文化","展览","非遗"], addedAt: "2026-12-21", addedBatch: 40,
    use: "了解服饰、工艺、音乐等文化资源或寻找亲子文化内容时。",
    steps: ["进入展览或藏品栏目。","选择感兴趣的文化主题。","打开官方线上展览与图文说明。"],
    caution: "线上展示与线下开放安排不同，参观以馆方公告为准。"
  },
  {
    slug: "mit-ocw", name: "MIT OpenCourseWare", category: "learning", url: "https://ocw.mit.edu/",
    description: "浏览麻省理工学院发布的开放课程材料，自主选择学习内容。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["公开课","大学课程","自学"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想系统了解一门学科的课程大纲、讲义和练习时。",
    steps: ["按学科搜索课程。","选择章节与学习材料。","结合教材和练习自主学习。"],
    caution: "课程材料可能来自不同年份；开放学习材料通常不等于获得学位或证书。"
  },
  {
    slug: "openlearn", name: "OpenLearn 免费学习", category: "learning", url: "https://www.open.edu/openlearn/",
    description: "英国开放大学提供的各类开放学习资料及短课程。", pricing: "free", account: "按功能而定", language: "英文界面", tags: ["免费课程","自学","开放大学"], addedAt: "2026-12-21", addedBatch: 40,
    use: "利用业余时间了解自然、艺术、社会、技能等感兴趣的主题。",
    steps: ["按主题浏览课程。","查看学习目标和预计时长。","阅读课程并完成相关活动。"],
    caution: "部分记录或证明相关功能可能要求账号，具体条件看课程页面。"
  },
  {
    slug: "classcentral", name: "Class Central 课程搜索", category: "learning", url: "https://www.classcentral.com/",
    description: "从不同平台发现公开课、课程介绍和学习者评价。", pricing: "free", account: "按功能而定", language: "英文界面", tags: ["公开课","找课程","自学"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想学习某个主题却不清楚哪个课程或平台合适时。",
    steps: ["搜索所学主题。","比较课程结构和评价。","到提供课程的平台核对费用和报名条件。"],
    caution: "课程实际价格、免费听课额度及证书规则以开课平台为准。"
  },
  {
    slug: "ourworldindata", name: "Our World in Data 世界数据", category: "learning", url: "https://ourworldindata.org/",
    description: "用清晰的图表探索人口、能源、环境和社会变化等公开数据。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["数据图表","世界变化","科普"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想直观看世界变化趋势，或理解日常新闻中的数字时。",
    steps: ["选择感兴趣的主题。","浏览对应图表并比较地区。","检查原始来源、年份和统计口径。"],
    caution: "不同统计定义与时间跨度不能简单直接比较，引用注明数据来源。"
  },
  {
    slug: "gapminder", name: "Gapminder 世界趋势可视化", category: "learning", url: "https://www.gapminder.org/",
    description: "通过互动图表和问答，探索不同国家的生活发展趋势。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["数据可视化","地理","世界知识"], addedAt: "2026-12-21", addedBatch: 40,
    use: "和家人讨论不同国家几十年来如何变化时。",
    steps: ["打开互动工具或测验。","选择国家与观察指标。","拖动时间轴并核对数据来源。"],
    caution: "可视化依赖统计模型和数据定义，不能代表每个人的实际处境。"
  },
  {
    slug: "natgeo-kids", name: "National Geographic Kids", category: "learning", url: "https://kids.nationalgeographic.com/",
    description: "通过动物、科学、地理主题的图片和文章进行亲子知识探索。", pricing: "free", account: "按功能而定", language: "英文界面", tags: ["动物","亲子科普","自然"], addedAt: "2026-12-21", addedBatch: 40,
    use: "陪孩子认识动物、自然地理，也能练习简单英语阅读时。",
    steps: ["挑选动物或科学主题。","阅读图文并讨论感兴趣的问题。","按需要继续查询更详细资料。"],
    caution: "部分内容或服务存在地区限制，年龄较小的孩子由家长陪同。"
  },
  {
    slug: "monkeytype", name: "Monkeytype 打字练习", category: "learning", url: "https://monkeytype.com/",
    description: "以简洁的网页测试并练习键盘打字速度与准确率。", pricing: "free", account: "按功能而定", language: "多语言界面", tags: ["打字","练习","键盘"], addedAt: "2026-12-21", addedBatch: 40,
    use: "希望改善电脑打字熟练度或观察自己的练习进度时。",
    steps: ["选择时长和语言。","跟随提示输入文字。","查看速度和准确率并重复练习。"],
    caution: "不同语言及测试模式下的速度指标并不能直接比较。"
  },
  {
    slug: "youglish", name: "YouGlish 真人语境发音", category: "learning", url: "https://youglish.com/",
    description: "搜索词语或短语，听它们在真实视频语境中的发音。", pricing: "freemium", account: "按功能而定", language: "多语言界面", tags: ["英语","发音","听力"], addedAt: "2026-12-21", addedBatch: 40,
    use: "不确定英语单词或句子实际怎么读，希望听真人语境时。",
    steps: ["输入想听的单词或短语。","选择可用口音或语言。","跟读匹配的视频片段。"],
    caution: "片段由第三方视频提供，口音和字幕可能有差异，部分内容受限。"
  },
  {
    slug: "forvo", name: "Forvo 真人发音词典", category: "learning", url: "https://forvo.com/",
    description: "听不同语言的单词由社区用户录制的发音。", pricing: "freemium", account: "按功能而定", language: "多语言界面", tags: ["发音","查词","外语"], addedAt: "2026-12-21", addedBatch: 40,
    use: "学外语时想比较几个不同地区的真实发音。",
    steps: ["搜索单词并确认语言。","播放可用录音。","对照不同发音和权威词典。"],
    caution: "录音为社区贡献，质量及口音各异，部分功能需订阅。"
  },
  {
    slug: "xuetangx", name: "学堂在线", category: "learning", url: "https://www.xuetangx.com/",
    description: "查找大学等机构提供的在线课程，按主题开展自主学习。", pricing: "freemium", account: "通常需账号", language: "中文界面", tags: ["在线课程","大学","自学"], addedAt: "2026-12-21", addedBatch: 40,
    use: "工作之余想了解大学课程或补充此前不熟悉的知识时。",
    steps: ["搜索感兴趣的课程。","查看教学大纲与开课说明。","按要求注册报名和学习。"],
    caution: "课程访问和证书的收费规则随课程安排变化。"
  },
  {
    slug: "weread", name: "微信读书", category: "learning", url: "https://weread.qq.com/",
    description: "探索出版书籍、书单与在线阅读内容。", pricing: "freemium", account: "通常需账号", language: "中文界面", tags: ["阅读","电子书","书单"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想找到下一本书或在电脑上继续阅读时。",
    steps: ["搜索书名或浏览分类。","阅读介绍并查看可读章节。","登录后按实际权限阅读。"],
    caution: "部分书籍或会员服务收费，以版权和当前权益为准。"
  },
  {
    slug: "douban-books", name: "豆瓣读书", category: "learning", url: "https://book.douban.com/",
    description: "查找图书信息、读者评论和主题书单，帮助挑选阅读内容。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["书单","书评","图书查询"], addedAt: "2026-12-21", addedBatch: 40,
    use: "选书、核对版本，或读完一本书想参考其他读者的看法时。",
    steps: ["搜索书名、作者或 ISBN。","比较不同版本和近期评论。","将值得阅读的书加入自己的书单。"],
    caution: "评分具有主观性，图书购买、借阅及阅读权限以相应平台为准。"
  },
  {
    slug: "pixabay", name: "Pixabay 素材库", category: "design", url: "https://pixabay.com/",
    description: "查找公开授权说明的照片、插画、视频和音频素材。", pricing: "freemium", account: "按功能而定", language: "多语言界面", tags: ["照片素材","插画","背景音乐"], addedAt: "2026-12-21", addedBatch: 40,
    use: "制作贺卡、家庭视频或演示文稿时寻找合适的素材。",
    steps: ["输入关键词。","选择素材类型并预览。","确认许可与署名要求后下载。"],
    caution: "授权范围有具体限制，注意肖像、商标和素材再分发条款。"
  },
  {
    slug: "google-fonts", name: "Google Fonts 字体库", category: "design", url: "https://fonts.google.com/",
    description: "按风格和语言浏览字体，输入文字预览并查阅字体许可。", pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["字体","文字设计","海报"], addedAt: "2026-12-21", addedBatch: 40,
    use: "制作海报、请柬或文档时想寻找合适的字体。",
    steps: ["按语言和风格筛选。","输入自己的预览文字。","查阅字体许可证后下载或使用。"],
    caution: "不同字体支持的字符及授权范围可能有差异，地区网络可用性也不同。"
  },
  {
    slug: "fotor", name: "Fotor 在线照片编辑", category: "design", url: "https://www.fotor.com.cn/photo-editor-beta/editor/basic", source: "https://www.fotor.com.cn/",
    description: "用浏览器裁剪、调整或增强照片，并探索多种编辑效果。", pricing: "freemium", account: "按功能而定", language: "中文界面", tags: ["照片编辑","裁剪","老照片"], addedAt: "2026-12-21", addedBatch: 40,
    use: "想处理旅行照片、简单调整图片或尝试修复旧照片时。",
    steps: ["打开需要的编辑功能。","上传有权使用的照片。","预览调整结果后选择下载。"],
    caution: "高级功能可能收费，编辑人像时保护本人及他人的隐私。"
  },
  {
    slug: "tablesgenerator", name: "TablesGenerator 在线表格", category: "office", url: "https://www.tablesgenerator.com/",
    description: "通过可视化表格输入内容，再导出适合文档的表格格式。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["表格","Markdown","文档"], addedAt: "2026-12-21", addedBatch: 40,
    use: "需要把简单清单、课程表或对比表转成可复制的文本格式。",
    steps: ["创建表格或粘贴单元格。","调整行列及对齐。","选择需要的格式并复制。"],
    caution: "复杂样式在不同文档系统中可能不完全兼容，导出后检查。"
  },
  {
    slug: "diffchecker", name: "Diffchecker 文本对比", category: "office", url: "https://www.diffchecker.com/",
    description: "将两个文本版本并排比较，高亮显示修改、增加或删除的部分。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["文本对比","文档","差异"], addedAt: "2026-12-21", addedBatch: 40,
    use: "修改文章或对照两份说明时快速找出不同内容。",
    steps: ["将两份允许处理的文本分别粘贴。","开始对比。","查看高亮差异并核对原文。"],
    caution: "不要向第三方页面提交机密合同、密码或其他敏感内容。"
  },
  {
    slug: "fast", name: "FAST.com 网络测速", category: "daily", url: "https://fast.com/",
    description: "打开就自动测量网络下载速度，适合排查家里 Wi-Fi 是否变慢。", pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["测速","网速","Wi-Fi"], addedAt: "2026-12-21",
    use: "想判断在线视频卡顿或下载缓慢是否与网络速度有关时。",
    steps: ["打开页面等待测速。","展开更多信息观察上传速度和延迟。","在另一个时间或网络位置重复测试。"],
    caution: "测试会消耗流量，结果受设备、Wi-Fi 和测试时段影响。"
  },
  {
    slug: "downtest", name: "Down for Everyone or Just Me", category: "daily", url: "https://downforeveryoneorjustme.com/",
    description: "网站打不开时，检查其他人是否也遇到了同样的问题。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["打不开","网站故障","网络"], addedAt: "2026-12-21",
    use: "网络正常但某一个网站突然打不开时，初步区分服务端和本地问题。",
    steps: ["输入站点域名。","查看站点状态和故障报告。","结合其他网络或官方公告核实。"],
    caution: "检测结果仅供参考，地区性故障、验证页面等可能影响判断。"
  },
  {
    slug: "stopwatch", name: "Online Stopwatch 在线计时", category: "daily", url: "https://www.online-stopwatch.com/",
    description: "提供倒计时、秒表和多种有趣的课堂计时器。", pricing: "freemium", account: "可直接使用", language: "多语言界面", tags: ["倒计时","秒表","番茄钟"], addedAt: "2026-12-21",
    use: "做饭、学习、运动或组织家庭小游戏时设置一个可见的计时器。",
    steps: ["选择倒计时或秒表。","设置时间并开始。","按需要暂停、重置或切换全屏。"],
    caution: "网页切换后台或设备休眠可能影响提示，重要计时请使用可靠设备。"
  },
  {
    slug: "cloudconvert", name: "CloudConvert 文件转换", category: "daily", url: "https://cloudconvert.com/",
    description: "在线转换文档、图片、音频和视频等常见文件格式。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["格式转换","文件","音频"], addedAt: "2026-12-21",
    use: "收到无法打开的文件，或需要把照片、音频换成兼容格式时。",
    steps: ["选择原文件。","设置目标格式和可选参数。","转换后下载并检查结果。"],
    caution: "免费额度与文件限制可能变化，机密文件优先使用可信的本地工具。"
  },
  {
    slug: "youdao", name: "网易有道词典", category: "daily", url: "https://dict.youdao.com/",
    description: "查询外语单词、释义和例句，也可以进行日常翻译。", pricing: "freemium", account: "按功能而定", language: "中文界面", tags: ["翻译","查词","英语"], addedAt: "2026-12-21",
    use: "看外语说明书、旅行页面或学习英语单词时。",
    steps: ["输入单词或短语。","浏览释义、例句与发音。","结合上下文确认最合适的翻译。"],
    caution: "复杂合同、医疗等专业文本应由相应专业人士核对。"
  },
  {
    slug: "earth-wind", name: "Earth 全球风场", category: "travel", url: "https://earth.nullschool.net/zh-cn/",
    description: "把风、气温、降雨和洋流以动态地球可视化展示出来。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["地球","风场","天气地图"], addedAt: "2026-12-21",
    use: "对天气现象好奇或想观察某地风场时，直观了解气象数据。",
    steps: ["拖动地球寻找地区。","打开菜单选择大气或海洋数据。","切换时间和图层观察变化。"],
    caution: "模式数据与天气实况存在误差，出行安全以当地官方预警为准。"
  },
  {
    slug: "windy", name: "Windy 天气地图", category: "travel", url: "https://www.windy.com/",
    description: "在地图上直观看到风、降雨、云层等气象预报图层。", pricing: "freemium", account: "按功能而定", language: "多语言界面", tags: ["风","降雨","户外"], addedAt: "2026-12-21",
    use: "规划旅行、骑行或户外活动前查看较大范围的天气走势。",
    steps: ["搜索目的地。","切换关注的天气图层。","查看时间轴并结合官方预报。"],
    caution: "部分高阶预报需要付费；极端天气请遵循当地气象部门预警。"
  },
  {
    slug: "flightconnections", name: "FlightConnections 航线地图", category: "travel", url: "https://www.flightconnections.com/",
    description: "在世界地图上查看机场之间的直飞和转机航线。", pricing: "freemium", account: "按功能而定", language: "多语言界面", tags: ["航线","机场","直飞"], addedAt: "2026-12-21",
    use: "安排出国旅行时，想知道附近机场能飞到哪里。",
    steps: ["选择出发机场。","在地图查看可达目的地。","到航空公司官网核对实时班次和票价。"],
    caution: "航线、时间表会变化，部分筛选功能需付费。"
  },
  {
    slug: "atlasobscura", name: "Atlas Obscura 隐秘目的地", category: "travel", url: "https://www.atlasobscura.com/",
    description: "发现世界各地鲜为人知的地标、奇特博物馆和特色旅行地点。", pricing: "free", account: "按功能而定", language: "英文界面", tags: ["旅行灵感","冷门景点","博物馆"], addedAt: "2026-12-21",
    use: "旅行时想探索常规景点之外的独特地方。",
    steps: ["搜索城市或地区。","阅读地点介绍和地图位置。","出发前核对开放时间与当地规定。"],
    caution: "部分旅行活动收费，偏远地点应遵循实际通行及安全要求。"
  },
  {
    slug: "wikivoyage", name: "维基导游", category: "travel", url: "https://zh.wikivoyage.org/",
    description: "由社区撰写的中文旅行指南，覆盖目的地、交通与当地见闻。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["攻略","旅行指南","目的地"], addedAt: "2026-12-21",
    use: "第一次去陌生城市，希望先掌握基本交通和旅行背景。",
    steps: ["搜索城市或国家。","浏览到达、出行及景点栏目。","结合官方旅游信息补充核对。"],
    caution: "社区内容可能过时，地区网络可用性也会不同。"
  },
  {
    slug: "meishichina", name: "美食天下", category: "consumer", url: "https://www.meishichina.com/",
    description: "通过食材和菜式寻找家常菜谱与分步料理教程。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["家常菜","菜谱","食材"], addedAt: "2026-12-21",
    use: "冰箱里只有几种食材，不知道今天应该做什么时。",
    steps: ["搜索手头的食材。","查看做法及用料。","按家中条件调整份量。"],
    caution: "食谱来自不同作者，食品安全及过敏信息需自行核对。"
  },
  {
    slug: "tasteatlas", name: "TasteAtlas 世界美食地图", category: "consumer", url: "https://www.tasteatlas.com/",
    description: "按国家和地区发现当地传统菜肴及食材，适合寻找美食灵感。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["美食地图","旅行美食","地方菜"], addedAt: "2026-12-21",
    use: "看世界美食、做一道陌生地方菜或旅行前了解当地饮食。",
    steps: ["选择地区或搜索菜名。","查看菜品和饮食文化介绍。","结合当地来源寻找食谱或餐厅。"],
    caution: "站内评价具有主观性，不能替代餐厅的当前信息。"
  },
  {
    slug: "allrecipes", name: "Allrecipes 国际菜谱", category: "consumer", url: "https://www.allrecipes.com/",
    description: "搜索各式家庭料理、甜点、食材教程及读者反馈。", pricing: "free", account: "按功能而定", language: "英文界面", tags: ["烘焙","菜谱","甜点"], addedAt: "2026-12-21",
    use: "想尝试英文食谱、烤箱菜或国外家庭料理时。",
    steps: ["输入食材或想做的菜。","查看份量、评论和操作步骤。","按当地计量单位换算。"],
    caution: "注意食材替换、过敏及烹调安全，度量单位可能需要换算。"
  },
  {
    slug: "openfoodfacts", name: "Open Food Facts 食品资料库", category: "consumer", url: "https://world.openfoodfacts.org/",
    description: "按商品名或条码查找社区整理的包装食品成分及资料。", pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["食品","条码","配料"], addedAt: "2026-12-21",
    use: "想进一步了解包装食品的成分，或比较不同商品的公开标签信息。",
    steps: ["搜索商品名或条形码。","核对商品图片和销售地区。","对照手上包装的实际配料表。"],
    caution: "资料由社区维护，可能不完整；过敏及营养决策请以包装和专业意见为准。"
  },
  {
    slug: "panorama-palace", name: "全景故宫", category: "leisure", url: "https://pano.dpm.org.cn/", source: "https://img.dpm.org.cn/bottom/friend.html",
    description: "通过实景全景影像在线游览故宫的院落和古建筑内部。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["故宫","云逛展","全景"], addedAt: "2026-12-21",
    use: "休息时、旅行前或和家人一起了解故宫建筑。",
    steps: ["进入全景页面。","选择想游览的区域。","拖动视角并切换相邻场景。"],
    caution: "线上影像与现场开放区域可能不同，访问需要联网。"
  },
  {
    slug: "google-arts", name: "Google Arts & Culture", category: "leisure", url: "https://artsandculture.google.com/",
    description: "探索全球艺术品、数字展览与部分博物馆的线上参观体验。", pricing: "free", account: "按功能而定", language: "多语言界面", tags: ["艺术","博物馆","云逛展"], addedAt: "2026-12-21",
    use: "想在家欣赏高清艺术作品或了解世界文化。",
    steps: ["选择艺术家、博物馆或主题。","打开藏品浏览图片与介绍。","尝试在线展览和互动项目。"],
    caution: "地区可用性不同，藏品影像的再使用权利以页面说明为准。"
  },
  {
    slug: "mynoise", name: "myNoise 环境声", category: "leisure", url: "https://mynoise.net/",
    description: "把雨声、风声和自然环境声组合成适合休息或专注的背景音。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["白噪音","专注","雨声"], addedAt: "2026-12-21",
    use: "读书、工作或放松时希望用柔和环境声陪伴。",
    steps: ["选择喜欢的声音主题。","调节各层音量和整体音量。","将常用组合保存或再次打开。"],
    caution: "部分内容面向支持者；控制音量，不把背景声当作医疗手段。"
  },
  {
    slug: "radiooooo", name: "Radiooooo 音乐时光机", category: "leisure", url: "https://radiooooo.com/",
    description: "选择地图上的国家与年代，探索不同时期的音乐。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["音乐","年代","全球广播"], addedAt: "2026-12-21",
    use: "想听一些平时歌单里找不到的世界音乐。",
    steps: ["打开地图。","选择想探索的国家和年代。","聆听并切换其他年代。"],
    caution: "曲库、地区和免费播放限制以网站当前规则为准。"
  },
  {
    slug: "explore-live", name: "Explore.org 动物直播", category: "leisure", url: "https://explore.org/livecams",
    description: "观看自然保护区、鸟类及其他动物主题的网络直播。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["动物","直播","自然"], addedAt: "2026-12-21",
    use: "和孩子观察动物，或休息时欣赏真实自然场景。",
    steps: ["浏览当前直播列表。","选择感兴趣的动物或场景。","观察不同时间的活动。"],
    caution: "直播会受当地时差和现场网络影响，部分摄像头可能离线。"
  },
  {
    slug: "mapcrunch", name: "MapCrunch 随机街景", category: "leisure", url: "https://www.mapcrunch.com/",
    description: "随机打开地球上的街景，从城市到乡间进行轻松的虚拟旅行。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["随机街景","漫游","地理"], addedAt: "2026-12-21",
    use: "想在几分钟内看看世界各地真实的街道和景色。",
    steps: ["点击随机探索。","拖动街景查看周围环境。","选择感兴趣的国家或继续切换。"],
    caution: "依赖第三方街景服务，部分地区或图像可能不可用。"
  },
  {
    slug: "jigsawplanet", name: "Jigsaw Planet 在线拼图", category: "leisure", url: "https://www.jigsawplanet.com/",
    description: "提供各种主题和难度的网页拼图，适合轻松打发时间。", pricing: "free", account: "按功能而定", language: "多语言界面", tags: ["拼图","小游戏","休闲"], addedAt: "2026-12-21",
    use: "休息、陪孩子或家人一起玩一局拼图时。",
    steps: ["选择拼图主题。","观察块数和难度。","拖动拼图片完成图案。"],
    caution: "用户上传图片的质量与授权情况各异，自制拼图时请使用有权图片。"
  },
  {
    slug: "stellarium", name: "Stellarium 在线星图", category: "leisure", url: "https://stellarium.com/sky/",
    description: "在浏览器查看不同地点和时刻的星座、行星与月亮位置。", pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["星空","天文","星座"], addedAt: "2026-12-21",
    use: "想知道今晚天空中可能看到什么天体，或和孩子认识星座。",
    steps: ["设置所在地区。","选择日期和时刻。","探索星座、月亮与行星。"],
    caution: "星图为天文计算结果，实际观测受天气、地形和光污染影响。"
  },
  {
    slug: "dunhuang", name: "数字敦煌", category: "leisure", url: "https://www.e-dunhuang.com/",
    description: "线上欣赏敦煌洞窟和壁画数字影像，探索石窟文化。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["敦煌","文化","云逛展"], addedAt: "2026-12-21",
    use: "在家了解敦煌壁画、建筑和历史，寻找旅行及艺术灵感。",
    steps: ["进入资源库。","选择洞窟、时期或作品。","查看图像及文物介绍。"],
    caution: "图像授权条件因资源而异，公开展示和商用前请核对。"
  },
  {
    slug: "virtualpiano", name: "Virtual Piano 在线钢琴", category: "leisure", url: "https://virtualpiano.net/",
    description: "用电脑键盘或屏幕上的琴键弹奏，不必准备实体钢琴。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["钢琴","音乐","小游戏"], addedAt: "2026-12-21",
    use: "没有乐器时尝试弹一小段旋律，或者体验基础音高。",
    steps: ["打开在线钢琴。","用键盘或点击琴键发声。","选择简易乐谱练习。"],
    caution: "部分乐谱和进阶功能需要会员，注意音量。"
  },
  {
    slug: "lightpollution", name: "Light Pollution Map 光污染地图", category: "leisure", url: "https://www.lightpollutionmap.info/",
    description: "在地图上比较夜间灯光亮度，发现可能适合看星星的区域。", pricing: "freemium", account: "可直接使用", language: "英文界面", tags: ["星空","光污染","观星"], addedAt: "2026-12-21",
    use: "计划观星或好奇城市周围夜空亮度差异时。",
    steps: ["在地图找到所在地。","选择夜间亮度数据图层。","比较周边区域并核对实际交通与天气。"],
    caution: "地图数据具有误差和时间差，夜间出行注意当地实际道路与安全。"
  },
  {
    slug: "justwatch", name: "JustWatch 影视平台查询", category: "leisure", url: "https://www.justwatch.com/",
    description: "按支持的国家和地区查询电影剧集在哪些流媒体平台可观看。", pricing: "freemium", account: "按功能而定", language: "多语言界面", tags: ["影视","追剧","片单"], addedAt: "2026-12-21",
    use: "查询某部电影是否在你所在地区的正规流媒体平台上线。",
    steps: ["选择适用国家或地区。","输入电影或剧名。","查看对应平台与当前观看方式。"],
    caution: "覆盖地区有限，中国大陆服务可能不适用；观看价格以实际平台为准。"
  },
  {
    slug: "nasa-apod", name: "NASA 每日天文图片", category: "leisure", url: "https://science.nasa.gov/apod/",
    description: "每天发现天文摄影或宇宙图像，配有相关解释。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["宇宙","天文图片","科普"], addedAt: "2026-12-21",
    use: "想用几分钟认识一个宇宙奇观，或和孩子进行天文探索。",
    steps: ["打开当日图片。","查看图片主题和文字介绍。","沿档案浏览历史图片。"],
    caution: "图片授权和署名要求因来源而异，下载转载前核对图片说明。"
  },
  {
    slug: "science-museum", name: "中国数字科技馆", category: "learning", url: "https://www.cdstm.cn/",
    description: "体验面向公众的数字科普内容、科学展览与教育活动。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["亲子科普","科技馆","科学"], addedAt: "2026-12-21",
    use: "陪孩子探索科学问题或自己学习身边的科学知识。",
    steps: ["从推荐或主题进入。","挑选感兴趣的科普内容。","浏览展览和互动资源。"],
    caution: "部分活动有特定适龄范围，事实与知识以原始科普文章为准。"
  },
  {
    slug: "phet", name: "PhET 互动科学实验", category: "learning", url: "https://phet.colorado.edu/zh_CN/",
    description: "提供可以在浏览器里操作的物理、化学、数学等科学模拟实验。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["科学实验","物理","数学"], addedAt: "2026-12-21",
    use: "学生或家长想通过动手操作理解抽象科学原理。",
    steps: ["按学科选择模拟实验。","拖动控件观察变量。","尝试解释实验结果。"],
    caution: "模拟模型有简化假设，实际实验请遵循专业指导。"
  },
  {
    slug: "geogebra", name: "GeoGebra 数学互动工具", category: "learning", url: "https://www.geogebra.org/",
    description: "用图形计算器、几何工具和公开教学材料探索数学。", pricing: "free", account: "按功能而定", language: "多语言界面", tags: ["数学","几何","函数"], addedAt: "2026-12-21",
    use: "学生想理解函数图像、几何关系或检查数学构造时。",
    steps: ["选择绘图或几何工具。","输入表达式或绘制图形。","调整参数观察关系。"],
    caution: "公开教学材料的质量和许可不一，计算应结合题目条件检查。"
  },
  {
    slug: "ted", name: "TED 演讲", category: "learning", url: "https://www.ted.com/",
    description: "观看关于科学、设计、社会和个人成长的主题演讲。", pricing: "free", account: "按功能而定", language: "多语言界面", tags: ["演讲","英语","学习"], addedAt: "2026-12-21",
    use: "希望拓展知识面、练习听力或寻找讨论主题时。",
    steps: ["搜索感兴趣的主题。","选择演讲和可用字幕。","记录观点并查阅相关资料。"],
    caution: "演讲观点属于讲者，重要事实与专业结论需进一步查证。"
  },
  {
    slug: "duolingo", name: "Duolingo 多邻国", category: "learning", url: "https://www.duolingo.com/",
    description: "通过短练习入门外语，逐渐积累词汇和基础表达。", pricing: "freemium", account: "通常需账号", language: "多语言界面", tags: ["外语","英语","日语"], addedAt: "2026-12-21",
    use: "打算利用零碎时间开始学习一门语言。",
    steps: ["选择目标语言。","创建账号或按页面提示开始。","坚持练习并结合实际阅读与交流。"],
    caution: "部分功能需订阅，不同课程与地区的可用内容不同。"
  },
  {
    slug: "wolfram", name: "WolframAlpha 计算问答", category: "learning", url: "https://www.wolframalpha.com/",
    description: "输入数学、单位或科学计算问题，查看结构化的计算结果。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["计算器","数学","科学"], addedAt: "2026-12-21",
    use: "遇到简单计算、方程或单位换算，希望对照结果时。",
    steps: ["输入计算问题。","查看假设、单位和计算结果。","根据需要检查公式或步骤。"],
    caution: "部分步骤与高级功能收费；结果依赖输入和数据来源，重要计算应复核。"
  },
  {
    slug: "internet-archive", name: "Internet Archive 互联网档案馆", category: "learning", url: "https://archive.org/",
    description: "浏览数字化的书籍、音频、影像和互联网历史档案。", pricing: "free", account: "按功能而定", language: "英文界面", tags: ["历史网页","档案","书籍"], addedAt: "2026-12-21",
    use: "想寻找旧网站记录、历史文化资料或公共领域作品时。",
    steps: ["输入主题、书名或网址。","选择对应媒介或日期。","查阅资料并检查来源。"],
    caution: "部分借阅需要账户，存在地区限制；版权与访问权限以资源页面为准。"
  },
  {
    slug: "tinypng", name: "TinyPNG 图片压缩", category: "design", url: "https://tinypng.com/",
    description: "压缩常见图片格式，减少发邮件、发网页或上传照片的文件大小。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["图片压缩","照片","PNG"], addedAt: "2026-12-21",
    use: "照片或截图太大不能上传时，方便快速缩小文件。",
    steps: ["选择可上传的图片。","等待压缩并查看体积变化。","下载并对照画质。"],
    caution: "有文件大小和免费额度限制；敏感照片使用本地工具处理。"
  },
  {
    slug: "ezgif", name: "Ezgif 动图制作", category: "design", url: "https://ezgif.com/",
    description: "用网页制作、裁剪、压缩 GIF，并处理部分图片或视频。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["GIF","动图","视频转GIF"], addedAt: "2026-12-21",
    use: "想制作聊天表情、缩小动图或把一小段视频变成 GIF。",
    steps: ["选择 GIF 制作或转换功能。","上传有权限的素材并调整参数。","预览并下载结果。"],
    caution: "文件上传到第三方服务，私密内容优先采用本地工具。"
  },
  {
    slug: "fontspace", name: "FontSpace 字体浏览", category: "design", url: "https://www.fontspace.com/",
    description: "浏览适合海报、贺卡和个人设计的多种字体样式。", pricing: "free", account: "按功能而定", language: "英文界面", tags: ["字体","贺卡","设计素材"], addedAt: "2026-12-21",
    use: "制作电子贺卡或海报时寻找有特色的文字样式。",
    steps: ["按风格搜索字体。","预览自己的文字。","确认许可证后下载。"],
    caution: "免费字体并不一定允许商用，必须逐个核对授权范围。"
  },
  {
    slug: "weather-cn", name: "中国天气网", category: "daily", url: "https://www.weather.com.cn/",
    description: "查今天和未来几天的天气、温度、降雨及预警，出门前心里有数。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["天气", "降雨", "天气预报"], featured: true,
    use: "适合计划通勤、洗衣、周末出游或户外活动之前查看天气变化。",
    steps: ["搜索所在城市或乡镇。", "查看今天和未来几天的温度、降雨及风力。", "活动前重新查看更新的预报和当地预警。"],
    caution: "天气预报会更新，涉及极端天气时应以当地气象部门发布的最新警报为准。"
  },
  {
    slug: "kuaidi100", name: "快递100", category: "daily", url: "https://www.kuaidi100.com/", source: "https://www.kuaidi100.com/about/newabout.shtml",
    description: "把包裹单号输入网页，集中查询不同快递公司的运输进度。", pricing: "freemium", account: "按功能而定", language: "中文界面", tags: ["查快递", "物流", "包裹"], featured: true,
    use: "适合网购等快递、查退货物流或不知道包裹由哪家快递公司承运时使用。",
    steps: ["打开网站并输入快递单号。", "确认快递公司，查看最新物流轨迹。", "异常时通过承运公司的官方客服核实。"],
    caution: "有些物流信息需要验证身份；不要公开他人的单号或收件信息，寄件服务费用以实际页面为准。"
  },
  {
    slug: "gov-services", name: "国家政务服务平台", category: "daily", url: "https://gjzwfw.www.gov.cn/",
    description: "查找社保、医保、教育等全国及地方政务服务的官方入口。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["办事", "政务", "社保"],
    use: "适合不确定某件事应在哪个官方网站办理，希望先找到权威服务入口的人。",
    steps: ["通过服务分类或搜索查找事项。", "核对适用地区、办理条件和所需材料。", "按官方页面的指引进入相应服务。"],
    caution: "不同事项可能需要实名登录或跳转地方平台；是否收费和办理条件以实际办事页面为准。"
  },
  {
    slug: "zdic", name: "汉典", category: "daily", url: "https://www.zdic.net/",
    description: "遇到生僻字或不确定的词语，查读音、部首、含义和相关字典资料。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["字典", "生僻字", "读音"], featured: true,
    use: "适合帮孩子查字、读书查生僻字、核对名字或古文中汉字的读音。",
    steps: ["输入汉字或词语。", "查看拼音、字义与相关释义。", "结合上下文辨别不同读音和用法。"],
    caution: "生僻字和古文字可能存在不同学术解释，正式引用时可进一步核对权威辞书。"
  },
  {
    slug: "convertworld", name: "Convertworld 单位换算", category: "daily", url: "https://www.convertworld.com/zh-hans/",
    description: "公斤换磅、公里换英里、摄氏换华氏，让常见单位不用自己算。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["单位换算", "重量", "温度"],
    use: "适合看进口商品规格、国外食谱、旅行资料或需要快速换算长度和重量。",
    steps: ["选定需要转换的单位类型。", "输入数值及原单位。", "确认目标单位并读取计算结果。"],
    caution: "不同国家的部分尺码和计量习惯有差异，购买或正式计算前核对具体标准。"
  },
  {
    slug: "timeanddate", name: "Time and Date", category: "daily", url: "https://www.timeanddate.com/",
    description: "查世界各地时间、时差、日历及日期之间相隔多少天。", pricing: "freemium", account: "可直接使用", language: "英文界面", tags: ["时间", "时差", "日期"],
    use: "适合联系海外亲友、计算纪念日、查看节假日和安排跨时区聚会。",
    steps: ["选择世界时钟、时区转换或日期计算。", "输入城市或起止日期。", "核对当地时区、夏令时和日期规则。"],
    caution: "部分高级功能需要付费；出行和预约时以相关当地机构公布的时间为准。"
  },
  {
    slug: "iloveimg", name: "iLoveIMG 在线抠图", category: "daily", url: "https://www.iloveimg.com/zh-cn/remove-background",
    description: "上传照片自动移除背景，快速制作透明底图片或替换背景。", pricing: "freemium", account: "按功能而定", language: "中文界面", tags: ["抠图", "换背景", "照片"], featured: true,
    use: "适合制作社交头像、手工作品图、简易商品图或需要单独保留人物和物体时。",
    steps: ["上传一张允许处理的照片。", "等待工具移除背景，检查发丝和边缘。", "下载移除背景后的图片。"],
    caution: "高清下载和部分功能可能收费；个人证件照等敏感材料优先采用可信的本地方式，证件照片需遵循相应机构规范。"
  },
  {
    slug: "qr-monkey", name: "QRCode Monkey", category: "daily", url: "https://www.qrcode-monkey.com/",
    description: "把网页地址、普通文字等转换成可保存的二维码。", pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["二维码", "链接分享", "小工具"],
    use: "适合分享公开活动链接、个人作品地址、店铺页面或家庭聚会信息。",
    steps: ["选择网址或文字类型。", "输入要公开分享的内容并生成二维码。", "下载后用另一台设备扫码检查目标是否正确。"],
    caution: "不要把密码、验证码或私密地址制作成公开二维码，分享前确认链接来源及权限。"
  },
  {
    slug: "railway12306", name: "铁路12306", category: "travel", url: "https://www.12306.cn/",
    description: "查询火车时刻、车次、余票及铁路出行服务的官方入口。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["火车", "高铁", "车票"], featured: true,
    use: "适合出差、春节回家或周末旅行，提前查车次与换乘方案。",
    steps: ["选择出发地、目的地和日期。", "比较车次、时间、席别与实际余票。", "根据官方页面提示完成查询或购票。"],
    caution: "查询本身免费，车票及附加服务另计费用；具体余票和乘车要求以铁路发布为准。"
  },
  {
    slug: "amap", name: "高德地图", category: "travel", url: "https://www.amap.com/",
    description: "在地图上查地点、附近美食、公交、步行或开车路线。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["地图", "导航", "公交"], featured: true,
    use: "适合第一次去陌生地点、比较不同交通方式、查附近停车场或景点。",
    steps: ["搜索目的地。", "选择驾车、公共交通或步行路线。", "对照实时路况和营业时间，确认自己的出发计划。"],
    caution: "地图信息、路况和营业时间可能变化，实际情况以现场指示和相关服务方为准。"
  },
  {
    slug: "baidu-map", name: "百度地图", category: "travel", url: "https://map.baidu.com/",
    description: "查询地址、路线、公交地铁和周边设施的中文在线地图。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["地图", "周边", "路线"],
    use: "适合确认商场、景区、医院等具体位置，对比备选出行路线。",
    steps: ["输入地点或地址。", "选择合适的路线方式。", "出发前核对目的地入口和行程时长。"],
    caution: "网页版与 App 的功能可能不同；路线信息不能代替现场交通标志。"
  },
  {
    slug: "flightradar24", name: "Flightradar24", category: "travel", url: "https://www.flightradar24.com/",
    description: "在地图查看正在飞行的飞机、航班轨迹和公开的航班信息。", pricing: "freemium", account: "按功能而定", language: "英文界面为主", tags: ["航班查询", "飞机", "地图"], featured: true,
    use: "适合接亲友飞机、了解航班动态或好奇头顶正在经过哪架飞机。",
    steps: ["在地图搜索航班号或机场。", "查看公开的飞机位置和航班记录。", "出行时再通过航空公司或机场核对实际航班状态。"],
    caution: "数据可能有延迟、覆盖不足或缺失，不能代替航空公司与机场的官方行程通知。"
  },
  {
    slug: "rome2rio", name: "Rome2Rio", category: "travel", url: "https://www.rome2rio.com/",
    description: "比较两个地点之间的飞机、火车、汽车、巴士和渡轮出行路线。", pricing: "free", account: "可直接使用", language: "英文界面为主", tags: ["旅行", "路线", "换乘"],
    use: "适合跨城市、跨国家旅行时先查看有哪些交通组合和大致耗时。",
    steps: ["输入出发地与目的地。", "对比不同交通组合及时间。", "打开实际承运方网站核对班次和票价。"],
    caution: "路线和估算金额可能变化；预订、签证、换乘及交通限制以当地实际要求为准。"
  },
  {
    slug: "mafengwo", name: "马蜂窝", category: "travel", url: "https://www.mafengwo.cn/",
    description: "查旅行目的地、景点和游记攻略，帮助规划自己的路线。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["旅行攻略", "景点", "游记"],
    use: "适合规划节假日旅行、了解目的地风土人情和参考他人的游玩经验。",
    steps: ["搜索想去的目的地。", "对照不同时间、作者的攻略和地点资料。", "根据自己的预算、天气和开放时间整理行程。"],
    caution: "用户分享和历史攻略可能已过时，营业时间及预订费用以服务方的当前信息为准。"
  },
  {
    slug: "xiachufang", name: "下厨房", category: "consumer", url: "https://www.xiachufang.com/",
    description: "从家里已有食材出发，查家常菜、快手菜和早餐的做法。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["菜谱", "做饭", "食材"], featured: true,
    use: "适合不知道今晚吃什么、初次尝试新菜或希望利用冰箱里剩余的食材。",
    steps: ["输入现有食材或菜名。", "比较配料、步骤和参与者的反馈。", "根据实际份量调整，注意食品安全。"],
    caution: "部分内容由用户投稿，食材处理和烹饪时间需结合实际情况判断；付费服务按网站说明。"
  },
  {
    slug: "smzdm", name: "什么值得买", category: "consumer", url: "https://www.smzdm.com/",
    description: "寻找购前经验、产品讨论和各类消费优惠信息。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["优惠", "购物", "买前攻略"],
    use: "适合购买家电、数码、日用品前看看别人的使用体验和常见选择。",
    steps: ["搜索商品名称或型号。", "优先阅读有清楚依据的体验与比较。", "跳转商家之前核对现价、型号和售后。"],
    caution: "站内可能含推广与用户内容，优惠、价格和返利规则以实际商家页面为准。"
  },
  {
    slug: "manmanbuy", name: "慢慢买", category: "consumer", url: "https://www.manmanbuy.com/",
    description: "查商品的历史价格走势，购物前比较近期价格变化。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["历史价格", "比价", "省钱"], featured: true,
    use: "适合大促前、买家电或者面对限时优惠时判断价格是否符合自己的预算。",
    steps: ["复制商品链接或搜索商品型号。", "查看支持渠道的历史价格信息。", "打开官方商家，核对规格和最终结算价。"],
    caution: "历史数据可能缺少优惠券、满减或会员价，不同型号也可能混淆；实际成交价以结算页面为准。"
  },
  {
    slug: "dianping", name: "大众点评", category: "consumer", url: "https://www.dianping.com/",
    description: "查附近餐厅、美食和本地生活场所，参考公开照片及评价。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["美食", "餐厅", "本地生活"],
    use: "适合朋友聚餐、周末探店或到陌生城市后发现附近好吃的地方。",
    steps: ["选择城市并搜索地点或品类。", "参考近期评价、图片和价格区间。", "到店前确认营业时间、位置及套餐规则。"],
    caution: "评价、套餐和营业信息可能变化，部分功能需要 App 或登录。"
  },
  {
    slug: "consumer12315", name: "全国12315平台", category: "consumer", url: "https://www.12315.cn/", source: "https://www.beijing.gov.cn/fuwu/bmfw/bmjy/202504/t20250409_4060597.html",
    description: "遇到消费纠纷时，了解并进入市场监管部门的官方投诉举报渠道。", pricing: "free", account: "通常需账号", language: "中文界面", tags: ["消费维权", "投诉", "官方服务"],
    use: "适合购物、接受服务后需要了解正规投诉渠道的人。",
    steps: ["先保留订单、支付凭证与沟通记录。", "阅读平台投诉、举报的适用范围及提示。", "按官方页面要求选择相应渠道和地区办理。"],
    caution: "如网页暂时无法打开，可通过12315热线或官方小程序查询办理方式。投诉涉及个人信息，请核对官方渠道。"
  },
  {
    slug: "douban-movie", name: "豆瓣电影", category: "leisure", url: "https://movie.douban.com/",
    description: "查电影电视剧信息、评分、短评和片单，解决不知道看什么的问题。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["电影", "电视剧", "片单"], featured: true,
    use: "适合周末找电影、回忆片名、了解演员或收藏自己的观影清单。",
    steps: ["搜索影片名称或浏览榜单。", "查看类型、简介和不同用户的评价。", "通过有授权的播放平台观看喜欢的影片。"],
    caution: "网站的评分和评论属于用户意见，播放版权、片源和可用地区由实际平台决定。"
  },
  {
    slug: "cctv", name: "央视网节目官网", category: "leisure", url: "https://tv.cctv.com/",
    description: "观看央视官方节目、纪录片、直播及点播内容，查节目播出信息。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["纪录片", "电视节目", "直播"],
    use: "适合寻找正规节目资源、补看纪录片和查询电视节目播出时间。",
    steps: ["通过频道、栏目或搜索选择节目。", "查看节目介绍与播放入口。", "依据页面提示选择直播或点播。"],
    caution: "节目版权、地区播放权限和可回看时间以央视网实际页面为准。"
  },
  {
    slug: "radio-garden", name: "Radio Garden", category: "leisure", url: "https://radio.garden/",
    description: "旋转地球，点击城市中的广播电台，随时听听不同地方的声音。", pricing: "freemium", account: "可直接使用", language: "英文界面", tags: ["广播", "音乐", "世界探索"], featured: true,
    use: "适合工作休息时听广播、探索海外文化或练习另一种语言的听力。",
    steps: ["在地球地图选择感兴趣的城市。", "点击绿色电台标记。", "切换频道并收藏喜欢的电台。"],
    caution: "各地区广播权利、网络和在线电台状态可能不同，个别频道会无法播放。"
  },
  {
    slug: "windowswap", name: "WindowSwap", category: "leisure", url: "https://www.window-swap.com/",
    description: "打开随机窗口影像，暂时换个视角看看远方的街景、雨天或日落。", pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["风景", "放松", "云旅行"],
    use: "适合忙碌间隙看一会儿别处的生活风景，为休息换个环境。",
    steps: ["进入站点选择公开窗口。", "调节播放声音至舒适音量。", "切换想看的窗景或按页面功能探索。"],
    caution: "免费窗口数量、会员功能与视频加载状态可能变化；请留意音量。"
  },
  {
    slug: "softmurmur", name: "A Soft Murmur", category: "leisure", url: "https://asoftmurmur.com/",
    description: "自由混合雨声、海浪、风声等环境音，制作自己的背景声音。", pricing: "freemium", account: "可直接使用", language: "英文界面", tags: ["白噪音", "放松", "环境音"],
    use: "适合阅读、写字、工作休息时希望增加轻柔背景音的人。",
    steps: ["打开页面，选择喜欢的声音。", "分别调整各声音音量，组合成舒适背景。", "不需要时暂停播放。"],
    caution: "环境声音仅作为日常休闲体验；使用耳机时注意适度音量。"
  },
  {
    slug: "neal-fun", name: "Neal.fun", category: "leisure", url: "https://neal.fun/",
    description: "集合富有创意的互动网页，用有趣的方式体验小游戏和知识探索。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["小游戏", "趣味网站", "冷知识"], featured: true,
    use: "适合空闲几分钟探索新奇网页、和朋友分享有趣的互动体验。",
    steps: ["浏览主页上的互动项目。", "点进喜欢的主题，跟随页面提示操作。", "体验后返回主页尝试另一项内容。"],
    caution: "项目内容、可用性和设备要求可能变化，部分体验需要更大屏幕或英文阅读。"
  },
  {
    slug: "little-alchemy", name: "Little Alchemy 2", category: "leisure", url: "https://littlealchemy2.com/",
    description: "通过组合不同元素发现新事物，适合随手尝试的轻量合成小游戏。", pricing: "free", account: "可直接使用", language: "英文界面", tags: ["小游戏", "解谜", "休闲"],
    use: "适合想换换脑子、和家人一起尝试发现不同组合的人。",
    steps: ["打开游戏，从已有元素开始。", "拖动两个元素进行组合。", "观察新发现，再继续尝试不同的搭配。"],
    caution: "游戏中的合成规则是娱乐设定，与现实化学、科学实验无关。"
  },
  {
    slug: "smartedu", name: "国家智慧教育公共服务平台", category: "learning", url: "https://www.smartedu.cn/",
    description: "查找基础教育、职业教育、高等教育等不同阶段的公开学习资源。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["教育资源", "公开课", "学习"],
    use: "适合家长、学生和成年人寻找由教育机构提供的系统性课程入口。",
    steps: ["根据需要进入相应教育阶段或资源分类。", "搜索科目、年级或课程主题。", "按具体平台要求选择观看和练习。"],
    caution: "部分平台需要对应账号或年龄身份条件，学习资源与可访问范围以官方平台为准。"
  },
  {
    slug: "shidian", name: "识典古籍", category: "learning", url: "https://www.shidianguji.com/",
    description: "在线检索和阅读数字化古籍，探索传统文化、历史文献和经典著作。", pricing: "free", account: "可直接使用", language: "中文界面", tags: ["古籍", "阅读", "传统文化"],
    use: "适合对历史、古诗文和传统文化感兴趣，希望方便查阅原始典籍的普通读者。",
    steps: ["搜索书名、作者或关键词。", "打开对应版本，查看文本与原页。", "引用时记录作品及版本信息。"],
    caution: "古籍数字化文本可能有识别或整理误差，重要引用应对照原图和版本。"
  },
  {
    slug: "national-library", name: "中国国家图书馆", category: "learning", url: "https://www.nlc.cn/",
    description: "查询馆藏目录、了解借阅服务，并发现图书、古籍和数字阅读资源。", pricing: "free", account: "按功能而定", language: "中文界面", tags: ["图书馆", "阅读", "数字资源"],
    use: "适合找一本书、了解图书馆数字资源或探索公开的文化和学习内容。",
    steps: ["进入馆藏目录或数字资源入口。", "按书名、作者或关键词查找资料。", "根据资源提示使用开放内容或办理读者登录。"],
    caution: "不同数字资源有不同的授权及访问范围，部分可能需要读者资格、登录或到馆。"
  },
  {
    slug: "chatgpt", name: "ChatGPT", category: "ai", url: "https://chatgpt.com/",
    description: "从一段灵感开始，协助写作、分析材料、解释问题和编程。",
    pricing: "freemium", account: "按功能而定", language: "可中文对话", tags: ["写作", "代码", "AI问答"], featured: true,
    use: "适合需要反复讨论、起草文档、解释概念或梳理工作思路的人。",
    steps: ["说清目标、背景和期望的输出格式。", "提供相关资料，让它先列出方案再细化。", "对关键事实、数据和引用进行人工核对。"],
    caution: "模型、功能、使用额度及地区可用性以官方当前说明为准；不要把未经核对的回答直接用于重要决策。"
  },
  {
    slug: "deepseek", name: "DeepSeek", category: "ai", url: "https://chat.deepseek.com/", source: "https://www.deepseek.com/",
    description: "面向中文用户的 AI 对话工具，可辅助逻辑分析、代码与文字整理。",
    pricing: "free", account: "通常需账号", language: "中文界面", tags: ["中文AI", "推理", "代码"], featured: true,
    use: "适合需要梳理思路、练习数学或处理结构化文字的人。",
    steps: ["打开网页版并登录。", "把问题拆成条件、目标和限制。", "检查推导过程，复核参考资料。"],
    caution: "网页服务与 API 的费用和额度可能不同；复杂推理与引用仍需要验证。"
  },
  {
    slug: "doubao", name: "豆包", category: "ai", url: "https://www.doubao.com/chat/",
    description: "面向中文场景的 AI 助手，可用于日常问答、改写和创意整理。",
    pricing: "freemium", account: "通常需账号", language: "中文界面", tags: ["中文AI", "问答", "灵感"],
    use: "适合快速写短文、整理创作思路或用中文讨论日常问题。",
    steps: ["描述用途并给出例子。", "按希望的语气或字数要求迭代输出。", "检查专有名词与实际信息。"],
    caution: "不同功能和生成额度可能有差异；重要资料先做脱敏处理。"
  },
  {
    slug: "kimi", name: "Kimi", category: "ai", url: "https://www.kimi.com/",
    description: "通过对话整理资料、总结文档与生成写作思路。",
    pricing: "freemium", account: "通常需账号", language: "可中文对话", tags: ["文档", "阅读", "总结"],
    use: "适合阅读长材料、汇总会议内容或提炼学习笔记。",
    steps: ["打开工具，准备允许上传的资料。", "指定要提取的观点、表格或问题。", "回到原文检查遗漏与误读。"],
    caution: "文件支持、上传大小、会员权益及地区要求以官网为准。"
  },
  {
    slug: "claude", name: "Claude", category: "ai", url: "https://claude.ai/", source: "https://claude.com/product/overview",
    description: "用于长文写作、材料理解、任务拆解与代码协作的 AI 助手。",
    pricing: "freemium", account: "通常需账号", language: "可中文对话", tags: ["长文", "写作", "代码"],
    use: "适合需要结构化写作、逐步修改和阅读长材料的用户。",
    steps: ["说明任务与评判标准。", "先请求提纲或修改建议。", "逐段审阅后再定稿。"],
    caution: "不同地区的注册和服务可用性有差异，输出内容须人工核查。"
  },
  {
    slug: "perplexity", name: "Perplexity", category: "ai", url: "https://www.perplexity.ai/",
    description: "把问题转成资料搜索，并帮助浏览和追踪参考来源。",
    pricing: "freemium", account: "按功能而定", language: "可中文提问", tags: ["搜索", "研究", "引用"], featured: true,
    use: "适合初步了解陌生主题、查找资料入口和比较多个来源。",
    steps: ["提出具体问题，限定时间或地区。", "展开引用并打开原始来源。", "用多方资料核对结论。"],
    caution: "引用链接不保证每条结论正确；时效、权限与深度搜索额度请以官网为准。"
  },
  {
    slug: "gemini", name: "Gemini", category: "ai", url: "https://gemini.google.com/",
    description: "Google 的 AI 助手，适合对话、研究思路和多媒体任务。",
    pricing: "freemium", account: "通常需账号", language: "可中文对话", tags: ["AI问答", "研究", "写作"],
    use: "适合已有 Google 服务使用习惯、希望用同一账号尝试 AI 助手的人。",
    steps: ["登录符合地区要求的 Google 账号。", "说明要处理的任务与资料。", "人工复核输出结果。"],
    caution: "可用模型、集成能力及地区支持会变化，涉及个人信息需查看产品的数据设置。"
  },
  {
    slug: "notebooklm", name: "Gemini Notebook", category: "ai", url: "https://notebook.google/",
    description: "原 NotebookLM，用自己的资料搭建 AI 辅助阅读与研究空间。",
    pricing: "freemium", account: "通常需账号", language: "可处理中文资料", tags: ["研究", "文档", "学习"], featured: true,
    use: "适合围绕一组资料进行阅读、提出问题和整理学习提纲。",
    steps: ["建立笔记本，添加有权使用的资料。", "围绕资料提问，要求列出出处。", "对照引用返回原文。"],
    caution: "来源数量、文件类型和高级功能额度有方案差异；避免上传未经许可的保密材料。"
  },
  {
    slug: "ilovepdf", name: "iLovePDF", category: "office", url: "https://www.ilovepdf.com/",
    description: "在线合并、拆分、压缩和转换 PDF 文件。",
    pricing: "freemium", account: "按功能而定", language: "有中文界面", tags: ["PDF", "压缩", "转换"], featured: true,
    use: "适合临时整理公开材料、表格附件和多页 PDF。",
    steps: ["选择合并、压缩或转换工具。", "上传非敏感文件并调整顺序或选项。", "下载结果，抽查每页与文件大小。"],
    caution: "在线处理可能上传文件到外部服务，身份证件、合同等敏感文档优先考虑本地处理。"
  },
  {
    slug: "pdf24", name: "PDF24 Tools", category: "office", url: "https://tools.pdf24.org/", source: "https://www.pdf24.org/en/",
    description: "提供丰富的免费 PDF 工具，覆盖合并、拆分、转换和压缩。",
    pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["PDF", "压缩", "合并"],
    use: "适合希望快速完成常见 PDF 操作而不订阅软件的用户。",
    steps: ["打开需要的 PDF 功能。", "选择文件和处理选项。", "下载并核对页数、顺序和可读性。"],
    caution: "涉及机密材料可评估其本地桌面工具；批量操作前先对样本测试。"
  },
  {
    slug: "deepl", name: "DeepL", category: "office", url: "https://www.deepl.com/translator",
    description: "面向文字和句段的在线翻译工具，便于跨语言阅读和改写。",
    pricing: "freemium", account: "按功能而定", language: "支持中文翻译", tags: ["翻译", "英语", "阅读"],
    use: "适合外文资料初译、邮件表达调整和跨语言对照阅读。",
    steps: ["选定源语言与目标语言。", "粘贴公开文本并检查专有名词。", "结合上下文人工润色。"],
    caution: "免费额度、文档翻译及隐私条款因方案而异；法律和技术文本需要专业校对。"
  },
  {
    slug: "notion", name: "Notion", category: "office", url: "https://www.notion.com/",
    description: "把笔记、项目计划、知识库和数据库整合到同一工作空间。",
    pricing: "freemium", account: "通常需账号", language: "多语言界面", tags: ["笔记", "项目", "知识库"],
    use: "适合建立个人知识库、内容发布计划或项目进度表。",
    steps: ["创建页面或使用空白模板。", "按任务、资料、状态建立简单结构。", "定期归档并控制分享权限。"],
    caution: "团队协作、AI 与高级功能的权益随方案变化；分享页面前检查可见范围。"
  },
  {
    slug: "trello", name: "Trello", category: "office", url: "https://trello.com/",
    description: "用看板和卡片管理任务，从待办到完成一目了然。",
    pricing: "freemium", account: "通常需账号", language: "多语言界面", tags: ["看板", "任务", "协作"],
    use: "适合个人待办、自媒体选题排期和小团队追踪任务。",
    steps: ["创建待办、进行中、完成三个列表。", "把任务拆为可交付的卡片。", "在进度变化时移动卡片。"],
    caution: "自动化、更多视图及高级权限可能需要付费；团队看板注意成员访问权。"
  },
  {
    slug: "drawio", name: "draw.io", category: "office", url: "https://app.diagrams.net/", source: "https://www.drawio.com/",
    description: "在浏览器绘制流程图、思维示意、架构图与业务流程。",
    pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["流程图", "图表", "架构"], featured: true,
    use: "适合将工作流程、方案关系或操作步骤画成清晰图示。",
    steps: ["选择本地保存方式或合适的存储位置。", "用形状和连线建立结构。", "导出图片或保留可编辑图源。"],
    caution: "根据存储方式决定文件去向，分享图表前移除内部信息。"
  },
  {
    slug: "excalidraw", name: "Excalidraw", category: "office", url: "https://excalidraw.com/",
    description: "手绘风格在线白板，用来快速表达思路与协作草图。",
    pricing: "freemium", account: "可直接使用", language: "多语言界面", tags: ["白板", "草图", "流程图"],
    use: "适合会议构思、绘制草稿和表达还在变化的想法。",
    steps: ["新建白板，放置文本、形状和连接线。", "把讨论内容整理成层次。", "导出图像或可编辑文件。"],
    caution: "协作分享和高级产品的账号要求可能不同；重要图稿及时下载备份。"
  },
  {
    slug: "canva", name: "Canva", category: "design", url: "https://www.canva.com/",
    description: "借助设计模板制作海报、封面、演示文稿和社交媒体内容。",
    pricing: "freemium", account: "通常需账号", language: "多语言界面", tags: ["设计", "海报", "PPT"], featured: true,
    use: "适合没有设计基础，需要快速制作视觉内容的学生或创作者。",
    steps: ["选择海报、封面或展示文稿尺寸。", "挑选合适模板，替换文字与素材。", "检查版权、排版与导出规格。"],
    caution: "免费与付费素材的授权条件不同，商用前检查具体素材许可。"
  },
  {
    slug: "photopea", name: "Photopea", category: "design", url: "https://www.photopea.com/",
    description: "浏览器里的图层式图片编辑器，适合裁剪、抠图和编辑 PSD。",
    pricing: "freemium", account: "可直接使用", language: "多语言界面", tags: ["图片", "修图", "PSD"], featured: true,
    use: "适合偶尔修改已有图片或设计源文件而不安装大型软件。",
    steps: ["打开图片或 PSD 文件。", "用图层、选择和调整工具编辑。", "导出目标格式并检查透明背景。"],
    caution: "高级功能和广告情况以网站为准；复杂 PSD 的兼容性先用副本检查。"
  },
  {
    slug: "squoosh", name: "Squoosh", category: "design", url: "https://squoosh.app/",
    description: "在线压缩图片并比较处理前后的质量和文件大小。",
    pricing: "free", account: "可直接使用", language: "英文界面", tags: ["图片压缩", "WebP", "图像优化"], featured: true,
    use: "适合做网站、发布图文前减小图片体积，同时自己控制质量。",
    steps: ["拖入一张图片。", "切换格式、尺寸或压缩参数并对比预览。", "下载并检查画质是否满足用途。"],
    caution: "不同格式对透明背景和动画支持不同；保留原文件。"
  },
  {
    slug: "pexels", name: "Pexels", category: "design", url: "https://www.pexels.com/",
    description: "可按关键词查找照片与视频素材，适合设计、图文和视频背景。",
    pricing: "free", account: "按功能而定", language: "多语言界面", tags: ["图片", "视频素材", "摄影"],
    use: "适合寻找创作背景、配图或视频 B-roll。",
    steps: ["输入场景主题或英文关键词。", "筛选合适的尺寸和构图。", "阅读许可并下载使用。"],
    caution: "素材可用范围不等同于人物肖像、商标等第三方权利的授权，使用前检查具体条款。"
  },
  {
    slug: "unsplash", name: "Unsplash", category: "design", url: "https://unsplash.com/",
    description: "以摄影作品为主的图片资源库，可探索高质量主题图片。",
    pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["摄影", "配图", "图片"],
    use: "适合寻找文章封面、网站配图和视觉参考。",
    steps: ["搜索主题或浏览精选分类。", "选择合适的横竖比例与清晰度。", "确认该图片适用的许可后下载。"],
    caution: "Unsplash 与 Unsplash+ 等内容可能有不同使用条件；商用前核对该素材授权。"
  },
  {
    slug: "figma", name: "Figma", category: "design", url: "https://www.figma.com/",
    description: "协作式设计平台，适合界面、原型、组件与设计讨论。",
    pricing: "freemium", account: "通常需账号", language: "多语言界面", tags: ["UI", "原型", "设计"],
    use: "适合想设计网站或 App 界面，有多人协作需求的创作者。",
    steps: ["创建设计文件并建立画板。", "用组件和样式复用界面元素。", "分享原型前检查权限。"],
    caution: "免费席位、团队协作和高级功能的限制会变化；不要直接复制无授权设计资源。"
  },
  {
    slug: "capcut", name: "CapCut", category: "video", url: "https://www.capcut.com/",
    description: "面向视频创作者的剪辑、字幕、画面调整与 AI 工具平台。",
    pricing: "freemium", account: "按功能而定", language: "多语言界面", tags: ["视频剪辑", "字幕", "短视频"],
    use: "适合希望快速制作短视频、裁剪片段和统一字幕样式的用户。",
    steps: ["选定视频比例并导入有权使用的素材。", "剪掉多余片段、调整声音和字幕。", "按平台规格导出并观看检查。"],
    caution: "在线和桌面版本、会员功能及地区服务可能不同；模板音乐要核对授权。"
  },
  {
    slug: "jianying", name: "剪映", category: "video", url: "https://www.jianying.com/",
    description: "面向中文创作者的剪辑软件及创作资源入口，适合短视频工作流。",
    pricing: "freemium", account: "按功能而定", language: "中文界面", tags: ["视频剪辑", "中文", "自媒体"], featured: true,
    use: "适合抖音、小红书、B站等中文内容创作者，官网提供软件下载与资源。",
    steps: ["从官网下载适合的电脑版或移动版。", "按脚本整理素材，完成剪辑和字幕。", "检查画面、声音、版权后导出。"],
    caution: "部分剪辑和 AI 功能需要客户端或会员；模板与音乐的商业许可单独核对。"
  },
  {
    slug: "loom", name: "Loom", category: "video", url: "https://www.loom.com/",
    description: "快速录制屏幕与讲解，将操作过程通过视频分享。",
    pricing: "freemium", account: "通常需账号", language: "英文界面", tags: ["录屏", "教程", "协作"],
    use: "适合制作软件演示、操作说明和远程反馈视频。",
    steps: ["选择要录制的窗口或屏幕。", "用麦克风说明每个操作步骤。", "检查分享链接的可见范围。"],
    caution: "免费录制时长及分享功能有方案限制；录屏前关闭通知和敏感页面。"
  },
  {
    slug: "descript", name: "Descript", category: "video", url: "https://www.descript.com/",
    description: "通过编辑转录文本来调整视频或播客，适合口播内容整理。",
    pricing: "freemium", account: "通常需账号", language: "英文界面为主", tags: ["视频剪辑", "播客", "字幕"],
    use: "适合长口播、访谈和需要大量文字稿整理的创作者。",
    steps: ["导入有权限处理的录音或视频。", "对照转录修正错字，剪掉多余段落。", "重新播放检查声音和画面同步。"],
    caution: "转录语言、导出格式与免费额度因方案而异；涉及他人声音要取得适当授权。"
  },
  {
    slug: "veed", name: "VEED", category: "video", url: "https://www.veed.io/",
    description: "在浏览器进行视频剪辑、字幕处理和社交媒体格式调整。",
    pricing: "freemium", account: "按功能而定", language: "多语言界面", tags: ["在线剪辑", "字幕", "视频"],
    use: "适合需要临时剪辑一段视频或制作带字幕的内容。",
    steps: ["新建项目并上传素材。", "调整比例、字幕和时间线。", "预览并核对导出限制。"],
    caution: "免费导出可能带水印、分辨率或时长限制；上传前确认素材授权。"
  },
  {
    slug: "kapwing", name: "Kapwing", category: "video", url: "https://www.kapwing.com/",
    description: "在线剪辑和制作短视频、字幕、音频，支持在网页内完成基础工作流。",
    pricing: "freemium", account: "按功能而定", language: "英文界面为主", tags: ["字幕", "短视频", "音频"],
    use: "适合需要快速调整横竖屏比例、添加字幕或整理社交媒体视频的人。",
    steps: ["创建项目，设置目标画布大小。", "组合片段并编辑字幕与音频。", "导出前核对水印和分辨率限制。"],
    caution: "部分功能与无水印导出可能需要付费，具体条件以网站当时的方案为准。"
  },
  {
    slug: "gutenberg", name: "Project Gutenberg", category: "learning", url: "https://www.gutenberg.org/",
    description: "以公版文学为主的免费电子书图书馆，支持多种下载格式。",
    pricing: "free", account: "可直接使用", language: "多语言书籍", tags: ["电子书", "阅读", "文学"],
    use: "适合寻找经典文学、英语阅读材料和历史文本。",
    steps: ["按作者、书名或主题搜索。", "选择适合阅读器的格式。", "检查所在地区作品版权状态。"],
    caution: "作品在美国的公版状态不一定适用于所有地区；再发布前应核对本地版权。"
  },
  {
    slug: "coursera", name: "Coursera", category: "learning", url: "https://www.coursera.org/",
    description: "汇聚大学和机构的在线课程、专业证书与学习路径。",
    pricing: "freemium", account: "通常需账号", language: "多语言课程", tags: ["课程", "学习", "证书"],
    use: "适合希望系统学习某个主题或职业技能的用户。",
    steps: ["按目标技能搜索课程。", "阅读课程大纲、先修要求和费用。", "按课程安排制定学习计划。"],
    caution: "可免费浏览或学习的范围按课程变化，证书与完整课程访问可能收费。"
  },
  {
    slug: "khan-academy", name: "Khan Academy", category: "learning", url: "https://www.khanacademy.org/",
    description: "提供数学、科学等基础学科的讲解和练习资源。",
    pricing: "free", account: "按功能而定", language: "多语言资源", tags: ["数学", "科学", "课程"],
    use: "适合系统复习基础知识、补齐概念和通过练习理解题目。",
    steps: ["选择学科与适合程度。", "先观看讲解，再尝试练习。", "根据错题回到对应知识点。"],
    caution: "语言版本和各地区课程覆盖范围可能不同。"
  },
  {
    slug: "overleaf", name: "Overleaf", category: "learning", url: "https://www.overleaf.com/",
    description: "在线协作 LaTeX 编辑器，适合论文、数学公式及结构化长文排版。",
    pricing: "freemium", account: "通常需账号", language: "英文界面为主", tags: ["论文", "LaTeX", "协作"],
    use: "适合需要投稿模板、数学排版或多人共同撰写文档的人。",
    steps: ["从适用模板或空白项目开始。", "编辑正文、公式和参考文献。", "编译并检查生成的 PDF。"],
    caution: "协作数量、编译时长与历史版本功能按方案变化；投稿前符合出版方模板要求。"
  },
  {
    slug: "openstreetmap", name: "OpenStreetMap", category: "learning", url: "https://www.openstreetmap.org/",
    description: "开放地图项目，可探索各地地理信息并了解社区维护的地图数据。",
    pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["地图", "地理", "开放数据"],
    use: "适合探索地名、街道与地理信息，或了解开放数据的使用。",
    steps: ["搜索地点或在地图中缩放浏览。", "对照图层查看所需信息。", "引用或使用数据时核对开放许可。"],
    caution: "社区地图信息可能更新不及时；地图数据的使用与归属标注需遵循许可。"
  },
  {
    slug: "github", name: "GitHub", category: "developer", url: "https://github.com/",
    description: "探索开源代码、管理 Git 项目并与开发者协作。",
    pricing: "freemium", account: "按功能而定", language: "英文界面为主", tags: ["开源", "Git", "代码"], featured: true,
    use: "适合寻找开源替代工具、学习代码结构和保存版本历史。",
    steps: ["按主题搜索项目并阅读 README。", "检查许可证、更新状态与问题列表。", "从可信来源获取代码并先在隔离环境验证。"],
    caution: "公开仓库不代表代码安全或可任意商用，确认许可证，避免直接运行不明脚本。"
  },
  {
    slug: "codepen", name: "CodePen", category: "developer", url: "https://codepen.io/",
    description: "在线编写 HTML、CSS、JavaScript 并实时查看前端效果。",
    pricing: "freemium", account: "按功能而定", language: "英文界面", tags: ["前端", "CSS", "代码"],
    use: "适合学习页面效果、制作小型交互原型和分享最小示例。",
    steps: ["新建一个示例项目。", "分别编辑结构、样式和脚本。", "测试效果并确认公开或私有设置。"],
    caution: "公开示例可能被他人访问，切勿把密码、真实 API 密钥或私密代码粘入作品。"
  },
  {
    slug: "it-tools", name: "IT Tools", category: "developer", url: "https://it-tools.tech/",
    description: "集合编码转换、文本格式处理和其他常见开发辅助小工具。",
    pricing: "free", account: "可直接使用", language: "多语言界面", tags: ["编码", "文本", "开发"],
    use: "适合临时进行格式转换、检查文本与生成开发测试数据。",
    steps: ["根据任务选择对应工具。", "粘贴非敏感测试内容。", "复制输出并用自己的环境验证。"],
    caution: "具体工具行为和处理位置以项目文档为准；不要提交生产环境的秘密或敏感数据。"
  },
  {
    slug: "regex101", name: "regex101", category: "developer", url: "https://regex101.com/",
    description: "在网页实时测试正则表达式、观察匹配结果并理解语法。",
    pricing: "freemium", account: "可直接使用", language: "英文界面", tags: ["正则", "调试", "文本"],
    use: "适合写文本提取规则、检查复杂匹配与学习正则表达式的人。",
    steps: ["选定与你的语言一致的正则模式。", "输入表达式与测试样本。", "阅读匹配解释，加入反例并验证。"],
    caution: "不同正则引擎存在差异；示例文本应去除敏感信息，最终在目标环境测试。"
  }
];

export const collections = [
  {"slug":"everyday-files","title":"手机电脑之间轻松传文件","subtitle":"网页互传、文字识别、文件转换","description":"整理常见文件传输与文档处理场景，为家庭及日常办公节约时间。","tone":"blue","mark":"▣","tools":["pairdrop","swisstransfer","onlineocr","cloudconvert","printfriendly"],"steps":["根据文件大小和设备关系选择工具。","核对文件属性及接收方，按提示处理或发送。","下载后确认完整性，并妥善保存原文件。"]},
  {"slug":"language-practice","title":"每天十分钟语言和打字练习","subtitle":"汉字笔顺、真人发音与键盘训练","description":"将外语学习、中文查字和打字练习变成几分钟就能开始的小习惯。","tone":"mint","mark":"◫","tools":["hanziwu","hivejoint","forvo","youglish","monkeytype","youdao"],"steps":["选择一个词语、汉字或打字目标。","听发音、观察笔顺或者完成一次练习。","记录遇到的问题，第二天继续。"]},
  {"slug":"creative-five-minutes","title":"不用安装，来一场创意休息","subtitle":"数字沙画、涂鸦、光绘与音乐","description":"五分钟打开一个互动创意网站，随手尝试声音、线条和色彩。","tone":"lavender","mark":"✦","tools":["weavesilk","quickdraw","thisissand","incredibox","chrome-music-lab","virtualpiano"],"steps":["挑选一种自己感兴趣的互动。","尝试一到两种创作方式。","满意时保存作品，按资源许可决定如何分享。"]},
  {"slug":"global-learning","title":"打开浏览器开始全球公开学习","subtitle":"开放课程、图表和阅读资源","description":"用空闲时间学习一个新主题，了解世界趋势或发现值得阅读的书。","tone":"peach","mark":"☀","tools":["mit-ocw","openlearn","classcentral","xuetangx","ourworldindata","weread","douban-books"],"steps":["选一个具体主题，列出一个学习目标。","比较课程或文章的难度与时间要求。","记录学习材料和疑问，逐步深入。"]},
  {"slug":"web-troubleshooting","title":"网络卡顿、网站打不开怎么办？","subtitle":"测速、故障检测与实用计时","description":"用简单工具判断网速并检查常见网站是否正在发生服务故障。","tone":"blue","mark":"⌁","tools":["fast","downtest","stopwatch","cloudconvert","weather-cn"],"steps":["先在当前网络测量网速。","检查打不开的网站有无服务故障。","换一个网络或设备复核并查看官方公告。"]},
  {"slug":"museum-at-home","title":"足不出户逛博物馆","subtitle":"故宫、敦煌、世界艺术与文化","description":"用一台电脑或手机欣赏建筑、壁画和不同文明的数字藏品。","tone":"peach","mark":"◈","tools":["panorama-palace","dunhuang","google-arts","science-museum","atlasobscura"],"steps":["选择一个喜欢的文化主题。","打开展馆或全景场景慢慢观看。","收藏有兴趣的藏品并了解来源。"]},
  {"slug":"family-science","title":"和孩子一起探索科学","subtitle":"互动实验、宇宙、动物直播","description":"把抽象的科学知识变成可观看和可操作的体验。","tone":"mint","mark":"✦","tools":["science-museum","phet","geogebra","stellarium","nasa-apod","explore-live"],"steps":["挑一个感兴趣的科学问题。","一起观察或改变一个实验条件。","通过官方资源理解结果并讨论。"]},
  {"slug":"world-from-home","title":"坐在家里看世界","subtitle":"随机街景、风场、音乐与美食","description":"从地球的自然现象、街道到各地人的生活与文化，用轻松方式探索世界。","tone":"lavender","mark":"◎","tools":["earth-wind","mapcrunch","radiooooo","tasteatlas","windowswap","radio-garden"],"steps":["选择风景、气象、音乐或美食。","探索一个陌生地区。","收藏想继续了解的地方。"]},
  {
    slug: "everyday-kit", title: "生活里总有用得上的网站", subtitle: "天气、快递、字典与小工具",
    description: "出门前查看天气，网购物流随时查，碰到生僻字或不熟悉的单位也可以直接解决。",
    tone: "mint", mark: "⌂", tools: ["weather-cn", "kuaidi100", "zdic", "convertworld", "timeanddate", "iloveimg", "gov-services"],
    steps: ["按眼前要做的事情选择网站。", "输入最少的必要信息，查看结果。", "对涉及证件、订单和个人信息的事项使用官方的安全入口。"]
  },
  {
    slug: "weekend-trip", title: "周末出门前的旅行工具箱", subtitle: "天气、车票、地图与路线",
    description: "从目的地、交通到实际路线，把出发前需要查的几项信息整理在一起。",
    tone: "blue", mark: "◇", tools: ["weather-cn", "railway12306", "amap", "baidu-map", "mafengwo", "flightradar24", "rome2rio"],
    steps: ["先查目的地信息与天气。", "比较路线、车次与行程时间。", "通过官方渠道确认费用、班次和临时变化。"]
  },
  {
    slug: "smart-shopping", title: "买东西前先查一查", subtitle: "历史价格、消费经验与正规渠道",
    description: "帮日常网购和线下消费多做一步核对，比较真实规格、当前价格与实际需求。",
    tone: "peach", mark: "◎", tools: ["manmanbuy", "smzdm", "dianping", "xiachufang", "consumer12315"],
    steps: ["先明确自己真正需要的商品、预算或餐厅类型。", "查历史价格和真实使用经验，比较同规格选项。", "核对最终费用与服务条款，并妥善保存订单信息。"]
  },
  {
    slug: "relax-break", title: "给自己十分钟的互联网漫游", subtitle: "电影、广播、窗景和趣味小玩具",
    description: "不必学习新技术，也不用准备工作。选择一个感兴趣的公开在线体验，轻松休息一会儿。",
    tone: "lavender", mark: "☀", tools: ["douban-movie", "cctv", "radio-garden", "windowswap", "softmurmur", "neal-fun", "little-alchemy"],
    steps: ["挑选喜欢的电影、节目或轻松互动。", "体验一小段时间，保持合适的音量。", "发现喜欢的入口时可以收藏，以后随时回来。"]
  },
  {
    slug: "ai-research", title: "从陌生问题到清晰笔记", subtitle: "AI 搜索、阅读与整理工作流",
    description: "先找到资料，再围绕可靠来源提问，最后形成自己的笔记。适合学习新领域或准备写作选题。",
    tone: "mint", mark: "✦", tools: ["perplexity", "notebooklm", "chatgpt", "deepseek", "deepl"],
    steps: ["用搜索工具找权威来源，逐条打开原文。", "以已核对的资料搭建研究笔记本。", "让 AI 辅助整理大纲和问题，人工完成事实检查。"]
  },
  {
    slug: "office-starter", title: "办公文件轻量工具箱", subtitle: "PDF、流程图和任务整理",
    description: "临时修改文件和画图不必准备复杂软件。先用免费的基础能力，再根据自己的需求评估高级方案。",
    tone: "blue", mark: "▤", tools: ["ilovepdf", "pdf24", "drawio", "excalidraw", "trello"],
    steps: ["从 PDF 的合并与压缩开始，用非敏感文件试操作。", "用流程图或白板说明复杂工作。", "把下一步任务放进看板，定期复盘进度。"]
  },
  {
    slug: "creator-workflow", title: "自媒体从选题到成片", subtitle: "图片素材、封面和短视频制作",
    description: "按实际创作顺序准备素材、设计封面和编辑视频。把版权核对与发布前检查放进日常流程。",
    tone: "peach", mark: "▶", tools: ["doubao", "pexels", "canva", "photopea", "jianying", "capcut", "kapwing"],
    steps: ["整理选题和脚本，准备拥有版权的素材。", "制作原创封面和必要的素材图。", "完成剪辑、字幕和声音检查，再按平台规格导出。"]
  },
  {
    slug: "free-web-kit", title: "打开浏览器就能开始", subtitle: "无需复杂安装的实用工具",
    description: "为临时任务准备一套轻量网页工具。优先选直接可用的基础功能，做完记得保存结果。",
    tone: "lavender", mark: "◈", tools: ["squoosh", "photopea", "excalidraw", "pdf24", "it-tools", "regex101"],
    steps: ["确认任务仅需普通浏览器以及可公开的材料。", "先用小样本做测试，检查结果后再处理正式内容。", "保存源文件和输出结果，避免临时工具成为唯一备份。"]
  }
] as const;

export function categoryName(id: CategoryId) {
  return categories.find(category => category.id === id)?.name ?? id;
}

export function findTool(slug: string) {
  return tools.find(tool => tool.slug === slug);
}

