/* ==========================================================
   鸟类档案页脚本（bird-detail.html）：按网址参数取资料、填充内容、返回顶部
   ========================================================== */

      // 鸟类资料
      const birdData = {
"tree-sparrow": {
  name: "树麻雀",
  english: "Eurasian Tree Sparrow",
  scientific: "Passer montanus",
  family: "雀科",
  habitat: "城市、村落",
  activity: "日间活动",
  image: "img/树麻雀.jpg",
  intro:
    "树麻雀是城市中常见的小型鸟类，常在建筑物、树木和绿地附近活动，是许多人最熟悉的城市邻居之一。",
  tags: ["城市常见", "群居", "留鸟"],
  appearance:
    "树麻雀体型较小，头顶呈栗褐色，脸颊具有明显的黑色斑点，喉部有黑色区域。背部羽毛以褐色为主，翅膀带有浅色斑纹。观察脸颊上的黑斑，是辨认树麻雀的重要特征。",
  habit:
    "树麻雀通常成群活动，喜欢在屋檐、树洞和建筑物缝隙等位置寻找栖息和繁殖场所。它们行动灵活，常在地面跳跃觅食，也会停留在树枝和电线上。",
  food:
    "主要以植物种子和谷物为食，也会取食昆虫等小型无脊椎动物。繁殖期间，昆虫等动物性食物对雏鸟的生长具有重要作用。",
  distribution:
    "树麻雀广泛分布于欧亚大陆的许多地区，适应能力较强。常见于城市公园、居民区、农田和村落等环境，在我国不少城市都能观察到。",
  observation:
    "可以留意公园草地、树丛边缘和居民区附近的活动。观察时注意它脸颊上的黑斑，以及是否与其他麻雀成群活动。"
},

"blackbird": {
  name: "乌鸫",
  english: "Chinese Blackbird",
  scientific: "Turdus mandarinus",
  family: "鸫科",
  habitat: "林地、公园",
  activity: "日间活动",
  image: "img/乌鸫.jpg",
  intro:
    "乌鸫是一种体型中等的鸫类鸟，常在树林、灌木丛和城市公园中活动，鸣声清亮，是城市绿地中值得留意的鸟类。",
  tags: ["鸣声清亮", "林地鸟类", "留鸟"],
  appearance:
    "雄鸟全身羽毛大多呈黑色，眼圈和嘴部颜色较为鲜明；雌鸟整体颜色偏褐，羽色相对朴素。体型较为匀称，尾部较长。",
  habit:
    "乌鸫常在地面或低矮植被附近活动，觅食时会停下来观察，再快速移动。繁殖期间通常具有一定的领地意识，鸣唱是其常见行为之一。",
  food:
    "主要取食蚯蚓、昆虫和其他小型无脊椎动物，也会食用浆果及其他植物性食物。经常在潮湿的草地和落叶层中寻找食物。",
  distribution:
    "乌鸫分布于我国部分地区，常见于林地、灌丛、庭院和城市公园等环境。不同地区的出现情况和季节活动可能有所差异。",
  observation:
    "清晨可以留意公园草坪、树下和灌木边缘。观察它在地面觅食的动作，也可以尝试辨认它清亮、变化丰富的鸣声。"
},

"spotted-dove": {
  name: "珠颈斑鸠",
  english: "Spotted Dove",
  scientific: "Spilopelia chinensis",
  family: "鸠鸽科",
  habitat: "城市、林地",
  activity: "日间活动",
  image: "img/珠颈斑鸠.jpg",
  intro:
    "珠颈斑鸠是城市公园和居民区中较常见的鸟类，常停留在树枝、电线或建筑物附近，颈侧的黑白斑点是它最醒目的特征。",
  tags: ["城市常见", "树栖", "留鸟"],
  appearance:
    "珠颈斑鸠体型中等，身体主要呈灰褐色，颈部两侧具有黑色底色和白色斑点组成的斑块，像一圈细小的珠状花纹。尾部较长，飞行时可以看到明显的羽色对比。",
  habit:
    "常单独、成对或小群活动，喜欢在树枝、电线等位置停歇，也会到地面寻找食物。繁殖期间通常在树上或灌木中筑巢。",
  food:
    "主要以植物种子、谷物和其他植物性食物为食，常在地面活动并啄食散落的食物。",
  distribution:
    "珠颈斑鸠广泛分布于亚洲部分地区，在我国南方及东部等地较常见。常出现在城市绿地、村落、农田和林缘环境。",
  observation:
    "可以观察它颈侧的斑点、身体颜色和尾部形态。公园树枝、电线以及开阔草地都是比较容易发现它的地方。"
},

"little-egret": {
  name: "白鹭",
  english: "Little Egret",
  scientific: "Egretta garzetta",
  family: "鹭科",
  habitat: "湿地、水域",
  activity: "日间活动",
  image: "img/白鹭.avif",
  intro:
    "白鹭是湿地和水域环境中常见的涉禽，通体洁白，常在浅水区域缓慢行走或停留，寻找鱼类和其他水生动物。",
  tags: ["湿地鸟类", "涉禽", "白色羽毛"],
  appearance:
    "白鹭全身羽毛呈白色，体态修长，颈部较长，嘴细长而尖。腿部较长，脚趾通常呈黄色，是辨认小白鹭类的重要观察特征之一。",
  habit:
    "白鹭常在浅水区域活动，会缓慢行走、停顿观察，也会突然伸颈捕捉水中的猎物。休息时常站立在水边、树枝或其他较高的位置。",
  food:
    "主要捕食小鱼、虾、昆虫和其他水生动物。觅食时会利用细长的嘴快速捕捉猎物。",
  distribution:
    "白鹭分布范围较广，在我国许多地区都能观察到。常见于河流、湖泊、池塘、滩涂和湿地等水域环境。",
  observation:
    "适合在河岸、湖边和湿地浅水区域观察。可以留意它的觅食动作、长腿和黄色脚趾，观察时不要靠近或惊扰鸟类。"
},

"light-vented-bulbul": {
  name: "白头鹎",
  english: "Light-vented Bulbul",
  scientific: "Pycnonotus sinensis",
  family: "鹎科",
  habitat: "城市、林地",
  activity: "日间活动",
  image: "img/白头鹎.jpg",
  intro:
    "白头鹎是我国东部和南部城市中较常见的鸟类，常在树木和灌木间活动，头部的白色区域和活跃的鸣叫较容易引起注意。",
  tags: ["城市常见", "鸣叫活跃", "留鸟"],
  appearance:
    "白头鹎头部具有明显的白色区域，眼部附近有深色羽毛，身体上部呈灰褐色，下体较浅，臀部带有黄色。不同个体的羽色细节可能存在差异。",
  habit:
    "白头鹎常在树冠、灌木和城市绿化带中活动，有时成对或小群出现。它们比较活跃，常在枝叶间跳跃，也会发出连续的鸣叫。",
  food:
    "食物种类较为丰富，包括果实、种子和昆虫等。不同季节会根据食物资源变化调整取食内容。",
  distribution:
    "白头鹎主要分布于我国东部和南部等地区，常见于城市公园、庭院、林缘和居民区绿化带。",
  observation:
    "可以在公园树冠和灌木丛中寻找。观察时留意它头部的白色区域、臀部颜色，以及在枝叶间跳跃和鸣叫的行为。"
},

"magpie": {
  name: "喜鹊",
  english: "Eurasian Magpie",
  scientific: "Pica pica",
  family: "鸦科",
  habitat: "城市、林地",
  activity: "日间活动",
  image: "img/喜鹊.jpg",
  intro:
    "喜鹊是一种辨识度较高的鸦科鸟类，黑白相间的羽色和较长的尾巴十分醒目，常出现在城市公园、农田和居民区附近。",
  tags: ["体型较大", "长尾", "留鸟"],
  appearance:
    "喜鹊头部、胸部和背部主要呈黑色，腹部为白色。翅膀和尾部在光线下可能呈现蓝绿色金属光泽，尾巴较长，整体轮廓十分鲜明。",
  habit:
    "喜鹊通常单独、成对或小群活动，常在地面行走和跳跃，也会停留在树木和建筑物上。它们适应能力较强，能够利用多种不同的生活环境。",
  food:
    "属于杂食性鸟类，食物包括昆虫、小型动物、植物种子、果实以及其他可利用的食物资源。",
  distribution:
    "喜鹊分布范围较广，在我国许多地区都能见到。常活动于城市绿地、农田、村落、林缘和开阔地带。",
  observation:
    "可以从较长的尾巴、黑白相间的羽色和飞行姿态入手辨认。观察时也可以留意它们之间的叫声和群体活动。"
},

"red-flanked-bluetail": {
  name: "红胁蓝尾鸲",
  english: "Red-flanked Bluetail",
  scientific: "Tarsiger cyanurus",
  family: "鹟科",
  habitat: "林地、灌丛",
  activity: "日间活动",
  image: "img/红胁蓝尾鸲.jpg",
  intro:
    "红胁蓝尾鸲是一种体型较小的鸟类，具有醒目的蓝色尾部和红褐色胁部，常在林下灌丛和植被较丰富的环境中活动。",
  tags: ["小型鸟类", "蓝色尾部", "季节性出现"],
  appearance:
    "雄鸟通常具有较明显的蓝色上体和蓝色尾部，胁部呈红褐色；雌鸟整体颜色偏褐，尾部也可见蓝色。不同性别和年龄阶段的羽色有所不同。",
  habit:
    "常在林下、灌木丛和植被较密集的区域活动，喜欢在枝条间跳跃，也会停在较低的树枝上观察周围环境。",
  food:
    "主要取食昆虫及其他小型无脊椎动物，常在地面和灌木附近寻找食物。",
  distribution:
    "红胁蓝尾鸲分布于欧亚大陆北部及部分亚洲地区，具有迁徙习性。在我国部分地区可作为迁徙季节或越冬期间的观察对象。",
  observation:
    "可以重点留意林下灌丛和树木较密集的区域。观察时注意不要追逐或驱赶它，尽量保持距离，等待它自然出现。"
},

"barn-swallow": {
  name: "家燕",
  english: "Barn Swallow",
  scientific: "Hirundo rustica",
  family: "燕科",
  habitat: "开阔地、村落",
  activity: "日间活动",
  image: "img/家燕.jpg",
  intro:
    "家燕是一种善于飞行的鸟类，常在开阔区域上空捕食飞虫。它们的飞行速度快、转向灵活，是春夏季节常见的空中身影。",
  tags: ["迁徙鸟类", "飞行灵活", "食虫"],
  appearance:
    "家燕身体较为修长，背部呈蓝黑色，额部和喉部带有红褐色，腹部颜色较浅。尾部具有明显的分叉，飞行时轮廓十分容易辨认。",
  habit:
    "家燕善于在空中飞行捕食，常在草地、水面和开阔区域上方活动。繁殖期间会利用建筑物、屋檐等位置筑巢。",
  food:
    "主要以飞行中的昆虫为食，例如蚊、蝇等小型飞虫。它们通常在空中追捕猎物，很少像许多地面鸟类那样停留觅食。",
  distribution:
    "家燕分布范围广泛，具有明显的季节性迁徙行为。我国许多地区在春夏季节可以观察到它们，部分地区也是常见的繁殖鸟类。",
  observation:
    "可以在水域、草地和建筑物附近观察其飞行路线。观察时留意分叉尾部和空中捕食行为，不要接近巢穴或干扰繁殖活动。"
},

"black-headed-gull": {
  name: "红嘴鸥",
  english: "Black-headed Gull",
  scientific: "Chroicocephalus ridibundus",
  family: "鸥科",
  habitat: "海岸、湖泊",
  activity: "日间活动",
  image: "img/红嘴鸥.jpg",
  intro:
    "红嘴鸥常出现在海岸、湖泊和城市水域附近，飞行能力强，喜欢在水面和岸边活动，是许多城市水域中具有代表性的鸟类。",
  tags: ["水域鸟类", "冬候鸟", "群体活动"],
  appearance:
    "红嘴鸥体型中等，嘴和脚通常呈红色，身体大部分羽毛为白色和灰色。繁殖期头部会呈现深褐色，非繁殖期头部颜色变浅，眼后可见深色斑块。",
  habit:
    "红嘴鸥常在湖面、河口和海岸附近活动，有时成群飞行或停留在水面。它们也会在岸边寻找食物，并利用水域和周围开阔空间活动。",
  food:
    "食物种类较为丰富，包括小鱼、昆虫、水生无脊椎动物以及其他可获得的食物。",
  distribution:
    "红嘴鸥分布于欧亚大陆等地区，具有迁徙习性。在我国部分地区，尤其是北方城市的水域环境中，可以在迁徙季节和冬季观察到它们。",
  observation:
    "可以在海岸、河口、湖泊和城市水域附近寻找。观察时注意头部羽色、红色嘴脚和群体飞行姿态，不要投喂不适宜的食物。"
}
      };

      // 获取当前网址中的鸟类编号
      const params = new URLSearchParams(window.location.search);
      const birdId = params.get("bird");

      // 首页和图鉴页的链接用的是拼音编号，这里对应到资料里的英文编号
      const birdAlias = {
shumaque: "tree-sparrow",
wudong: "blackbird",
zhujingbanjiu: "spotted-dove",
bailu: "little-egret",
baitoubei: "light-vented-bulbul",
xique: "magpie",
hongxielanwei: "red-flanked-bluetail",
jiayan: "barn-swallow",
hongzuikou: "black-headed-gull"
      };

      // 找到对应鸟类资料
      const realId = birdAlias[birdId] || birdId;
      const bird = birdData[realId];

      // 显示鸟类资料
      if (bird) {
document.title = bird.name + " - BIRDING";

document.getElementById("breadcrumb-name").textContent = bird.name;
document.getElementById("bird-image").src = bird.image;
document.getElementById("bird-image").alt = bird.name;
document.getElementById("bird-name").textContent = bird.name;
document.getElementById("bird-english").textContent = bird.english;
document.getElementById("bird-intro").textContent = bird.intro;

document.getElementById("bird-scientific").textContent =
  bird.scientific;
document.getElementById("bird-family").textContent = bird.family;
document.getElementById("bird-habitat").textContent = bird.habitat;
document.getElementById("bird-activity").textContent = bird.activity;

document.getElementById("bird-appearance").textContent =
  bird.appearance;
document.getElementById("bird-habit").textContent = bird.habit;
document.getElementById("bird-food").textContent = bird.food;
document.getElementById("bird-distribution").textContent =
  bird.distribution;
document.getElementById("bird-observation").textContent =
  bird.observation;

// 显示鸟类标签
const tagBox = document.getElementById("bird-tags");

bird.tags.forEach(function (tag) {
  const span = document.createElement("span");
  span.textContent = tag;
  tagBox.appendChild(span);
});

// 显示其他鸟类
const relatedList = document.getElementById("related-list");

Object.keys(birdData)
  .filter(function (id) {
    return id !== realId;
  })
  .slice(0, 3)
  .forEach(function (id) {
    const item = birdData[id];

    const card = document.createElement("a");
    card.className = "related-card";
    card.href = "bird-detail.html?bird=" + id;

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="related-info">
        <h3>${item.name}</h3>
        <p>${item.english}</p>
      </div>
    `;

    relatedList.appendChild(card);
  });
      } else {
// 如果没有找到对应鸟类
document.querySelector("main").innerHTML = `
  <div style="text-align:center; padding:120px 0;">
    <h2>暂未找到该鸟类档案</h2>
    <p style="margin:20px 0; color:#858c7c;">
      请返回鸟类图鉴，重新选择鸟类。
    </p>
    <a href="birds.html" class="back-button">返回鸟类图鉴</a>
  </div>
`;
      }

      const topButton = document.getElementById("top-button");

      window.addEventListener("scroll", function () {
if (window.scrollY > 300) {
  topButton.classList.add("show");
} else {
  topButton.classList.remove("show");
}
      });

      topButton.addEventListener("click", function () {
window.scrollTo({
  top: 0,
  behavior: "smooth"
});
      });
    
