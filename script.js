const LESSONS = [
  [14, "我们学习汉语。"],
  [16, "他不是老师。"],
  [18, "你是不是日本人？"],
  [20, "哥哥很高。"],
  [22, "这是我的书。"],
  [24, "我买一张地图。"],
  [26, "你有几本汉语书？"],
  [28, "我也学习汉语。"],
  [30, "现在几点？"],
  [32, "“一点钟”和“一个小时”"],
  [34, "“一条鱼”和“一只猫”"],
  [36, "今天几号？"],
  [38, "今天我们学习第十三课。"],
  [40, "“二月”和“两个月”"],
  [42, "“朋友们”和“三个朋友”"],
  [44, "“十多个人”和“十几个人”"],
  [46, "你多大了？"],
  [48, "长江多长？"],
  [50, "我们今天下午两点在车站见面。"],
  [52, "这是一本好书。"],
  [54, "她写的汉字很漂亮。"],
  [56, "这把雨伞是谁的？"],
  [58, "我想喝水。"],
  [60, "你别去！"],
  [62, "我们先学生词，再念课文。"],
  [64, "我们坐火车去北京。"],
  [66, "我们都用筷子吃饭。"],
  [68, "我家离学校不远。"],
  [70, "今天下午两点我们在学校门口见面，好吗？"],
  [72, "今天他们来不来呢？"],
  [74, "你喝茶还是喝咖啡？"],
  [76, "我正在看电视呢。"],
  [78, "我可以进来吗？"],
  [80, "路上有很多车。"],
  [82, "桌上放着两只杯子。"],
  [84, "俄罗斯在中国的北边。"],
  [86, "地图挂在墙上。"],
  [88, "他告诉我昨天是他的生日。"],
  [90, "下雨了。"],
  [92, "昨天我们学了第39课。"],
  [94, "夏天我们常去海边。"],
  [96, "他每天早上六点半起床。"],
  [98, "“各人”和“每人”"],
  [100, "人人都会骑自行车。"],
  [102, "我想和你们一起去。"],
  [104, "我们都愿意帮助他。"],
  [106, "今天早上我六点就起床了。"],
  [108, "咱们走吧！"],
  [110, "来中国以前，她是护士。"],
  [112, "她来中国以前学过汉语。"],
  [114, "他的病已经好了。"],
  [116, "我有点儿累。"],
  [118, "老板叫他去办公室。"],
  [120, "你可以试试。"],
  [122, "她高高兴兴地回家了。"],
  [124, "她很热情地欢迎我们访问她的公司。"],
  [126, "门关着，窗户开着。"],
  [128, "我学了半年汉语。"],
  [130, "我们休息一会儿。"],
  [132, "这些生词我写了三遍。"],
  [134, "妈妈给她买了一件衣服。"],
  [136, "这个汉字怎么念？"],
  [138, "我怎么知道呢？"],
  [140, "十二点了，该吃饭了。"],
  [142, "我的作业做完了。"],
  [144, "那本书我还没看完呢。"],
  [145, "他刚下火车。"],
  [146, "她先在北京住了一年，后来去了南京。"],
  [148, "他们一边喝茶，一边聊天。"],
  [150, "请再念一遍课文。"],
  [152, "谁都不认识他。"],
  [154, "这个汉字我们都不认识。"],
  [156, "别等了，他大概不来了。"],
  [158, "大家如果有问题，就去问老李吧。"],
  [159, "他因为病了，所以没来。"],
  [161, "为了学好汉语，他来到了中国。"],
  [163, "我知道杭州很美，不过我没去过。"],
  [164, "这个汉字连老师都不认识。"],
  [165, "除了汉语，她还会说英语和日语。"],
  [167, "只要你努力，就能学好汉语。"],
  [169, "我一到北京就给你打电话。"],
  [171, "我们是在上海认识的。"],
  [173, "她唱得很好。"],
  [175, "那个商店里的东西贵得很。"],
  [177, "上海是中国最大的城市。"],
  [179, "老师的话我听得懂。"],
  [181, "老师高兴地说：“你的汉语说得很好。”"],
  [183, "我跟她很久没见面了。"],
  [185, "我看不见黑板上的字。"],
  [187, "他们出去了。"],
  [189, "他带来了一些水果。"],
  [191, "她从包里拿出一把雨伞。"],
  [193, "她回家去了。"],
  [195, "他们都站起来了。"],
  [197, "老张把那辆旧车卖了。"],
  [199, "我要把房间收拾一下。"],
  [201, "我想把这些生词复习复习。"],
  [202, "老师把书放在桌子上。"],
  [203, "把车票拿出来。"],
  [204, "请把窗户打开。"],
  [205, "小王把车开到学校去了。"],
  [206, "我把那本小说借给小李了。"],
  [207, "他哥哥比他高。"],
  [209, "她跟姐姐一样高。"],
  [211, "火车没有飞机快。"],
  [213, "风越刮越大。"],
  [215, "我的照相机让小王借去了。"],
  [217, "我没被妈妈骂过。"],
];
const TOTAL = 235,
  ANSWERS = 219,
  $ = (s) => document.querySelector(s);
let page = 1;
const items = [];
function button(text, target, parent) {
  const b = document.createElement("button");
  b.textContent = text;
  b.onclick = () => show(target);
  parent.append(b);
  return b;
}
button("Cover and contents", 1, $("#chapters"));
for (let c = 0; c * 10 < LESSONS.length; c++) {
  const d = document.createElement("details"),
    s = document.createElement("summary");
  const last = Math.min(c * 10 + 10, LESSONS.length);
  s.textContent = `Chapter ${c + 1}: lessons ${c * 10 + 1}–${last}`;
  d.append(s);
  for (let i = c * 10; i < last; i++)
    items.push(button(`${i + 1}. ${LESSONS[i][1]}`, LESSONS[i][0], d));
  $("#chapters").append(d);
}
button("Answers", ANSWERS, $("#chapters"));
function show(n) {
  page = Math.min(TOTAL, Math.max(1, Math.round(n) || 1));
  $("#page").src = `pages/${page}.jpg`;
  $("#page").alt = "Book page " + page;
  $("#num").value = page;
  $("#view").scrollTop = 0;
  let now = -1;
  if (page < ANSWERS)
    LESSONS.forEach((l, i) => {
      if (l[0] <= page) now = i;
    });
  items.forEach((b, i) => b.setAttribute("aria-current", i === now));
  if (now >= 0) items[now].parentElement.open = true;
  $("#now").textContent =
    now >= 0
      ? `Chapter ${Math.floor(now / 10) + 1}, lesson ${now + 1}`
      : page >= ANSWERS
        ? "Answers"
        : "Front pages";
  try {
    localStorage.setItem("page", page);
  } catch {}
}
$("#prev").onclick = () => show(page - 1);
$("#next").onclick = () => show(page + 1);
$("#num").onchange = (e) => show(+e.target.value);
$("#zoom").oninput = (e) => {
  $("#page").style.width = e.target.value + "%";
  $("#page").style.maxWidth = 8 * e.target.value + "px";
};
addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT") return;
  if (e.key === "ArrowLeft") show(page - 1);
  if (e.key === "ArrowRight") show(page + 1);
});
let saved = 1;
try {
  saved = +localStorage.getItem("page") || 1;
} catch {}
show(1);
