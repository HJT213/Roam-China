// 名称 | 省区 | 经纬度 | 南北 | 主题 | 推荐月份 | 景点 | 美食
const cityRows = `
上海|上海|31.23|121.47|南|馆,史,海|3,4,5,9,10,11|外滩,上海博物馆东馆,豫园|生煎,小笼包,葱油拌面
苏州|江苏|31.30|120.62|南|古,史,馆|3,4,5,9,10,11|拙政园,苏州博物馆,平江路|松鼠鳜鱼,苏式汤面,青团
杭州|浙江|30.27|120.15|南|山,古,馆|3,4,5,9,10,11|西湖,灵隐飞来峰,中国茶叶博物馆|片儿川,龙井虾仁,定胜糕
绍兴|浙江|30.00|120.58|南|古,史|3,4,5,9,10,11|鲁迅故里,兰亭,仓桥直街|绍兴臭豆腐,梅干菜扣肉,黄酒棒冰
南京|江苏|32.06|118.80|南|史,馆,古|3,4,5,9,10,11|南京博物院,明孝陵,秦淮河|鸭血粉丝汤,盐水鸭,桂花糖芋苗
扬州|江苏|32.39|119.41|南|古,史,馆|3,4,5,9,10,11|瘦西湖,个园,中国大运河博物馆|扬州炒饭,蟹黄汤包,烫干丝
宁波|浙江|29.87|121.55|南|海,古,馆|4,5,6,9,10,11|天一阁,老外滩,象山松兰山海滨|宁波汤圆,雪菜大黄鱼,年糕
舟山|浙江|29.98|122.21|南|海,山|5,6,7,8,9,10|朱家尖,普陀山,东沙海滨|海鲜面,清蒸带鱼,墨鱼饼
黄山|安徽|29.71|118.34|南|山,古|3,4,5,6,7,8,9,10,11|黄山风景区,宏村,屯溪老街|臭鳜鱼,毛豆腐,黄山烧饼
福州|福建|26.08|119.30|南|古,海,馆|3,4,5,9,10,11,12|三坊七巷,上下杭,鼓山|鱼丸,肉燕,锅边糊
厦门|福建|24.48|118.09|南|海,古|3,4,5,6,9,10,11|鼓浪屿,环岛路,厦门园林植物园|沙茶面,海蛎煎,花生汤
泉州|福建|24.87|118.67|南|史,古,海|3,4,5,9,10,11,12|开元寺,清源山,蟳埔村|面线糊,姜母鸭,土笋冻
深圳|广东|22.54|114.06|南|海,馆,暖|1,2,3,4,10,11,12|深圳湾公园,大鹏所城,深圳博物馆|肠粉,烧鹅,椰子鸡
广州|广东|23.13|113.26|南|古,馆,史,暖|1,2,3,4,10,11,12|陈家祠,沙面,南越王博物院|广式早茶,烧鹅,双皮奶
潮州|广东|23.66|116.62|南|史,古,暖|1,2,3,4,10,11,12|广济桥,牌坊街,开元寺|潮州牛肉火锅,咸水粿,鸭母捻
汕头|广东|23.35|116.68|南|海,古,暖|1,2,3,4,10,11,12|小公园开埠区,南澳岛,礐石风景区|牛肉丸,蚝烙,粿条汤
珠海|广东|22.27|113.57|南|海,暖|1,2,3,4,10,11,12|情侣路,圆明新园,外伶仃岛|横琴蚝,白蕉海鲈,虾饺
海口|海南|20.04|110.20|南|海,古,暖|1,2,3,4,11,12|骑楼老街,雷琼海口火山群,假日海滩|海南粉,老爸茶,清补凉
万宁|海南|18.80|110.39|南|海,暖|1,2,3,4,11,12|日月湾,石梅湾,兴隆热带植物园|东山羊,兴隆咖啡,和乐蟹
三亚|海南|18.25|109.51|南|海,暖|1,2,3,4,11,12|亚龙湾,蜈支洲岛,鹿回头|椰子鸡,清补凉,抱罗粉
北海|广西|21.48|109.12|南|海,暖|1,2,3,4,5,10,11,12|银滩,北海老街,涠洲岛|虾饼,沙虫粥,海鲜粉
南宁|广西|22.82|108.37|南|暖,馆,山|1,2,3,4,10,11,12|青秀山,广西民族博物馆,南宁老友巷|老友粉,柠檬鸭,五色糯米饭
桂林|广西|25.27|110.29|南|山,古|3,4,5,6,9,10,11|漓江,象鼻山,阳朔遇龙河|桂林米粉,阳朔啤酒鱼,荔浦芋扣肉
贵阳|贵州|26.65|106.63|南|山,古,馆|4,5,6,7,8,9,10|青岩古镇,黔灵山,贵州省博物馆|丝娃娃,肠旺面,酸汤鱼
安顺|贵州|26.25|105.95|南|山,古|4,5,6,7,8,9,10|黄果树瀑布,龙宫,天龙屯堡|裹卷,安顺小锅凉粉,夺夺粉
昆明|云南|25.04|102.71|南|山,暖,馆|1,2,3,4,5,6,7,8,9,10,11,12|滇池,翠湖,石林|过桥米线,汽锅鸡,鲜花饼
大理|云南|25.59|100.27|南|山,古,暖|2,3,4,5,6,7,8,9,10,11|洱海,苍山,大理古城|烤乳扇,喜洲粑粑,饵丝
丽江|云南|26.86|100.23|南|山,古,雪|3,4,5,6,7,8,9,10,11|丽江古城,玉龙雪山,黑龙潭|腊排骨,鸡豆凉粉,丽江粑粑
香格里拉|云南|27.83|99.71|南|山,草,古|5,6,7,8,9,10|普达措国家公园,松赞林寺,纳帕海|牦牛肉火锅,酥油茶,青稞饼
成都|四川|30.66|104.07|南|盆,古,馆,史|3,4,5,9,10,11|武侯祠,成都博物馆,都江堰|担担面,红油抄手,川味火锅
重庆|重庆|29.56|106.55|南|盆,古,馆|3,4,5,9,10,11|山城步道,三峡博物馆,大足石刻|重庆火锅,重庆小面,酸辣粉
乐山|四川|29.55|103.77|南|山,盆,史|3,4,5,6,9,10,11|乐山大佛,峨眉山,嘉阳小火车|钵钵鸡,跷脚牛肉,甜皮鸭
阿坝|四川|31.90|102.22|南|山,草,雪|5,6,7,8,9,10|九寨沟,四姑娘山,若尔盖草原|牦牛酸奶,酥油茶,藏式土火锅
西安|陕西|34.34|108.94|北|史,馆,古,盆|3,4,5,9,10,11|秦始皇帝陵博物院,西安城墙,陕西历史博物馆|肉夹馍,羊肉泡馍,凉皮
咸阳|陕西|34.33|108.71|北|史,馆,盆|3,4,5,9,10,11|汉景帝阳陵,乾陵,咸阳博物院|彬州御面,锅盔,汇通面
洛阳|河南|34.62|112.45|北|史,馆,古|3,4,5,9,10,11|龙门石窟,洛阳博物馆,白马寺|洛阳水席,牛肉汤,浆面条
郑州|河南|34.75|113.62|北|史,馆,山|3,4,5,9,10,11|河南博物院,嵩山少林寺,二七纪念塔|河南烩面,胡辣汤,焖饼
武汉|湖北|30.59|114.30|南|馆,史,古|3,4,5,9,10,11|湖北省博物馆,黄鹤楼,东湖|热干面,豆皮,排骨藕汤
长沙|湖南|28.23|112.94|南|馆,史,山|3,4,5,9,10,11|湖南博物院,岳麓书院,橘子洲|臭豆腐,糖油粑粑,剁椒鱼头
张家界|湖南|29.12|110.48|南|山|4,5,6,7,8,9,10|张家界国家森林公园,天门山,大峡谷|三下锅,葛根粉,土家腊肉
北京|北京|39.90|116.40|北|史,馆,古,雪|3,4,5,9,10,11|故宫博物院,八达岭长城,国家博物馆|北京烤鸭,炸酱面,门钉肉饼
天津|天津|39.08|117.20|北|史,馆,古|3,4,5,9,10,11|五大道,天津博物馆,古文化街|煎饼果子,锅巴菜,熟梨糕
承德|河北|40.95|117.96|北|草,史,山|5,6,7,8,9,10|避暑山庄,普陀宗乘之庙,塞罕坝|莜面,羊汤,杏仁茶
张家口|河北|40.77|114.89|北|草,山,雪|1,2,6,7,8,9,12|崇礼滑雪场,张北草原,大境门|莜面窝窝,柴沟堡熏肉,羊肉汤
大同|山西|40.08|113.30|北|史,馆,山|4,5,6,7,8,9,10|云冈石窟,悬空寺,大同博物馆|刀削面,浑源凉粉,羊杂粉
太原|山西|37.87|112.55|北|史,馆,盆|3,4,5,9,10,11|晋祠,山西博物院,太原古县城|过油肉,栲栳栳,刀削面
济南|山东|36.65|117.12|北|史,古,馆|3,4,5,9,10,11|趵突泉,大明湖,山东博物馆|把子肉,油旋,甜沫
青岛|山东|36.07|120.38|北|海,山,古|5,6,7,8,9,10|八大关,崂山,栈桥|鲅鱼水饺,辣炒蛤蜊,青岛啤酒
烟台|山东|37.46|121.45|北|海,史|5,6,7,8,9,10|蓬莱阁,养马岛,烟台山|海肠捞饭,烟台焖子,鲅鱼水饺
威海|山东|37.51|122.12|北|海,史|5,6,7,8,9,10|刘公岛,火炬八街,那香海|海鲜疙瘩汤,鲅鱼饺子,葱烧海参
大连|辽宁|38.91|121.61|北|海,史|5,6,7,8,9,10|星海广场,滨海路,旅顺博物馆|海菜包子,大连焖子,鲅鱼饺子
沈阳|辽宁|41.81|123.43|北|史,馆,雪|1,2,5,6,9,10,12|沈阳故宫,辽宁省博物馆,棋盘山|鸡架,老边饺子,锅包肉
长春|吉林|43.82|125.32|北|雪,馆,史|1,2,6,7,8,12|净月潭,长影旧址博物馆,伪满皇宫博物院|雪衣豆沙,锅包肉,熏肉大饼
吉林|吉林|43.84|126.55|北|雪,山|1,2,6,7,8,12|雾凇岛,松花湖,北大湖滑雪度假区|乌拉满族火锅,煎粉,锅包肉
延吉|吉林|42.89|129.51|北|雪,山|1,2,6,7,8,9,10,12|中国朝鲜族民俗园,延边博物馆,布尔哈通河|延吉冷面,石锅拌饭,打糕
哈尔滨|黑龙江|45.80|126.53|北|雪,史,馆|1,2,6,7,8,12|中央大街,圣索菲亚教堂,哈尔滨冰雪大世界（冬季）|锅包肉,红肠,马迭尔冰棍
牡丹江|黑龙江|44.55|129.63|北|雪,山|1,2,6,7,8,12|镜泊湖,横道河子,雪乡（冬季）|镜泊湖鱼宴,朝鲜族冷面,杀猪菜
呼和浩特|内蒙古|40.84|111.75|北|草,馆,史|5,6,7,8,9,10|内蒙古博物院,大召寺,敕勒川草原|烧麦,手把肉,咸奶茶
乌兰察布|内蒙古|40.99|113.13|北|草,山|5,6,7,8,9|乌兰哈达火山,辉腾锡勒草原,黄花沟|莜面,烤羊腿,奶豆腐
呼伦贝尔|内蒙古|49.21|119.77|北|草,雪|1,2,6,7,8,9,12|莫日格勒河,额尔古纳湿地,呼伦贝尔大草原|手把肉,布里亚特包子,奶皮子
锡林郭勒|内蒙古|43.94|116.09|北|草|6,7,8,9|锡林郭勒草原,贝子庙,乌拉盖草原|手把羊肉,奶皮子,咸奶茶
兰州|甘肃|36.06|103.83|北|史,馆,山|4,5,6,7,8,9,10|甘肃省博物馆,白塔山,黄河中山桥|兰州牛肉面,酿皮,甜醅子
张掖|甘肃|38.93|100.45|北|山,草,史|5,6,7,8,9,10|七彩丹霞,大佛寺,马蹄寺石窟|搓鱼面,卷子鸡,炒炮
敦煌|甘肃|40.14|94.66|北|史,沙,馆|4,5,6,9,10|莫高窟,鸣沙山月牙泉,玉门关|驴肉黄面,杏皮水,羊肉粉汤
西宁|青海|36.62|101.78|北|草,山,馆|5,6,7,8,9,10|塔尔寺,青海湖（周边）,青海省博物馆|手抓羊肉,青海老酸奶,酿皮
海北|青海|36.96|100.90|北|草,山|5,6,7,8,9|祁连草原,卓尔山,门源油菜花海（夏季）|羊肉面片,牦牛酸奶,青稞饼
乌鲁木齐|新疆|43.83|87.62|北|山,草,馆,雪|1,2,5,6,7,8,9,10,12|新疆维吾尔自治区博物馆,国际大巴扎,南山牧场|烤包子,抓饭,大盘鸡
伊宁|新疆|43.91|81.28|北|草,山,古|5,6,7,8,9,10|六星街,喀赞其,伊犁河|羊肉串,椒麻鸡,手工冰淇淋
吐鲁番|新疆|42.95|89.19|北|盆,史,沙|3,4,5,9,10|交河故城,坎儿井,葡萄沟|葡萄,烤羊肉,拌面
喀什|新疆|39.47|75.99|北|盆,古,史,沙|4,5,6,9,10,11|喀什古城,香妃园,艾提尕尔清真寺|烤包子,缸子肉,手工拉面
拉萨|西藏|29.65|91.14|南|山,古,史,馆|4,5,6,7,8,9,10|布达拉宫,大昭寺,西藏博物馆|藏面,甜茶,牦牛肉
南昌|江西|28.68|115.86|南|史,馆|3,4,5,9,10,11|滕王阁,江西省博物馆,八一起义纪念馆|南昌拌粉,瓦罐汤,白糖糕
景德镇|江西|29.27|117.18|南|古,馆|3,4,5,9,10,11|中国陶瓷博物馆,陶阳里,陶溪川|冷粉,碱水粑,饺子粑
合肥|安徽|31.82|117.23|南|古,馆|3,4,5,9,10,11|安徽博物院,三河古镇,包公园|三河米饺,庐州烤鸭,臭鳜鱼
石家庄|河北|38.04|114.51|北|史,馆|3,4,5,9,10,11|河北博物院,正定古城,赵州桥|缸炉烧饼,金凤扒鸡,牛肉罩饼
银川|宁夏|38.49|106.23|北|沙,馆,史|4,5,6,7,8,9,10|西夏陵,宁夏博物馆,贺兰山岩画|手抓羊肉,八宝茶,羊杂碎
库尔勒|新疆|41.73|86.17|北|盆,沙|4,5,6,9,10|孔雀河,库尔勒博物馆,博斯腾湖（周边）|库尔勒香梨,烤鱼,手抓饭
景洪|云南|22.00|100.80|南|暖,山,古|1,2,3,4,11,12|西双版纳总佛寺,曼听公园,告庄西双景|傣味烤鱼,菠萝饭,舂鸡脚
西昌|四川|27.89|102.27|南|盆,山,暖|1,2,3,4,5,9,10,11,12|邛海,泸山,建昌古城|火盆烧烤,醉虾,荞饼
`.trim().split('\n');
const cities = Object.fromEntries(cityRows.map(row => {
  const [name, province, lat, lon, region, tags, months, spots, foods] = row.split('|');
  return [name, { name, province, lat: +lat, lon: +lon, region, tags: tags.split(','), months: months.split(',').map(Number), spots: spots.split(','), foods: foods.split(',') }];
}));
const originRows = `保定|38.87|115.47;唐山|39.63|118.18;秦皇岛|39.94|119.60;廊坊|39.52|116.70;沧州|38.30|116.84;邯郸|36.62|114.49;徐州|34.20|117.28;无锡|31.49|120.31;常州|31.81|119.97;南通|31.98|120.89;镇江|32.19|119.42;连云港|34.60|119.22;泰州|32.46|119.92;温州|27.99|120.70;嘉兴|30.75|120.76;湖州|30.90|120.09;金华|29.08|119.65;义乌|29.31|120.08;台州|28.66|121.42;丽水|28.47|119.92;芜湖|31.34|118.43;蚌埠|32.92|117.38;九江|29.70|116.00;赣州|25.83|114.94;莆田|25.45|119.00;龙岩|25.10|117.02;漳州|24.51|117.65;惠州|23.11|114.42;东莞|23.02|113.75;佛山|23.02|113.12;中山|22.52|113.39;江门|22.58|113.08;揭阳|23.55|116.37;湛江|21.27|110.35;韶关|24.81|113.60;柳州|24.33|109.43;桂平|23.39|110.08;钦州|21.98|108.65;防城港|21.69|108.35;儋州|19.52|109.58;琼海|19.26|110.47;德阳|31.13|104.40;绵阳|31.47|104.68;宜宾|28.75|104.64;泸州|28.87|105.44;南充|30.84|106.11;攀枝花|26.58|101.72;宝鸡|34.36|107.24;渭南|34.50|109.50;汉中|33.07|107.02;延安|36.59|109.49;开封|34.80|114.31;许昌|34.03|113.85;南阳|33.00|112.53;宜昌|30.69|111.29;襄阳|32.00|112.12;荆州|30.34|112.24;黄冈|30.45|114.88;黄石|30.20|115.04;株洲|27.83|113.13;湘潭|27.83|112.94;衡阳|26.89|112.57;岳阳|29.36|113.13;怀化|27.57|110.00;吉首|28.26|109.70;遵义|27.73|106.93;六盘水|26.59|104.83;曲靖|25.49|103.80;玉溪|24.35|102.55;普洱|22.79|100.97;包头|40.66|109.84;赤峰|42.26|118.89;通辽|43.65|122.24;鄂尔多斯|39.61|109.78;淄博|36.81|118.05;潍坊|36.71|119.16;日照|35.42|119.53;临沂|35.10|118.36;泰安|36.20|117.09;曲阜|35.58|116.99;锦州|41.10|121.13;丹东|39.99|124.35;鞍山|41.11|122.99;四平|43.17|124.35;齐齐哈尔|47.35|123.92;大庆|46.59|125.10;佳木斯|46.81|130.32;嘉峪关|39.77|98.29;海东|36.50|102.10;克拉玛依|45.58|84.89;阿勒泰|47.83|88.14;哈密|42.82|93.52;阿克苏|41.17|80.26;博乐|44.90|82.07;林芝|29.65|94.36;日喀则|29.27|88.88`;
const origins = { ...Object.fromEntries(originRows.split(';').map(row => {
  const [name, lat, lon] = row.split('|');
  return [name, { name, lat: +lat, lon: +lon }];
})), ...cities };

const seasons = [
  { id: 'spring', name: '春天', months: [3,4,5], pick: 4, icon: '🌸', range: '3–5 月', idea: '下江南，看花开', places: '苏州 · 杭州 · 绍兴', note: '江南适合赏花、逛园林，山野也渐入青绿。' },
  { id: 'summer', name: '夏天', months: [6,7,8], pick: 7, icon: '🌊', range: '6–8 月', idea: '吹海风，进山避暑', places: '威海 · 大理 · 贵阳', note: '北方海滨、西南高地和草原适合安排夏日行程。' },
  { id: 'autumn', name: '秋天', months: [9,10,11], pick: 10, icon: '🍂', range: '9–11 月', idea: '逛古城，赏秋色', places: '西安 · 洛阳 · 南京', note: '江南和北方古城都适合秋游，深秋可以关注山地红叶。' },
  { id: 'winter', name: '冬天', months: [12,1,2], pick: 1, icon: '❄️', range: '12–2 月', idea: '北方玩雪，南方晒太阳', places: '哈尔滨 · 吉林 · 三亚', note: '选玩雪可以去东北或崇礼，选避寒可以去海南或云南南部。' }
];
const seasonOf = month => seasons.find(item => item.months.includes(month));
const themeNames = { 山:'山川', 海:'海滨', 草:'草原', 盆:'盆地', 史:'历史遗址', 馆:'博物馆', 古:'古镇老街', 暖:'避寒', 雪:'冰雪' };
const airportCities = new Set('北京 上海 广州 深圳 成都 重庆 杭州 西安 南京 武汉 长沙 昆明 大理 丽江 三亚 海口 哈尔滨 长春 沈阳 青岛 烟台 威海 大连 厦门 泉州 福州 兰州 敦煌 西宁 乌鲁木齐 伊宁 喀什 呼伦贝尔 呼和浩特 桂林 北海 南宁 贵阳 张家界 延吉 合肥 银川 天津 郑州 济南 南昌 拉萨 珠海 宁波 黄山 景德镇 安顺 洛阳 承德 大同 舟山 张掖 太原 锡林郭勒 牡丹江 阿坝 香格里拉 库尔勒 景洪 西昌 石家庄 汕头'.split(' '));
const islandCities = new Set(['海口', '三亚', '万宁', '儋州', '琼海']);
const roadCities = new Set(['舟山', '阿坝', '海北']);
const slowRailCities = new Set(['伊宁', '喀什', '库尔勒', '呼伦贝尔', '锡林郭勒', '拉萨', '敦煌']);
const jiangnan = new Set(['上海','苏州','杭州','绍兴','南京','扬州','宁波']);
const winterSun = new Set(['三亚','万宁','海口','景洪','北海']);
const winterSnow = new Set(['哈尔滨','长春','吉林','牡丹江','张家口','延吉']);
const vehicleIcons = { 高铁:'🚄', 火车:'🚆', 飞机:'✈️', 公路:'🚌', 市内:'🚶' };
const roadHub = { 舟山:'宁波', 阿坝:'成都', 海北:'西宁' };
const airHub = { 苏州:'上海', 绍兴:'杭州', 咸阳:'西安', 吉林:'长春', 潮州:'汕头', 乐山:'成都', 乌兰察布:'呼和浩特', 万宁:'三亚', 儋州:'海口', 琼海:'海口', 佛山:'广州', 昆山:'上海', 东莞:'深圳', 中山:'珠海', 漳州:'厦门', 揭阳:'汕头', 西昌:'西昌' };
function distance(a, b) {
  const rad = Math.PI / 180;
  const h = Math.sin((b.lat-a.lat)*rad/2)**2 + Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((b.lon-a.lon)*rad/2)**2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}
function ride(from, to) {
  const km = distance(from, to);
  if (from.name === to.name) return { mode:'市内', icon:vehicleIcons.市内, cost:0, note:'从本地开始游览' };
  const island = islandCities.has(from.name) !== islandCities.has(to.name);
  const nearRoad = km < 40 || (km < 330 && (roadCities.has(from.name) || roadCities.has(to.name)));
  const airEndpoint = place => {
    if (airportCities.has(place.name)) return place.name;
    if (airHub[place.name]) return airHub[place.name];
    return Object.values(cities)
      .filter(city => airportCities.has(city.name) && islandCities.has(city.name) === islandCities.has(place.name))
      .reduce((nearest,city) => !nearest || distance(place,city) < distance(place,nearest) ? city : nearest,null).name;
  };
  const preferFlight = island || km > 1050 || (km > 700 && (slowRailCities.has(from.name) || slowRailCities.has(to.name)));
  let mode = '高铁';
  let via = [];
  let cost;
  let note;
  if (preferFlight && (island || airportCities.has(from.name) || airHub[from.name]) && (island || airportCities.has(to.name) || airHub[to.name])) {
    mode = '飞机';
    const outAirport = airEndpoint(from);
    const inAirport = airEndpoint(to);
    via = [outAirport, inAirport].filter(name => name !== from.name && name !== to.name);
    cost = 3.4 + km / 780 + via.length * 0.9;
    note = via.length ? '经 ' + via.join('、') + ' 衔接地面交通，航班可能需中转' : '优先查询机票，航班可能需中转';
  } else if (nearRoad) {
    mode = '公路';
    cost = 0.7 + km / 65;
    note = '可选城际巴士或自驾';
  } else if (roadCities.has(from.name) || roadCities.has(to.name)) {
    via = [...new Set([roadHub[from.name], roadHub[to.name]].filter(name => name && name !== from.name && name !== to.name))];
    cost = 2.9 + km / 175;
    note = '可经 ' + via.join('、') + ' 换乘巴士或自驾';
  } else if (slowRailCities.has(from.name) || slowRailCities.has(to.name)) {
    mode = '火车';
    cost = 1.3 + km / 85;
    note = '优先查询铁路，可能需换乘';
  } else {
    cost = 1 + km / 185;
    note = '优先查询高铁，可能需换乘';
  }
  return { mode, icon:vehicleIcons[mode], via, cost, note };
}

function fit(city, form) {
  const monthFit = city.months.includes(form.month) ? 9 : 0;
  const themeFit = form.theme && city.tags.includes(form.theme) ? 25 : 0;
  const seasonalTheme = form.seasonStyle && [12,1,2].includes(form.month) && city.tags.includes(form.seasonStyle) ? 28 : 0;
  const modeFit = form.mode === 'nature' && city.tags.some(tag => '山海草盆雪'.includes(tag)) ||
    form.mode === 'culture' && city.tags.some(tag => '史馆古'.includes(tag)) ? 10 : 0;
  const seasonalFit = (form.mode === 'season' || form.mode === 'nature') && [6,7,8].includes(form.month)
    && city.tags.some(tag => '山海草'.includes(tag)) && city.months.includes(form.month) ? 5 : 0;
  const jiangnanFit = form.mode === 'season' && [3,4,5,9,10,11].includes(form.month) && jiangnan.has(city.name) ? 7 : 0;
  const winterFit = ![12,1,2].includes(form.month) ? 0 :
    form.seasonStyle === '暖' && winterSun.has(city.name) || form.seasonStyle === '雪' && winterSnow.has(city.name) ? 14 :
    form.mode === 'season' && (winterSun.has(city.name) || winterSnow.has(city.name)) ? 9 : 0;
  return monthFit + themeFit + seasonalTheme + modeFit + seasonalFit + jiangnanFit + winterFit;
}

function recommend(from, form) {
  let pool = Object.values(cities).filter(city => city.name !== from.name && (!form.region || city.region === form.region));
  const winterChoice = [12,1,2].includes(form.month) && form.seasonStyle;
  const fullyMatched = pool.filter(city => (!form.theme || city.tags.includes(form.theme)) &&
    (!winterChoice || (city.tags.includes(winterChoice) && city.months.includes(form.month))));
  if (fullyMatched.length >= form.count) pool = fullyMatched;
  const scores = Object.fromEntries(pool.map(city => [city.name, fit(city, form)]));
  const travelPenalty = (form.days <= form.count + 1 ? 3.8 : 2.2);
  const base = pool.map(city => ({ path:[city], score:scores[city.name] - ride(from, city).cost * travelPenalty }));
  // 保留多条候选路径，避免只选离出发地最近的城市而错过更顺的组合。
  let frontier = base.sort((a,b) => b.score - a.score).slice(0, 42);
  for (let step = 1; step < form.count; step++) {
    frontier = frontier.flatMap(route => {
      const previous = route.path.at(-1);
      return pool.filter(city => !route.path.includes(city)).map(city => ({
        path:[...route.path, city],
        score:route.score + scores[city.name] - ride(previous, city).cost * travelPenalty * 1.5
      }));
    }).sort((a,b) => b.score - a.score).slice(0, 42);
  }
  return frontier[0]?.path || [];
}

function orderSelected(from, chosen) {
  let best = { cost:Infinity, path:[] };
  function visit(previous, left, path, cost) {
    if (cost >= best.cost) return;
    if (!left.length) {
      best = { cost, path };
      return;
    }
    left.forEach(city => visit(city, left.filter(item => item !== city), [...path,city], cost + ride(previous,city).cost));
  }
  visit(from, chosen, [], 0);
  return best.path;
}
function planTrip(originName, form) {
  const from = origins[originName];
  const path = form.mode === 'cities' ? orderSelected(from, form.chosen.map(name => cities[name])) : recommend(from, form);
  const legs = path.map((city,index) => ride(path[index-1] || from, city));
  const stay = path.map(() => 1);
  const byPriority = path.map((_,index) => index).sort((a,b) =>
    fit(path[b],form) - fit(path[a],form) || legs[b].cost - legs[a].cost || a-b);
  for (let day = path.length; day < form.days; day++) {
    stay[byPriority[(day-path.length) % path.length]]++;
  }
  return {
    origin:originName, month:form.month, days:form.days, names:path.map(city => city.name),
    stay, checked:0, theme:form.theme, mode:form.mode, region:form.region, seasonStyle:form.seasonStyle
  };
}
