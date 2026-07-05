/**
 * 儿童识字小报生成器 - 前端逻辑
 */

// ==================== 词汇库 ====================
const VOCABULARY = {
    超市: {
        core: [
            { pinyin: 'shōu yín yuán', word: '收银员' },
            { pinyin: 'gù kè', word: '顾客' },
            { pinyin: 'guǎn lǐ yuán', word: '管理员' }
        ],
        items: [
            { pinyin: 'píng guǒ', word: '苹果' },
            { pinyin: 'niú nǎi', word: '牛奶' },
            { pinyin: 'tuī chē', word: '推车' },
            { pinyin: 'miàn bāo', word: '面包' },
            { pinyin: 'jī dàn', word: '鸡蛋' },
            { pinyin: 'shuǐ guǒ', word: '水果' },
            { pinyin: 'zá huò', word: '杂货' },
            { pinyin: 'shōu yín tái', word: '收银台' }
        ],
        environment: [
            { pinyin: 'huò jià', word: '货架' },
            { pinyin: 'chū kǒu', word: '出口' },
            { pinyin: 'rù kǒu', word: '入口' },
            { pinyin: 'dēng guāng', word: '灯光' },
            { pinyin: 'biāo jià', word: '标价' }
        ]
    },
    医院: {
        core: [
            { pinyin: 'yī shēng', word: '医生' },
            { pinyin: 'hù shi', word: '护士' },
            { pinyin: 'bìng rén', word: '病人' }
        ],
        items: [
            { pinyin: 'tīng zhěn qì', word: '听诊器' },
            { pinyin: 'yào', word: '药' },
            { pinyin: 'bēi zi', word: '杯子' },
            { pinyin: 'chuáng', word: '床' },
            { pinyin: 'zhěn duàn shū', word: '诊断书' },
            { pinyin: 'kǒu zhào', word: '口罩' },
            { pinyin: 'tǐ wēn jì', word: '体温计' },
            { pinyin: 'zhù shè qì', word: '注射器' }
        ],
        environment: [
            { pinyin: 'zhěn shì', word: '诊室' },
            { pinyin: 'hòu zhěn qū', word: '候诊区' },
            { pinyin: 'yào fáng', word: '药房' },
            { pinyin: 'bái dà guà', word: '白大褂' },
            { pinyin: 'guà hào chù', word: '挂号处' }
        ]
    },
    公园: {
        core: [
            { pinyin: 'xiǎo péng yǒu', word: '小朋友' },
            { pinyin: 'bà ba', word: '爸爸' },
            { pinyin: 'mā ma', word: '妈妈' }
        ],
        items: [
            { pinyin: 'qiū qiān', word: '秋千' },
            { pinyin: 'huá tī', word: '滑梯' },
            { pinyin: 'shā kēng', word: '沙坑' },
            { pinyin: 'qǐ qiú', word: '皮球' },
            { pinyin: 'fēng zheng', word: '风筝' },
            { pinyin: 'xiǎo qì chē', word: '小汽车' },
            { pinyin: 'shuǐ qiāng', word: '水枪' },
            { pinyin: 'bīng gù lín', word: '冰淇淋' }
        ],
        environment: [
            { pinyin: 'huā cǎo', word: '花草' },
            { pinyin: 'shù mù', word: '树木' },
            { pinyin: 'cháng yǐ', word: '长椅' },
            { pinyin: 'pēn quán', word: '喷泉' },
            { pinyin: 'xiǎo lù', word: '小路' }
        ]
    },
    学校: {
        core: [
            { pinyin: 'lǎo shī', word: '老师' },
            { pinyin: 'xué sheng', word: '学生' },
            { pinyin: 'xiào zhǎng', word: '校长' }
        ],
        items: [
            { pinyin: 'shū bāo', word: '书包' },
            { pinyin: 'bǐ jì běn', word: '笔记本' },
            { pinyin: 'qiān bǐ', word: '铅笔' },
            { pinyin: 'gāng bǐ', word: '钢笔' },
            { pinyin: 'shū', word: '书' },
            { pinyin: 'kè zhuō', word: '课桌' },
            { pinyin: 'yǐ zi', word: '椅子' },
            { pinyin: 'hēi bǎn', word: '黑板' }
        ],
        environment: [
            { pinyin: 'jiào shì', word: '教室' },
            { pinyin: 'cāo chǎng', word: '操场' },
            { pinyin: 'tú shū guǎn', word: '图书馆' },
            { pinyin: 'láng', word: '走廊' },
            { pinyin: 'tái jiē', word: '台阶' }
        ]
    },
    餐厅: {
        core: [
            { pinyin: 'pēng shī', word: '厨师' },
            { pinyin: 'fú wù yuán', word: '服务员' },
            { pinyin: 'gù kè', word: '顾客' }
        ],
        items: [
            { pinyin: 'fàn cài', word: '饭菜' },
            { pinyin: 'kuài zi', word: '筷子' },
            { pinyin: 'wǎn', word: '碗' },
            { pinyin: 'pán zi', word: '盘子' },
            { pinyin: 'bēi zi', word: '杯子' },
            { pinyin: 'cān zhuō', word: '餐桌' },
            { pinyin: 'cān yǐ', word: '餐椅' },
            { pinyin: 'cài dān', word: '菜单' }
        ],
        environment: [
            { pinyin: 'chú fáng', word: '厨房' },
            { pinyin: 'mén kǒu', word: '门口' },
            { pinyin: 'dēng guāng', word: '灯光' },
            { pinyin: 'zhuāng shì', word: '装饰' },
            { pinyin: 'kè tīng', word: '客厅' }
        ]
    },
    图书馆: {
        core: [
            { pinyin: 'guǎn lǐ yuán', word: '管理员' },
            { pinyin: 'dú zhě', word: '读者' },
            { pinyin: 'xué sheng', word: '学生' }
        ],
        items: [
            { pinyin: 'shū', word: '书' },
            { pinyin: 'zá zhì', word: '杂志' },
            { pinyin: 'bào zhǐ', word: '报纸' },
            { pinyin: 'dú shū zhuō', word: '读书桌' },
            { pinyin: 'yǐ zi', word: '椅子' },
            { pinyin: 'fàng dà jìng', word: '放大镜' },
            { pinyin: 'shū qiā', word: '书卡' },
            { pinyin: 'jì suàn qì', word: '计算器' }
        ],
        environment: [
            { pinyin: 'shū jià', word: '书架' },
            { pinyin: 'dú shū qū', word: '读书区' },
            { pinyin: 'jìng yīn qū', word: '静音区' },
            { pinyin: 'chū kǒu', word: '出口' },
            { pinyin: 'rù kǒu', word: '入口' }
        ]
    },
    农场: {
        core: [
            { pinyin: 'nóng fū', word: '农夫' },
            { pinyin: 'gōng jī', word: '公鸡' },
            { pinyin: 'mǔ jī', word: '母鸡' }
        ],
        items: [
            { pinyin: 'niú', word: '牛' },
            { pinyin: 'yáng', word: '羊' },
            { pinyin: 'zhū', word: '猪' },
            { pinyin: 'luò tuo', word: '骆驼' },
            { pinyin: 'luó bo', word: '萝卜' },
            { pinyin: 'cǎo', word: '草' },
            { pinyin: 'liáng shi', word: '粮食' },
            { pinyin: 'shuǐ gōu', word: '水沟' }
        ],
        environment: [
            { pinyin: 'gāo cǎo', word: '谷草' },
            { pinyin: 'mù wū', word: '木屋' },
            { pinyin: 'lí ba', word: '篱笆' },
            { pinyin: 'tián dì', word: '田地' },
            { pinyin: 'shù lín', word: '树林' }
        ]
    },
    动物园: {
        core: [
            { pinyin: 'guān lǐ yuán', word: '管理员' },
            { pinyin: 'yóu kè', word: '游客' },
            { pinyin: 'xiǎo péng yǒu', word: '小朋友' }
        ],
        items: [
            { pinyin: 'shī zi', word: '狮子' },
            { pinyin: 'dà xiàng', word: '大象' },
            { pinyin: 'cháng jǐng lù', word: '长颈鹿' },
            { pinyin: 'hóu zi', word: '猴子' },
            { pinyin: 'xióng māo', word: '熊猫' },
            { pinyin: 'bào zi', word: '豹子' },
            { pinyin: 'hǔ', word: '虎' },
            { pinyin: 'hú luó bo', word: '胡萝卜' }
        ],
        environment: [
            { pinyin: 'lǒng zi', word: '笼子' },
            { pinyin: 'shuǐ chí', word: '水池' },
            { pinyin: 'huā cǎo', word: '花草' },
            { pinyin: 'shù mù', word: '树木' },
            { pinyin: 'lù pái', word: '路牌' }
        ]
    },
    海滩: {
        core: [
            { pinyin: 'bà ba', word: '爸爸' },
            { pinyin: 'mā ma', word: '妈妈' },
            { pinyin: 'xiǎo péng yǒu', word: '小朋友' }
        ],
        items: [
            { pinyin: 'shā tān', word: '沙滩' },
            { pinyin: 'shā lǒng', word: '沙铲' },
            { pinyin: 'shuǐ tǒng', word: '水桶' },
            { pinyin: 'jiàn zi', word: '毽子' },
            { pinyin: 'tài yáng mào', word: '太阳帽' },
            { pinyin: 'tài yáng jìng', word: '太阳镜' },
            { pinyin: 'yóu yǒng quān', word: '游泳圈' },
            { pinyin: 'làng mào', word: '浪帽' }
        ],
        environment: [
            { pinyin: 'hǎi tān', word: '海滩' },
            { pinyin: 'dà hǎi', word: '大海' },
            { pinyin: 'tài yáng', word: '太阳' },
            { pinyin: 'yún', word: '云' },
            { pinyin: 'shā zhōu', word: '沙洲' }
        ]
    },
    火车站: {
        core: [
            { pinyin: 'jiàng wù yuán', word: '检票员' },
            { pinyin: 'lǚ kè', word: '旅客' },
            { pinyin: 'ān jiǎn yuán', word: '安检员' }
        ],
        items: [
            { pinyin: 'huǒ chē', word: '火车' },
            { pinyin: 'piào', word: '票' },
            { pinyin: 'xíng li', word: '行李' },
            { pinyin: 'lǚ xíng xiāng', word: '旅行箱' },
            { pinyin: 'hòu chē shì', word: '候车室' },
            { pinyin: 'zuò wèi', word: '座位' },
            { pinyin: 'chuāng hù', word: '窗户' },
            { pinyin: 'mén', word: '门' }
        ],
        environment: [
            { pinyin: 'zhàn tái', word: '站台' },
            { pinyin: 'shí kè biǎo', word: '时刻表' },
            { pinyin: 'zhǐ shì pái', word: '指示牌' },
            { pinyin: 'dēng guāng', word: '灯光' },
            { pinyin: 'zhuō yǐ', word: '桌椅' }
        ]
    },
    飞机场: {
        core: [
            { pinyin: 'fēi xíng yuán', word: '飞行员' },
            { pinyin: 'kè rén', word: '客人' },
            { pinyin: 'kōng jiě', word: '空姐' }
        ],
        items: [
            { pinyin: 'fēi jī', word: '飞机' },
            { pinyin: 'xíng li xiāng', word: '行李箱' },
            { pinyin: 'dēng jī pái', word: '登机牌' },
            { pinyin: 'ān jiǎn qì', word: '安检器' },
            { pinyin: 'bǎo ān jī', word: '保安机' },
            { pinyin: 'tuō yùn chē', word: '托运车' },
            { pinyin: 'xiào yuán chē', word: '校车' },
            { pinyin: 'yǐn liào', word: '饮料' }
        ],
        environment: [
            { pinyin: 'háng zhàn dà tīng', word: '航站大厅' },
            { pinyin: 'pǎo dào', word: '跑道' },
            { pinyin: 'hòu jī qū', word: '候机区' },
            { pinyin: 'shā fā', word: '沙发' },
            { pinyin: 'dà màn gāo', word: '大广告' }
        ]
    },
    消防站: {
        core: [
            { pinyin: 'xiāo fáng yuán', word: '消防员' },
            { pinyin: 'duì zhǎng', word: '队长' },
            { pinyin: 'jǐng bào yuán', word: '警报员' }
        ],
        items: [
            { pinyin: 'xiāo fáng chē', word: '消防车' },
            { pinyin: 'shuǐ dài', word: '水带' },
            { pinyin: 'fáng huǒ yī', word: '防火衣' },
            { pinyin: 'tǒu dēng', word: '头盔' },
            { pinyin: 'fáng fēng miàn jù', word: '防风面具' },
            { pinyin: 'jiù hù qiǎng', word: '救火车' },
            { pinyin: 'yún tī', word: '云梯' },
            { pinyin: 'pēn shuǐ qiāng', word: '喷水枪' }
        ],
        environment: [
            { pinyin: 'zhàn gōng', word: '站岗' },
            { pinyin: 'xiāo fáng mén', word: '消防门' },
            { pinyin: 'jǐng bào dēng', word: '警报灯' },
            { pinyin: 'duì fu', word: '队伍' },
            { pinyin: 'cāo chǎng', word: '操场' }
        ]
    },
    警察局: {
        core: [
            { pinyin: 'jǐng chá', word: '警察' },
            { pinyin: 'suǒ zhǎng', word: '所长' },
            { pinyin: 'wēn jǐng', word: '文警' }
        ],
        items: [
            { pinyin: 'jǐng chē', word: '警车' },
            { pinyin: 'jǐng gùn', word: '警棍' },
            { pinyin: 'shǒu kào', word: '手铐' },
            { pinyin: 'duì jiǎng jī', word: '对讲机' },
            { pinyin: 'fú', word: '服' },
            { pinyin: 'mào', word: '帽' },
            { pinyin: 'wén jiàn', word: '文件' },
            { pinyin: 'diàn nǎo', word: '电脑' }
        ],
        environment: [
            { pinyin: 'bàn gōng shì', word: '办公室' },
            { pinyin: 'xún luò qū', word: '巡逻区' },
            { pinyin: 'jǐng shì', word: '警示' },
            { pinyin: 'pái zi', word: '牌子' },
            { pinyin: 'mén kǒu', word: '门口' }
        ]
    },
    理发店: {
        core: [
            { pinyin: 'lǐ fǎ shī', word: '理发师' },
            { pinyin: 'gù kè', word: '顾客' },
            { pinyin: 'shōu yín yuán', word: '收银员' }
        ],
        items: [
            { pinyin: 'jiǎn dāo', word: '剪刀' },
            { pinyin: 'shū zi', word: '梳子' },
            { pinyin: 'tóu fa', word: '头发' },
            { pinyin: 'jìng zi', word: '镜子' },
            { pinyin: 'xǐ tóu chuáng', word: '洗头床' },
            { pinyin: 'hōng fēng qì', word: '吹风机' },
            { pinyin: 'lǐ fǎ dāo', word: '理发刀' },
            { pinyin: 'máo jīn', word: '毛巾' }
        ],
        environment: [
            { pinyin: 'lǐ fǎ yǐ', word: '理发椅' },
            { pinyin: 'zhuō zi', word: '桌子' },
            { pinyin: 'dēng guāng', word: '灯光' },
            { pinyin: 'bō li', word: '玻璃' },
            { pinyin: 'mén lián', word: '门帘' }
        ]
    },
    水果店: {
        core: [
            { pinyin: 'lǎo bǎn', word: '老板' },
            { pinyin: 'gù kè', word: '顾客' },
            { pinyin: 'sòng huò yuán', word: '送货员' }
        ],
        items: [
            { pinyin: 'píng guǒ', word: '苹果' },
            { pinyin: 'xiāng jiāo', word: '香蕉' },
            { pinyin: 'chéng zi', word: '橙子' },
            { pinyin: 'pú tao', word: '葡萄' },
            { pinyin: 'xī guā', word: '西瓜' },
            { pinyin: 'cǎo méi', word: '草莓' },
            { pinyin: 'jú zi', word: '橘子' },
            { pinyin: 'lí', word: '梨' }
        ],
        environment: [
            { pinyin: 'huò jià', word: '货架' },
            { pinyin: 'bīng xiāng', word: '冰箱' },
            { pinyin: 'shōu yín tái', word: '收银台' },
            { pinyin: 'biāo jià', word: '标价' },
            { pinyin: 'mén kǒu', word: '门口' }
        ]
    },
    面包店: {
        core: [
            { pinyin: 'miàn bāo shī', word: '面包师' },
            { pinyin: 'gù kè', word: '顾客' },
            { pinyin: 'shōu yín yuán', word: '收银员' }
        ],
        items: [
            { pinyin: 'miàn bāo', word: '面包' },
            { pinyin: 'dàn gāo', word: '蛋糕' },
            { pinyin: 'bǐng gān', word: '饼干' },
            { pinyin: 'qí sī dàn gāo', word: '戚风蛋糕' },
            { pinyin: 'tiáo zhōu', word: '甜饼' },
            { pinyin: 'nǎi yóu', word: '奶油' },
            { pinyin: 'jī dàn', word: '鸡蛋' },
            { pinyin: 'niú nǎi', word: '牛奶' }
        ],
        environment: [
            { pinyin: 'chú guì', word: '橱柜' },
            { pinyin: 'shōu yín tái', word: '收银台' },
            { pinyin: 'dēng guāng', word: '灯光' },
            { pinyin: 'zhuō zi', word: '桌子' },
            { pinyin: 'mén kǒu', word: '门口' }
        ]
    },
    书店: {
        core: [
            { pinyin: 'lǎo bǎn', word: '老板' },
            { pinyin: 'dú zhě', word: '读者' },
            { pinyin: 'gù kè', word: '顾客' }
        ],
        items: [
            { pinyin: 'shū', word: '书' },
            { pinyin: 'zá zhì', word: '杂志' },
            { pinyin: 'tú huà shū', word: '图画书' },
            { pinyin: 'gù shi shū', word: '故事书' },
            { pinyin: 'kē pǔ shū', word: '科普书' },
            { pinyin: 'cí diǎn', word: '词典' },
            { pinyin: 'bǐ jì běn', word: '笔记本' },
            { pinyin: 'bǐ', word: '笔' }
        ],
        environment: [
            { pinyin: 'shū jià', word: '书架' },
            { pinyin: 'dú shū zhuō', word: '读书桌' },
            { pinyin: 'yǐ zi', word: '椅子' },
            { pinyin: 'dēng guāng', word: '灯光' },
            { pinyin: 'chū kǒu', word: '出口' }
        ]
    },
    花店: {
        core: [
            { pinyin: 'huā yì', word: '花艺师' },
            { pinyin: 'gù kè', word: '顾客' },
            { pinyin: 'sòng huò yuán', word: '送货员' }
        ],
        items: [
            { pinyin: 'méi guī', word: '玫瑰' },
            { pinyin: 'xiàng rì kuí', word: '向日葵' },
            { pinyin: 'hóng sháo yào', word: '红芍药' },
            { pinyin: 'bǎi hé', word: '百合' },
            { pinyin: 'kāng nǎi xīn', word: '康乃馨' },
            { pinyin: 'hú dié lán', word: '蝴蝶兰' },
            { pinyin: 'huā pén', word: '花盆' },
            { pinyin: 'jiǎn dāo', word: '剪刀' }
        ],
        environment: [
            { pinyin: 'huā jià', word: '花架' },
            { pinyin: 'shuǐ píng', word: '水瓶' },
            { pinyin: 'bāo zhuāng zhǐ', word: '包装纸' },
            { pinyin: 'mén kǒu', word: '门口' },
            { pinyin: 'dēng guāng', word: '灯光' }
        ]
    },
    汽车站: {
        core: [
            { pinyin: 'sī jī', word: '司机' },
            { pinyin: 'lǚ kè', word: '旅客' },
            { pinyin: 'jiǎn piào yuán', word: '检票员' }
        ],
        items: [
            { pinyin: 'gōng jiāo chē', word: '公交车' },
            { pinyin: 'chē piào', word: '车票' },
            { pinyin: 'xíng li', word: '行李' },
            { pinyin: 'zuò wèi', word: '座位' },
            { pinyin: 'lún zi', word: '轮子' },
            { pinyin: 'chē mén', word: '车门' },
            { pinyin: 'chuāng hù', word: '窗户' },
            { pinyin: 'lǎ ba', word: '喇叭' }
        ],
        environment: [
            { pinyin: 'zhàn tái', word: '站台' },
            { pinyin: 'hòu chē shì', word: '候车室' },
            { pinyin: 'shí kè biǎo', word: '时刻表' },
            { pinyin: 'zhǐ shì pái', word: '指示牌' },
            { pinyin: 'yǐ zi', word: '椅子' }
        ]
    },
    游泳池: {
        core: [
            { pinyin: 'jiào liàn', word: '教练' },
            { pinyin: 'yóu yǒng zhě', word: '游泳者' },
            { pinyin: 'jiǎn piào yuán', word: '检票员' }
        ],
        items: [
            { pinyin: 'yóu yǒng quān', word: '游泳圈' },
            { pinyin: 'yóu yǒng yī', word: '游泳衣' },
            { pinyin: 'yǔ mào', word: '泳帽' },
            { pinyin: 'yǔ jìng', word: '泳镜' },
            { pinyin: 'shuǐ qiāng', word: '水枪' },
            { pinyin: 'fú bǎn', word: '浮板' },
            { pinyin: 'tuō bǎn', word: '拖板' },
            { pinyin: 'shuǐ wēn jì', word: '水温计' }
        ],
        environment: [
            { pinyin: 'yóu yǒng chí', word: '游泳池' },
            { pinyin: 'shuǐ', word: '水' },
            { pinyin: 'lín yù jiān', word: '淋浴室' },
            { pinyin: 'gèng yī jiān', word: '更衣室' },
            { pinyin: 'zháo tái', word: '躺椅' }
        ]
    }
};

// ==================== API 配置 ====================
const API_CONFIG = {
    baseUrl: 'https://api.kie.ai/api/v1',
    createTaskUrl: '/jobs/createTask',
    queryTaskUrl: '/jobs/recordInfo',
    model: 'nano-banana-pro'
};

// ==================== DOM 元素 ====================
const elements = {
    apiKey: document.getElementById('apiKey'),
    theme: document.getElementById('theme'),
    customTheme: document.getElementById('customTheme'),
    title: document.getElementById('title'),
    generateBtn: document.getElementById('generateBtn'),
    vocabSection: document.getElementById('vocabSection'),
    vocabList: document.getElementById('vocabList'),
    regenerateVocab: document.getElementById('regenerateVocab'),
    confirmVocab: document.getElementById('confirmVocab'),
    promptSection: document.getElementById('promptSection'),
    promptPreview: document.getElementById('promptPreview'),
    copyPrompt: document.getElementById('copyPrompt'),
    generateImage: document.getElementById('generateImage'),
    statusSection: document.getElementById('statusSection'),
    statusText: document.getElementById('statusText'),
    progressFill: document.getElementById('progressFill'),
    resultSection: document.getElementById('resultSection'),
    resultImg: document.getElementById('resultImg'),
    downloadBtn: document.getElementById('downloadBtn'),
    restartBtn: document.getElementById('restartBtn'),
    errorToast: document.getElementById('errorToast'),
    errorMessage: document.getElementById('errorMessage')
};

// ==================== 状态变量 ====================
let currentVocab = {
    core: [],
    items: [],
    environment: []
};
let currentTheme = '';
let generatedPrompt = '';

// ==================== 初始化 ====================
function init() {
    // 加载保存的 API Key
    const savedApiKey = localStorage.getItem('nanoBananaApiKey');
    if (savedApiKey) {
        elements.apiKey.value = savedApiKey;
    }

    // 绑定事件
    bindEvents();
}

// ==================== 事件绑定 ====================
function bindEvents() {
    // 主题选择变化
    elements.theme.addEventListener('change', handleThemeChange);

    // 生成按钮
    elements.generateBtn.addEventListener('click', handleGenerate);

    // 词汇标签页切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', handleTabSwitch);
    });

    // 重新联想
    elements.regenerateVocab.addEventListener('click', handleRegenerateVocab);

    // 确认词汇
    elements.confirmVocab.addEventListener('click', handleConfirmVocab);

    // 复制提示词
    elements.copyPrompt.addEventListener('click', handleCopyPrompt);

    // 生成图片
    elements.generateImage.addEventListener('click', handleGenerateImage);

    // 下载图片
    elements.downloadBtn.addEventListener('click', handleDownload);

    // 重新开始
    elements.restartBtn.addEventListener('click', handleRestart);

    // 关闭错误提示
    document.querySelector('.toast-close').addEventListener('click', () => {
        elements.errorToast.classList.add('hidden');
    });
}

// ==================== 主题选择处理 ====================
function handleThemeChange() {
    const value = elements.theme.value;

    if (value === 'custom') {
        elements.customTheme.classList.remove('hidden');
        currentTheme = '';
    } else {
        elements.customTheme.classList.add('hidden');
        currentTheme = value;
    }
}

// ==================== 生成处理 ====================
function handleGenerate() {
    // 验证输入
    if (!elements.apiKey.value.trim()) {
        showError('请输入 API Key');
        return;
    }

    // 保存 API Key
    localStorage.setItem('nanoBananaApiKey', elements.apiKey.value.trim());

    // 获取主题
    currentTheme = elements.theme.value === 'custom'
        ? elements.customTheme.value.trim()
        : elements.theme.value;

    if (!currentTheme) {
        showError('请选择或输入主题/场景');
        return;
    }

    const title = elements.title.value.trim();
    if (!title) {
        showError('请输入小报标题');
        return;
    }

    // 显示词汇区域并生成词汇
    elements.vocabSection.classList.remove('hidden');
    generateVocab(currentTheme);

    // 隐藏后续区域
    elements.promptSection.classList.add('hidden');
    elements.statusSection.classList.add('hidden');
    elements.resultSection.classList.add('hidden');
}

// ==================== 词汇生成 ====================
function generateVocab(theme) {
    // 从预设词汇库获取
    if (VOCABULARY[theme]) {
        currentVocab = JSON.parse(JSON.stringify(VOCABULARY[theme]));
    } else {
        // 自定义主题，尝试智能匹配
        currentVocab = smartMatchVocab(theme);
    }

    // 显示核心词汇
    renderVocab('core');
}

// ==================== 智能匹配词汇 ====================
function smartMatchVocab(theme) {
    // 关键词到场景的映射
    const keywordMap = {
        '海': '海滩', '沙': '海滩', '浪': '海滩', '游泳': '游泳池',
        '火': '火车站', '铁': '火车站', '站': '火车站',
        '飞': '飞机场', '机': '飞机场', '航': '飞机场',
        '消': '消防站', '防': '消防站', '救': '消防站',
        '警': '警察局', '察': '警察局',
        '理': '理发店', '发': '理发店', '剪': '理发店',
        '水': '水果店', '果': '水果店', '苹果': '水果店', '香蕉': '水果店',
        '面': '面包店', '包': '面包店', '蛋': '面包店', '糕': '面包店',
        '花': '花店', '花': '花店',
        '汽': '汽车站', '巴': '汽车站', '公': '汽车站',
        '泳': '游泳池', '池': '游泳池',
        '超': '超市', '商': '超市', '买': '超市',
        '医': '医院', '病': '医院', '药': '医院',
        '公': '公园', '园': '公园', '玩': '公园',
        '校': '学校', '学': '学校', '教': '学校',
        '餐': '餐厅', '吃': '餐厅', '饭': '餐厅',
        '图': '图书馆', '书': '图书馆', '读': '图书馆',
        '农': '农场', '田': '农场', '种': '农场',
        '动': '动物园', '物': '动物园', ' zoo': '动物园'
    };

    // 尝试匹配
    let matchedTheme = null;
    const themeLower = theme.toLowerCase();

    for (const [keyword, matchedScene] of Object.entries(keywordMap)) {
        if (theme.includes(keyword) || themeLower.includes(keyword)) {
            matchedTheme = matchedScene;
            break;
        }
    }

    // 如果匹配到，返回匹配场景的词汇
    if (matchedTheme && VOCABULARY[matchedTheme]) {
        console.log(`智能匹配：${theme} -> ${matchedTheme}`);
        return JSON.parse(JSON.stringify(VOCABULARY[matchedTheme]));
    }

    // 没匹配到，根据主题生成相关词汇
    return generateRelatedVocab(theme);
}

// ==================== 根据主题生成相关词汇 ====================
function generateRelatedVocab(theme) {
    // 常见物品词库
    const commonItems = [
        { pinyin: 'zhuō zi', word: '桌子' },
        { pinyin: 'yǐ zi', word: '椅子' },
        { pinyin: 'dēng', word: '灯' },
        { pinyin: 'chuāng', word: '窗' },
        { pinyin: 'mén', word: '门' },
        { pinyin: 'dì bǎn', word: '地板' },
        { pinyin: 'qiáng', word: '墙' },
        { pinyin: 'tiān huā bǎn', word: '天花板' },
        { pinyin: 'huā', word: '花' },
        { pinyin: 'cǎo', word: '草' },
        { pinyin: 'shù', word: '树' },
        { pinyin: 'tài yáng', word: '太阳' },
        { pinyin: 'yún', word: '云' },
        { pinyin: 'niǎo', word: '鸟' },
        { pinyin: 'gǒu', word: '狗' },
        { pinyin: 'māo', word: '猫' }
    ];

    // 常见人物词库
    const commonCore = [
        { pinyin: 'bà ba', word: '爸爸' },
        { pinyin: 'mā ma', word: '妈妈' },
        { pinyin: 'xiǎo péng yǒu', word: '小朋友' },
        { pinyin: 'lǎo shī', word: '老师' },
        { pinyin: 'yī shēng', word: '医生' }
    ];

    // 常见环境词库
    const commonEnv = [
        { pinyin: 'fáng zi', word: '房子' },
        { pinyin: 'lù', word: '路' },
        { pinyin: 'qiáo', word: '桥' },
        { pinyin: 'pái zi', word: '牌子' },
        { pinyin: 'dēng guāng', word: '灯光' }
    ];

    return {
        core: commonCore.slice(0, 3),
        items: commonItems.slice(0, 8),
        environment: commonEnv.slice(0, 5)
    };
}

// ==================== 默认词汇 ====================
function getDefaultVocab(theme) {
    return {
        core: [
            { pinyin: 'rén wù', word: '人物' },
            { pinyin: 'zhǔ jiǎo', word: '主角' },
            { pinyin: 'fǔ zhù', word: '辅助' }
        ],
        items: [
            { pinyin: 'wù pǐn', word: '物品1' },
            { pinyin: 'gōng jù', word: '工具' },
            { pinyin: 'dōng xi', word: '东西' },
            { pinyin: 'yòng pǐn', word: '用品' },
            { pinyin: 'shí wù', word: '食物' },
            { pinyin: 'wán jù', word: '玩具' },
            { pinyin: 'shū jí', word: '书籍' },
            { pinyin: 'zhuāng zhì', word: '装置' }
        ],
        environment: [
            { pinyin: 'huán jìng', word: '环境' },
            { pinyin: 'bèi jǐng', word: '背景' },
            { pinyin: 'zhuāng shì', word: '装饰' },
            { pinyin: 'pái zi', word: '牌子' },
            { pinyin: 'jiàn zhù', word: '建筑' }
        ]
    };
}

// ==================== 渲染词汇 ====================
function renderVocab(type) {
    // 更新标签页状态
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.type === type);
    });

    // 渲染词汇列表
    elements.vocabList.innerHTML = currentVocab[type].map((item, index) => `
        <div class="vocab-item">
            <span class="pinyin">${item.pinyin}</span>
            <span class="word">${item.word}</span>
        </div>
    `).join('');
}

// ==================== 标签页切换 ====================
function handleTabSwitch(e) {
    const type = e.target.dataset.type;
    renderVocab(type);
}

// ==================== 重新联想 ====================
function handleRegenerateVocab() {
    generateVocab(currentTheme);
}

// ==================== 确认词汇 ====================
function handleConfirmVocab() {
    const title = elements.title.value.trim();

    // 生成完整提示词
    generatedPrompt = generatePrompt(currentTheme, title, currentVocab);

    // 显示提示词区域
    elements.promptPreview.textContent = generatedPrompt;
    elements.promptSection.classList.remove('hidden');

    // 滚动到提示词区域
    elements.promptSection.scrollIntoView({ behavior: 'smooth' });
}

// ==================== 生成提示词 ====================
function generatePrompt(theme, title, vocab) {
    // 构建核心角色列表
    const coreList = vocab.core.map(v => `${v.pinyin} ${v.word}`).join(', ');

    // 构建物品列表
    const itemsList = vocab.items.map(v => `${v.pinyin} ${v.word}`).join(', ');

    // 构建环境列表
    const envList = vocab.environment.map(v => `${v.pinyin} ${v.word}`).join(', ');

    return `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **主要活动区**：表现 ${theme} 的核心活动。
2.  **物品展示区**：展示相关的工具或物品。
3.  **环境背景区**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单

**重要：画面中必须包含以下所有物体，每一物体旁边必须贴标签：**

**1. 核心角色与设施（必须全部画出）：**
${coreList}

**2. 常见物品/工具（必须全部画出）：**
${itemsList}

**3. 环境与装饰（必须全部画出）：**
${envList}

# 四、识字标注规则

对画面中每一个物体，都必须贴上对应的中文识字标签：
* **标签内容**：拼音（带声调）+ 汉字，两行
* **标签样式**：彩色小贴纸风格，白底黑字，圆形或方形标签
* **标签位置**：紧邻物体旁边，不遮挡物体
* **一一对应**：每个标签必须准确对应一个物体，不可遗漏

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
}

// ==================== 复制提示词 ====================
function handleCopyPrompt() {
    navigator.clipboard.writeText(generatedPrompt).then(() => {
        showToast('提示词已复制到剪贴板', 'success');
    }).catch(() => {
        showError('复制失败，请手动复制');
    });
}

// ==================== 生成图片 ====================
async function handleGenerateImage() {
    const apiKey = elements.apiKey.value.trim();

    // 显示状态区域
    elements.statusSection.classList.remove('hidden');
    elements.promptSection.classList.add('hidden');
    elements.statusText.textContent = '正在创建任务...';
    elements.progressFill.style.width = '20%';

    try {
        // 第一步：创建任务
        const taskData = await createTask(apiKey, generatedPrompt);
        const taskId = taskData.data.taskId;

        elements.statusText.textContent = '任务已创建，正在生成图片...';
        elements.progressFill.style.width = '40%';

        // 第二步：轮询任务状态
        await pollTaskStatus(apiKey, taskId);

    } catch (error) {
        showError(error.message);
        elements.statusSection.classList.add('hidden');
    }
}

// ==================== 创建任务 ====================
async function createTask(apiKey, prompt) {
    const response = await fetch(API_CONFIG.baseUrl + API_CONFIG.createTaskUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: API_CONFIG.model,
            input: {
                prompt: prompt,
                image_input: [],
                aspect_ratio: '3:4',  // 竖版 A4 比例
                resolution: '2K',
                output_format: 'png'
            }
        })
    });

    const data = await response.json();

    if (data.code !== 200) {
        throw new Error(data.msg || '创建任务失败');
    }

    return data;
}

// ==================== 轮询任务状态 ====================
async function pollTaskStatus(apiKey, taskId) {
    elements.statusText.textContent = 'AI 正在生成图片，请稍候...';
    elements.progressFill.style.width = '60%';

    const maxAttempts = 60;  // 最多等待 60 次
    let attempts = 0;

    while (attempts < maxAttempts) {
        await sleep(3000);  // 每 3 秒查询一次

        const statusData = await queryTaskStatus(apiKey, taskId);
        const state = statusData.data.state;

        if (state === 'success') {
            elements.progressFill.style.width = '100%';
            elements.statusText.textContent = '生成完成！';

            // 解析结果
            const resultJson = JSON.parse(statusData.data.resultJson);
            const imageUrl = resultJson.resultUrls[0];

            // 显示结果
            showResult(imageUrl);
            return;
        } else if (state === 'fail') {
            throw new Error(statusData.data.failMsg || '生成失败');
        }

        attempts++;
        const progress = 60 + Math.min(attempts * 1, 35);  // 60% -> 95%
        elements.progressFill.style.width = `${progress}%`;
        elements.statusText.textContent = `正在生成... (${attempts * 3}秒)`;
    }

    throw new Error('生成超时，请重试');
}

// ==================== 查询任务状态 ====================
async function queryTaskStatus(apiKey, taskId) {
    const response = await fetch(
        `${API_CONFIG.baseUrl}${API_CONFIG.queryTaskUrl}?taskId=${taskId}`,
        {
            headers: {
                'Authorization': `Bearer ${apiKey}`
            }
        }
    );

    const data = await response.json();

    if (data.code !== 200) {
        throw new Error(data.msg || '查询任务失败');
    }

    return data;
}

// ==================== 显示结果 ====================
function showResult(imageUrl) {
    elements.resultImg.src = imageUrl;
    elements.resultSection.classList.remove('hidden');
    elements.statusSection.classList.add('hidden');

    // 滚动到结果区域
    elements.resultSection.scrollIntoView({ behavior: 'smooth' });
}

// ==================== 下载图片 ====================
function handleDownload() {
    const imageUrl = elements.resultImg.src;

    // 创建下载链接
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `儿童识字小报_${currentTheme}_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ==================== 重新开始 ====================
function handleRestart() {
    // 清空表单
    elements.title.value = '';
    elements.theme.value = '';
    elements.customTheme.value = '';
    elements.customTheme.classList.add('hidden');

    // 隐藏所有区域
    elements.vocabSection.classList.add('hidden');
    elements.promptSection.classList.add('hidden');
    elements.statusSection.classList.add('hidden');
    elements.resultSection.classList.add('hidden');

    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== 工具函数 ====================
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function showError(message) {
    elements.errorMessage.textContent = message;
    elements.errorToast.classList.remove('hidden');

    // 5秒后自动关闭
    setTimeout(() => {
        elements.errorToast.classList.add('hidden');
    }, 5000);
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <span>${message}</span>
        <button class="toast-close">&times;</button>
    `;

    document.body.appendChild(toast);

    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.remove();
    });

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ==================== 启动 ====================
document.addEventListener('DOMContentLoaded', init);
