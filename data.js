const QUOTES = [
  {
    id: 1,
    text: "生活就是你所处理的一切，而不是你所期望的一切。",
    author: "史蒂夫·乔布斯",
    source: "斯坦福大学毕业典礼演讲",
    category: "人生"
  },
  {
    id: 2,
    text: "你的时间有限，不要为别人而活。不要被教条束缚，那是别人思考的结果。",
    author: "史蒂夫·乔布斯",
    source: "斯坦福大学毕业典礼演讲",
    category: "人生"
  },
  {
    id: 3,
    text: "我们必须接受有限的失望，但千万不能失去无限的希望。",
    author: "马丁·路德·金",
    source: "《我有一个梦想》",
    category: "希望"
  },
  {
    id: 4,
    text: "想象力比知识更重要。知识是有限的，而想象力是无限的。",
    author: "阿尔伯特·爱因斯坦",
    source: "《论科学》",
    category: "智慧"
  },
  {
    id: 5,
    text: "成功不是终点，失败也不是终结，唯有继续前行的勇气才是真正重要的。",
    author: "温斯顿·丘吉尔",
    source: "二战演讲",
    category: "勇气"
  },
  {
    id: 6,
    text: "在黑暗中，光芒更加耀眼；在沉默中，言语更加有力。",
    author: "弗兰克林·罗斯福",
    source: "总统就职演讲",
    category: "希望"
  },
  {
    id: 7,
    text: "知己知彼，百战不殆。",
    author: "孙武",
    source: "《孙子兵法》",
    category: "智慧"
  },
  {
    id: 8,
    text: "不积跬步，无以至千里；不积小流，无以成江海。",
    author: "荀子",
    source: "《劝学》",
    category: "坚持"
  },
  {
    id: 9,
    text: "路漫漫其修远兮，吾将上下而求索。",
    author: "屈原",
    source: "《离骚》",
    category: "追求"
  },
  {
    id: 10,
    text: "天行健，君子以自强不息。",
    author: "《周易》",
    source: "乾卦",
    category: "自强"
  },
  {
    id: 11,
    text: "己所不欲，勿施于人。",
    author: "孔子",
    source: "《论语》",
    category: "仁义"
  },
  {
    id: 12,
    text: "生命中最重要的不是所处的位置，而是所朝的方向。",
    author: "奥利弗·温德尔·霍姆斯",
    source: "随笔集",
    category: "人生"
  },
  {
    id: 13,
    text: "幸福不是拥有你想要的一切，而是欣赏你已拥有的一切。",
    author: "弗里德里希·尼采",
    source: "《查拉图斯特拉如是说》",
    category: "幸福"
  },
  {
    id: 14,
    text: "每一个你所遇见的人，都在经历你所不知道的战役。请善待他们。",
    author: "伊恩·麦克拉伦",
    source: "布道词",
    category: "善意"
  },
  {
    id: 15,
    text: "做你自己，因为其他的角色已经有人在演了。",
    author: "奥斯卡·王尔德",
    source: "格言集",
    category: "自我"
  },
  {
    id: 16,
    text: "读书破万卷，下笔如有神。",
    author: "杜甫",
    source: "《奉赠韦左丞丈二十二韵》",
    category: "学习"
  },
  {
    id: 17,
    text: "人生自古谁无死，留取丹心照汗青。",
    author: "文天祥",
    source: "《过零丁洋》",
    category: "气节"
  },
  {
    id: 18,
    text: "如果你告诉自己做不到，那你就真的做不到。但如果你相信自己能做到，你已经成功了一半。",
    author: "西奥多·罗斯福",
    source: "演讲集",
    category: "信念"
  },
  {
    id: 19,
    text: "真正的发现之旅不在于寻找新大陆，而在于以全新的眼光看世界。",
    author: "马塞尔·普鲁斯特",
    source: "《追忆似水年华》",
    category: "智慧"
  },
  {
    id: 20,
    text: "生活不是等待风暴过去，而是学会在雨中起舞。",
    author: "维维安·格林",
    source: "格言集",
    category: "人生"
  },
  {
    id: 21,
    text: "只有当你停止呼吸的那一刻，学习才会停止。",
    author: "本杰明·富兰克林",
    source: "自传",
    category: "学习"
  },
  {
    id: 22,
    text: "先相信自己，然后别人才会相信你。",
    author: "屠格涅夫",
    source: "《父与子》",
    category: "信念"
  },
  {
    id: 23,
    text: "世上只有一种英雄主义，那就是认清生活的真相之后，依然热爱生活。",
    author: "罗曼·罗兰",
    source: "《米开朗琪罗传》",
    category: "人生"
  },
  {
    id: 24,
    text: "人的一生中有两个重要日子：出生的那天，和明白自己为何而生的那天。",
    author: "马克·吐温",
    source: "格言集",
    category: "人生"
  },
  {
    id: 25,
    text: "水善利万物而不争，处众人之所恶，故几于道。",
    author: "老子",
    source: "《道德经》",
    category: "智慧"
  },
  {
    id: 26,
    text: "仰不愧于天，俯不怍于人。",
    author: "孟子",
    source: "《孟子》",
    category: "品格"
  },
  {
    id: 27,
    text: "宝剑锋从磨砺出，梅花香自苦寒来。",
    author: "古语",
    source: "传统格言",
    category: "坚持"
  },
  {
    id: 28,
    text: "把每一天都当作生命的最后一天来活，总有一天你会是对的。",
    author: "史蒂夫·乔布斯",
    source: "斯坦福大学毕业典礼演讲",
    category: "人生"
  },
  {
    id: 29,
    text: "一个人的品格，是由他处理小事的方式体现出来的。",
    author: "林肯",
    source: "演讲集",
    category: "品格"
  },
  {
    id: 30,
    text: "不要等待机会，而要创造机会。",
    author: "乔治·萧伯纳",
    source: "格言集",
    category: "行动"
  }
];

function getDailyQuote() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  return QUOTES[dayOfYear % QUOTES.length];
}

function getFavorites() {
  return JSON.parse(localStorage.getItem('quote_favorites') || '[]');
}

function toggleFavorite(id) {
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx === -1) {
    favs.push(id);
  } else {
    favs.splice(idx, 1);
  }
  localStorage.setItem('quote_favorites', JSON.stringify(favs));
  return idx === -1;
}

function isFavorite(id) {
  return getFavorites().includes(id);
}
