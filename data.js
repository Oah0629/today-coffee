// 食材、配方、歪樓飲品的資料。要加新飲品只要改這個檔案。
// 食材: [id, 名稱, 分類, 種類, 顏色, 溫度, 圖示]
// 種類: liq 液體 / syr 會沉底的糖漿 / foam 奶泡 / whip 鮮奶油 / 其他為固體
const TABS = ['咖啡', '奶', '茶與粉', '水果與水', '糖漿', '冰與料', '點綴'];
const ING = {};
[
  ['espresso', '濃縮', 0, 'liq', '#3a1a0e', 88, 'shot'],
  ['drip', '手沖', 0, 'liq', '#5a2c17', 86, 'pot'],
  ['cold', '冷萃', 0, 'liq', '#33170f', 5, 'bottle'],
  ['milk', '鮮奶', 1, 'liq', '#fff6e6', 5, 'carton'],
  ['foam', '奶泡', 1, 'foam', '#fffaf0', 62, 'jug'],
  ['oat', '燕麥奶', 1, 'liq', '#ecd9b8', 5, 'carton'],
  ['coco', '椰奶', 1, 'liq', '#f7f5ef', 5, 'carton'],
  ['whip', '鮮奶油', 1, 'whip', '#fffdf6', 5, 'jug'],
  ['cond', '煉乳', 1, 'syr', '#f6e3b4', 22, 'bottle'],
  ['black', '紅茶', 2, 'liq', '#a23e14', 84, 'pot'],
  ['oolong', '烏龍茶', 2, 'liq', '#c98a34', 84, 'pot'],
  ['hoji', '焙茶', 2, 'liq', '#8a5330', 84, 'pot'],
  ['matcha', '抹茶', 2, 'liq', '#6f9a35', 72, 'bowl'],
  ['cocoa', '可可', 2, 'liq', '#5b2d1c', 74, 'bowl'],
  ['taro', '芋泥', 2, 'syr', '#a98bc4', 30, 'bowl'],
  ['hot', '熱水', 3, 'liq', '#b2dbe4', 92, 'pot'],
  ['water', '冰水', 3, 'liq', '#a5d6e2', 5, 'bottle'],
  ['soda', '氣泡水', 3, 'liq', '#b9e2ea', 4, 'bottle'],
  ['tonic', '通寧水', 3, 'liq', '#e6f1dc', 4, 'bottle'],
  ['orange', '柳橙汁', 3, 'liq', '#ff9d1f', 5, 'carton'],
  ['lemon', '檸檬汁', 3, 'liq', '#f8e36a', 5, 'bottle'],
  ['passion', '百香果', 3, 'liq', '#f2b21c', 5, 'bowl'],
  ['berry', '草莓果泥', 3, 'syr', '#e2405a', 8, 'bowl'],
  ['brown', '黑糖', 4, 'syr', '#3d1a0c', 24, 'bottle'],
  ['caramel', '焦糖', 4, 'syr', '#c4711c', 24, 'bottle'],
  ['vanilla', '香草', 4, 'syr', '#ecd28c', 22, 'bottle'],
  ['hazel', '榛果', 4, 'syr', '#b0793f', 22, 'bottle'],
  ['honey', '蜂蜜', 4, 'syr', '#eda31b', 22, 'bottle'],
  ['rose', '玫瑰', 4, 'syr', '#e88aa4', 22, 'bottle'],
  ['choc', '巧克力醬', 4, 'syr', '#38170f', 24, 'bottle'],
  ['ice', '冰塊', 5, 'ice', '#dff3fa', 0, 'cube'],
  ['boba', '珍珠', 5, 'boba', '#24110c', 0, 'bowl'],
  ['jelly', '咖啡凍', 5, 'jelly', '#4a2415', 0, 'cube'],
  ['pudding', '布丁', 5, 'jelly', '#f4c542', 0, 'cube'],
  ['gelato', '冰淇淋', 5, 'scoop', '#fff0c9', 0, 'scoop'],
  ['marsh', '棉花糖', 5, 'marsh', '#ffffff', 0, 'cube'],
  ['cookie', '餅乾碎', 5, 'crumb', '#35231f', 0, 'bowl'],
  ['cocoap', '可可粉', 6, 'dust', '#5a2a18', 0, 'bowl'],
  ['cinna', '肉桂粉', 6, 'dust', '#a8602b', 0, 'bowl'],
  ['salt', '海鹽', 6, 'dust', '#ffffff', 0, 'bowl'],
  ['peanut', '花生粉', 6, 'dust', '#d6a662', 0, 'bowl'],
  ['mint', '薄荷', 6, 'leaf', '#3f9a4a', 0, 'leaf'],
  ['lslice', '檸檬片', 6, 'slice', '#f7dc4a', 0, 'slice'],
  ['oslice', '柳橙片', 6, 'slice', '#ff9420', 0, 'slice'],
  ['bean', '咖啡豆', 6, 'bean', '#3b1b10', 0, 'bowl'],
  ['cilan', '香菜', 6, 'leaf', '#2f8a34', 0, 'leaf'],
  ['chili', '辣椒', 6, 'crumb', '#d6201f', 0, 'bowl'],
].forEach(([id, name, tab, kind, color, temp, icon]) => ING[id] = { id, name, tab, kind, color, temp, icon });

// 配方: 名稱 | 溫度(H熱 I冰 *常溫分層) | 手法(L分層 M攪勻 S甩杯 -不限) | 材料與份量 | 評語
const RECIPES = `
拿鐵|H|-|espresso22 milk50 foam12|咖啡與奶的標準答案，每間店的臉面。
美式咖啡|H|-|espresso24 hot55|簡單到沒有地方可以躲。
冰美式|I|-|espresso24 water45 ice4|台北夏天的生命維持系統。
卡布奇諾|H|-|espresso22 milk30 foam30|奶泡厚得可以留下鬍子。
冰拿鐵|I|-|espresso22 milk50 ice4|冰塊敲杯子的聲音就是夏天。
珍珠奶茶|I|S|black40 milk25 brown8 boba15 ice3|甩過才算數，這是國家級常識。
馥芮白|H|-|espresso34 milk45 foam5|奶泡很薄，心意很厚。
瑪奇朵|H|-|espresso26 foam10|只給咖啡戴一頂小帽子。
髒髒咖啡|*|L|milk55 espresso22|別攪！冰奶撞熱咖啡就喝這一口。
焦糖瑪奇朵|H|-|espresso22 milk45 foam12 vanilla5 caramel5|甜得很有層次。
黑糖珍珠鮮奶|I|L|brown12 milk60 boba15 ice3|虎紋掛杯，先拍照再喝。
熱可可|H|M|cocoa40 milk35|手冷的時候，它有兩隻手。
摩卡|H|M|espresso22 cocoa15 milk35 choc5|咖啡和巧克力正式交往。
維也納咖啡|H|-|drip60 whip15|不攪拌，讓熱咖啡穿過冷奶油。
阿法奇朵|*|-|espresso22 gelato2|四十秒內吃完，不然就變成湯。
抹茶拿鐵|H|-|matcha25 milk45 foam12|苔蘚色的平靜。
冰抹茶拿鐵|I|L|milk50 matcha25 ice4|白與綠的分界線要乾淨。
焙茶拿鐵|H|-|hoji35 milk35 foam12|像秋天坐在你旁邊。
西西里咖啡|I|-|espresso24 lemon12 water30 ice4|酸得很有精神，義大利南部的早晨。
通寧咖啡|I|L|tonic50 espresso24 ice4|慢慢倒，不然會噴。
橙汁美式|I|L|orange50 espresso24 ice4|日出裝在杯子裡。
冷萃咖啡|I|-|cold60 ice4|等了十二小時，兩分鐘喝完。
燕麥拿鐵|H|-|espresso22 oat50 foam10|有穀倉的香氣。
冰燕麥拿鐵|I|S|espresso22 oat45 brown6 ice4|甩出一層細泡。
椰香拿鐵|I|-|espresso22 coco50 ice4|閉上眼就是墾丁。
越式冰咖啡|I|M|cond14 drip45 ice4|底下的甜要攪上來。
鴛鴦|I|M|black30 drip25 cond12 ice4|茶與咖啡，和平共處。
港式奶茶|H|M|black50 cond14|茶要濃，奶要滑。
鮮奶茶|H|-|black45 milk35|最不會出錯的下午。
烏龍鮮奶|I|-|oolong45 milk28 ice4|高山和牧場的合作案。
芋泥鮮奶|I|L|taro20 milk50 ice3|挖得到真的芋頭。
草莓鮮奶|I|L|berry20 milk55 ice3|冬天限定的粉紅色。
可可鮮奶油|H|-|cocoa40 milk25 whip15|大人也可以點這杯。
棉花糖可可|H|-|cocoa40 milk35 marsh5|等它融一半最好喝。
榛果拿鐵|H|-|espresso22 milk48 foam10 hazel6|整間店都聞得到。
香草拿鐵|H|-|espresso22 milk48 foam10 vanilla6|溫柔的那一型。
黑糖拿鐵|H|-|espresso22 milk48 foam10 brown6|台灣味的焦香。
玫瑰拿鐵|H|-|espresso22 milk48 foam10 rose6|第一次約會專用。
海鹽焦糖拿鐵|I|-|espresso22 milk45 caramel7 salt1 ice4|鹹一點，甜才會更甜。
咖啡凍鮮奶|I|-|milk55 jelly6 brown6 ice2|用粗吸管，認真吸。
布丁奶茶|I|-|black40 milk25 pudding2 ice3|奶茶喝到底有驚喜。
百香綠洲|I|-|passion22 soda45 honey6 ice4|裡面沒有咖啡，但很快樂。
蜂蜜檸檬|I|M|lemon15 honey10 water45 ice4|感冒前一天請喝這杯。
檸檬紅茶|I|S|black50 lemon10 honey6 ice4|泡沫紅茶店的青春。
薄荷摩卡|I|-|espresso22 cocoa12 milk40 mint2 ice4|像吃完巧克力去刷牙。
莫希托咖啡|I|-|cold30 soda35 lemon8 mint3 ice4|沒有酒精，有氣氛。
漂浮冰咖啡|I|-|cold50 gelato1 ice3|昭和喫茶店的招牌動作。
漂浮可可|I|-|cocoa30 milk30 gelato1 cookie6 ice3|小孩看到會尖叫。
餅乾拿鐵|I|S|espresso22 milk45 cookie8 ice3|碎得剛剛好。
草莓抹茶|I|L|berry16 milk35 matcha22 ice3|三層分明，像一面國旗。
芋泥抹茶|I|L|taro18 milk35 matcha22 ice3|紫配綠，意外地合。
髒髒抹茶|H|-|matcha20 espresso20 milk35 foam8|左右為難的人點這杯。
花生拿鐵|H|-|espresso22 milk48 foam10 peanut1|像在喝貢糖。
肉桂卡布|H|-|espresso22 milk30 foam26 cinna1|撒粉那一下最帥。
蜂蜜烏龍|H|M|oolong65 honey8|阿公也會點頭。
康寶藍|H|-|espresso27 whip12|小小一杯，脾氣很大。`.trim().split('\n').map((l, i) => {
  const [name, temp, mix, ings, desc] = l.split('|');
  const need = {}; ings.split(' ').forEach(t => { const m = t.match(/^([a-z]+)(\d+)$/); need[m[1]] = +m[2]; });
  return { id: 'r' + i, name, temp, mix, need, desc, price: 45 + Object.keys(need).length * 15 };
});

// 歪樓飲品：由上往下，第一個符合的成立。hard 的會蓋過正確配方。
// x: {n 份量, T 溫度, mix, toss 甩杯次數, over 滿出來的量, ids, liq 液體總量}
const WEIRD = [
  { name: '空杯子', desc: '客人喝了一口空氣，說尾韻很乾淨。', hint: '什麼都別放就出杯', t: x => !x.ids.length, hard: 1 },
  { name: '吧台淹水', desc: '杯子有極限，你沒有。', hint: '倒滿了還繼續倒', t: x => x.over > 25, hard: 1 },
  { name: '暈車特調', desc: '這杯飛的里程可以換機票了。', hint: '甩杯甩到停不下來', t: x => x.toss >= 15, hard: 1 },
  { name: '人造噴泉', desc: '氣泡水不能甩，現在天花板也知道了。', hint: '有氣泡的東西，甩下去', t: x => (x.n.soda || x.n.tonic) && x.toss >= 3, hard: 1 },
  { name: '岩漿', desc: '蒸氣棒借你，不是讓你煉鋼。', hint: '一直按著蒸氣棒', t: x => x.T >= 97 && x.liq > 10 && x.steam > 1, hard: 1 },
  { name: '不用睡了', desc: '喝完可以看見明天的報紙。', hint: '整杯都是濃縮', t: x => x.n.espresso >= 65 },
  { name: '火鍋湯底', desc: '客人自己拿出了筷子。', hint: '辣椒加香菜', t: x => x.n.chili && x.n.cilan },
  { name: '香菜拿鐵', desc: '有人愛死，有人想死，沒有中間值。', hint: '香菜遇到咖啡', t: x => x.n.cilan && x.n.espresso },
  { name: '花生捲冰淇淋', desc: '少了餅皮，但靈魂到齊了。', hint: '夜市甜點的三樣料', t: x => x.n.peanut && x.n.gelato && x.n.cilan },
  { name: '提神辣咖啡', desc: '醒是醒了，嘴也腫了。', hint: '辣椒咖啡', t: x => x.n.chili && (x.n.espresso || x.n.drip || x.n.cold) },
  { name: '辣到叫媽媽', desc: '你為什麼要這樣對一杯飲料？', hint: '只要有辣椒', t: x => x.n.chili },
  { name: '一碗芫荽', desc: '這是沙拉，請改用叉子。', hint: '只要有香菜', t: x => x.n.cilan },
  { name: '豆花失敗版', desc: '檸檬讓牛奶瞬間想開了。', hint: '牛奶遇到酸', t: x => x.n.lemon && (x.n.milk || x.n.oat || x.n.coco) },
  { name: '冰山一角', desc: '鐵達尼號的客人表示不舒服。', hint: '冰塊放到滿出來', t: x => x.n.ice >= 11 },
  { name: '一杯冰塊', desc: '客人付錢，然後默默咀嚼。', hint: '只放冰塊', t: x => x.ids.length == 1 && x.n.ice },
  { name: '珍珠飯', desc: '建議搭配筷子與滷蛋。', hint: '珍珠多到吸管投降', t: x => x.n.boba >= 40 },
  { name: '白開水', desc: '本店最健康，也最難收錢。', hint: '只倒水', t: x => x.ids.every(i => ['hot', 'water', 'ice'].includes(i)) },
  { name: '螞蟻天堂', desc: '門口已經排了一條黑色的隊伍。', hint: '整杯都是糖漿', t: x => x.syr >= 45 },
  { name: '鮮奶油大樓', desc: '已向市政府申請建照。', hint: '鮮奶油一直擠', t: x => x.n.whip >= 45 },
  { name: '泡泡浴', desc: '聽說洗完皮膚很好。', hint: '幾乎都是奶泡', t: x => x.n.foam >= 50 },
  { name: '海水倒灌', desc: '喝得到太平洋的眼淚。', hint: '海鹽撒太多次', t: x => x.n.salt >= 5 },
  { name: '沙漠旅行', desc: '一口下去，噗，全店都是粉。', hint: '只有粉，沒有水', t: x => x.liq < 1 && x.ids.some(i => ING[i].kind == 'dust') },
  { name: '插花課', desc: '花藝老師給過，飲料老師不給。', hint: '葉子和水果片插滿', t: x => ['mint', 'lslice', 'oslice'].reduce((a, i) => a + (x.n[i] || 0), 0) >= 10 },
  { name: '冰箱清倉', desc: '每樣都有一點，每樣都很後悔。', hint: '一口氣放十種以上', t: x => x.ids.length >= 10 },
  { name: '睡前牛奶', desc: '來咖啡廳點這個，很有主見。', hint: '只有牛奶', t: x => x.ids.every(i => ['milk', 'oat', 'coco', 'foam'].includes(i)) },
  { name: '乾嚼料', desc: '吸管插下去，站得很直。', hint: '有料，沒有飲料', t: x => x.liq < 5 },
  { name: '洗碗水', desc: '顏色對了，其他都不對。', hint: '攪拌一堆互不認識的東西', t: x => x.ids.length >= 6 && x.mix > .8 },
  { name: '放到涼掉', desc: '不冰也不熱，像講到一半的話。', hint: '溫度卡在中間', t: x => x.T > 20 && x.T < 42 && x.liq > 25 },
].map((w, i) => ({ id: 'w' + i, ...w }));
const EXTRA_OK = ['cocoap', 'cinna', 'salt', 'mint', 'bean', 'lslice', 'oslice', 'peanut'];

// 豆子: 名稱、個性、咖啡顏色、指針速度倍率、金色區寬度倍率、完美加分
const BEANS = {
  light: { name: '淺焙', say: '衝得快', c: '#6a3416', bean: '#b5733c', sp: 1.3, w: 1.1, bonus: 7 },
  mid: { name: '中焙', say: '最穩定', c: '#3a1a0e', bean: '#7a4222', sp: 1, w: 1, bonus: 5 },
  dark: { name: '深焙', say: '區間窄', c: '#1c0b06', bean: '#3b1d12', sp: .9, w: .62, bonus: 8 },
};

const UPGRADES = [
  { id: 'grind', name: '好磨豆機', desc: '萃取的「剛好」區間變寬', cost: 500, max: 3 },
  { id: 'steam', name: '雙孔蒸氣棒', desc: '加熱更快，「剛好」範圍變寬', cost: 450, max: 3 },
  { id: 'sofa', name: '絲絨沙發', desc: '客人願意多等 15%', cost: 400, max: 4 },
  { id: 'sign', name: '霓虹招牌', desc: '每杯售價多 10%', cost: 700, max: 4 },
  { id: 'cat', name: '店貓', desc: '摸得到貓，小費加倍', cost: 1500, max: 1 },
];
const GUESTS = [
  { k: 'cat', name: '虎斑先生', c: '#f0a040', say: '我趕時間，但不能難喝。' },
  { k: 'bear', name: '阿熊', c: '#9a6238', say: '昨天沒睡，救我。' },
  { k: 'rabbit', name: '白兔小姐', c: '#fff3f0', say: '可以拍照的那種，謝謝。' },
  { k: 'dog', name: '柴店長', c: '#e2954a', say: '我來看看同業的水準。' },
  { k: 'frog', name: '呱呱', c: '#79b84f', say: '外面好熱，呱。' },
  { k: 'duck', name: '鴨教授', c: '#ffd84a', say: '我的論文還差一杯。' },
  { k: 'mouse', name: '小灰', c: '#b9b4c0', say: '有第二件半價嗎？' },
];
