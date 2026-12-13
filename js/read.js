/* ==========================================================
   城市鸟类观测记录网 —— 全站语音朗读 js/read.js
   用浏览器原生 Web Speech API 朗读页面正文，不依赖任何第三方库
   使用：页面引入 css/read.css 与本文件，左下角出现“朗读本页”按钮
   功能：朗读正文、暂停/继续、停止、调节语速、当前段落高亮
   ========================================================== */
(function () {
  var synth = window.speechSynthesis;
  var Utterance = window.SpeechSynthesisUtterance;

  /* 浏览器不支持语音合成时，页面上不出现任何按钮 */
  if (!synth || !Utterance) return;

  /* 参与朗读的内容：标题、正文、列表、表格文字、表单标签 */
  var BLOCK_SELECTOR =
    "h1,h2,h3,h4,h5,h6,p,li,dt,dd,blockquote,figcaption,td,th,label";
  var RATE_KEY = "birdingReadRate";

  var state = {
    chunks: [], // 待朗读的段落：{ el: 元素, text: 文字 }
    index: -1, // 当前读到第几段
    rate: 1, // 语速
    current: null, // 正在高亮的元素
    token: 0, // 每次重新开始会自增，用来丢弃上一轮的回调
    failures: 0, // 连续失败的段数，用来判断浏览器是否没有中文语音
    notice: "" // 需要显示在面板上的提示
  };

  var phase = "idle"; // idle 未开始 / speaking 朗读中 / paused 暂停 / done 已结束

  /* ---------------- 一、创建按钮和面板 ---------------- */
  var launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "reader-launcher";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "readerPanel");
  launcher.innerHTML =
    '<span class="iconfont icon-laba" aria-hidden="true"></span>' +
    "<span>朗读本页</span>";

  var panel = document.createElement("section");
  panel.className = "reader-panel";
  panel.id = "readerPanel";
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", "网页语音朗读");
  panel.innerHTML =
    '<div class="reader-head">' +
    '<strong class="reader-title">语音朗读</strong>' +
    '<button type="button" class="reader-close" aria-label="关闭并停止朗读">✕</button>' +
    "</div>" +
    '<div class="reader-controls">' +
    '<button type="button" class="reader-btn" id="readerMain">开始朗读</button>' +
    '<button type="button" class="reader-btn ghost" id="readerStop">停止</button>' +
    "</div>" +
    '<div class="reader-rate">' +
    "<span>语速</span>" +
    '<div class="reader-rate-btns">' +
    '<button type="button" class="reader-rate-btn" data-rate="0.8">0.8×</button>' +
    '<button type="button" class="reader-rate-btn active" data-rate="1">1.0×</button>' +
    '<button type="button" class="reader-rate-btn" data-rate="1.2">1.2×</button>' +
    "</div>" +
    "</div>" +
    '<div class="reader-progress"><span id="readerBar"></span></div>' +
    '<p class="reader-status" id="readerStatus">点“开始朗读”，从本页第一段开始读。</p>';

  document.body.appendChild(launcher);
  document.body.appendChild(panel);

  var mainBtn = panel.querySelector("#readerMain");
  var stopBtn = panel.querySelector("#readerStop");
  var closeBtn = panel.querySelector(".reader-close");
  var rateBtns = panel.querySelectorAll(".reader-rate-btn");
  var bar = panel.querySelector("#readerBar");
  var statusText = panel.querySelector("#readerStatus");

  /* ---------------- 二、提取要朗读的文字 ---------------- */
  /* 去掉图标字体、图片等读不出声音的内容，并把多余空格压成一个 */
  function cleanText(el) {
    var clone = el.cloneNode(true);
    var noise = clone.querySelectorAll(
      ".iconfont, img, svg, script, style, video, audio"
    );
    for (var i = 0; i < noise.length; i++) noise[i].remove();

    return (clone.textContent || "")
      .replace(/\s+/g, " ")
      .replace(/^\s*\*+\s*/, "")
      .replace(/\s*\*+\s*$/, "")
      .trim();
  }

  function isVisible(el) {
    var style = window.getComputedStyle(el);
    return style.display !== "none" && style.visibility !== "hidden";
  }

  function buildChunks() {
    var root = document.querySelector("main") || document.body;
    var nodes = Array.prototype.slice.call(root.querySelectorAll(BLOCK_SELECTOR));
    var items = [];
    var seen = {};

    nodes.forEach(function (el) {
      /* 只保留最外层块：父级已经是朗读块时，跳过它，避免同一段读两遍 */
      if (el.parentElement && el.parentElement.closest(BLOCK_SELECTOR)) return;
      if (el.getAttribute("aria-hidden") === "true") return;
      if (!isVisible(el)) return;

      var text = cleanText(el);
      if (text.length < 2) return;
      if (!/[\u4e00-\u9fa5A-Za-z0-9]/.test(text)) return;

      var key = text.slice(0, 30);
      if (seen[key]) return;
      seen[key] = true;

      items.push({ el: el, text: text });
    });

    /* 长段落按句号等标点切成 80 字左右的小段，朗读更自然，也能边读边高亮 */
    var chunks = [];
    items.forEach(function (item) {
      var sentences = item.text.split(/(?<=[。！？；!?;])/);
      var buffer = "";

      sentences.forEach(function (sentence) {
        if (!sentence) return;
        if (buffer && (buffer + sentence).length > 80) {
          chunks.push({ el: item.el, text: buffer });
          buffer = "";
        }
        buffer += sentence;
      });

      if (buffer) chunks.push({ el: item.el, text: buffer });
    });

    return chunks;
  }

  /* ---------------- 三、朗读控制 ---------------- */
  function pickChineseVoice(utterance) {
    var voices = synth.getVoices() || [];
    for (var i = 0; i < voices.length; i++) {
      var voice = voices[i];
      if (/^zh/i.test(voice.lang) || /中文|普通话|Chinese/i.test(voice.name)) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
        return;
      }
    }
    utterance.lang = "zh-CN";
  }

  function speakAt(index, myToken) {
    if (myToken !== state.token) return;

    if (index >= state.chunks.length) {
      phase = "done";
      clearHighlight();
      updateUI();
      return;
    }

    var chunk = state.chunks[index];
    state.index = index;
    updateUI();

    var utterance = new Utterance(chunk.text);
    utterance.lang = "zh-CN";
    utterance.rate = state.rate;
    utterance.pitch = 1;
    pickChineseVoice(utterance);

    utterance.onstart = function () {
      if (myToken !== state.token) return;
      phase = "speaking";
      state.failures = 0;
      highlight(chunk.el);
      updateUI();
    };

    utterance.onend = function () {
      if (myToken !== state.token) return;
      /* 用定时器接下一段，长页面连读时不会一层层加深调用栈 */
      window.setTimeout(function () {
        speakAt(index + 1, myToken);
      }, 30);
    };

    /* 某段读失败（比如系统没有中文语音包）时先跳过，连续失败就停下来给提示 */
    utterance.onerror = function () {
      if (myToken !== state.token) return;
      state.failures++;

      if (state.failures >= 3) {
        phase = "idle";
        state.notice = "当前浏览器没有可用的中文语音，请改用 Edge 或 Chrome 再试。";
        synth.cancel();
        clearHighlight();
        updateUI();
        return;
      }

      window.setTimeout(function () {
        speakAt(index + 1, myToken);
      }, 30);
    };

    synth.speak(utterance);
  }

  function start() {
    state.token++;
    synth.cancel();
    clearHighlight();
    state.failures = 0;
    state.notice = "";

    var chunks = buildChunks();
    if (!chunks.length) {
      phase = "idle";
      state.notice = "本页没有找到可以朗读的文字。";
      updateUI();
      return;
    }

    var pageTitle = (document.title || "本页").split(/[|｜\-–—]/)[0].trim();
    state.chunks = [{ el: null, text: "开始朗读：" + pageTitle }].concat(chunks);
    state.index = 0;
    state.token++;
    phase = "speaking";
    updateUI();
    speakAt(0, state.token);
  }

  function stopReading() {
    state.token++;
    synth.cancel();
    clearHighlight();
    state.index = -1;
    state.notice = "已停止朗读。";
    phase = "idle";
    updateUI();
  }

  function togglePlay() {
    if (phase === "speaking") {
      synth.pause();
      phase = "paused";
      updateUI();
      return;
    }
    if (phase === "paused") {
      synth.resume();
      phase = "speaking";
      updateUI();
      return;
    }
    start();
  }

  function changeRate(value, button) {
    state.rate = value;
    try {
      localStorage.setItem(RATE_KEY, String(value));
    } catch (error) {
      /* 隐私模式下无法写入本地存储，忽略即可 */
    }

    rateBtns.forEach(function (item) {
      item.classList.toggle("active", item === button);
    });

    /* 正在朗读时改语速：从当前这段重新读，避免新旧语速混在一起 */
    if (phase === "speaking" || phase === "paused") {
      var currentIndex = Math.max(state.index, 0);
      state.token++;
      synth.cancel();
      state.index = currentIndex;
      phase = "speaking";
      speakAt(currentIndex, state.token);
    }
  }

  /* ---------------- 四、高亮与界面状态 ---------------- */
  function highlight(el) {
    if (state.current === el) return;
    clearHighlight();
    if (!el) return;

    state.current = el;
    el.classList.add("reader-reading");

    var rect = el.getBoundingClientRect();
    if (rect.top < 90 || rect.bottom > window.innerHeight - 90) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function clearHighlight() {
    if (state.current) {
      state.current.classList.remove("reader-reading");
      state.current = null;
    }
  }

  function updateUI() {
    var total = state.chunks.length;

    if (phase === "speaking") {
      mainBtn.textContent = "暂停";
      statusText.textContent =
        "正在朗读第 " + (state.index + 1) + " / " + total + " 段";
    } else if (phase === "paused") {
      mainBtn.textContent = "继续";
      statusText.textContent =
        "已暂停，停在第 " + (state.index + 1) + " / " + total + " 段。";
    } else if (phase === "done") {
      mainBtn.textContent = "重新朗读";
      statusText.textContent = "本页朗读结束。";
    } else {
      mainBtn.textContent = "开始朗读";
      statusText.textContent =
        state.notice || "点“开始朗读”，从本页第一段开始读。";
    }

    var percent = 0;
    if (total && state.index >= 0) {
      percent = Math.min(100, Math.round(((state.index + 1) / total) * 100));
    }
    bar.style.width = percent + "%";
  }

  /* ---------------- 五、面板开关 ---------------- */
  function openPanel() {
    panel.classList.add("open");
    launcher.setAttribute("aria-expanded", "true");
    mainBtn.focus();
  }

  function closePanel() {
    panel.classList.remove("open");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  /* ---------------- 六、事件绑定 ---------------- */
  launcher.addEventListener("click", function () {
    if (panel.classList.contains("open")) {
      stopReading();
      closePanel();
    } else {
      openPanel();
    }
  });

  mainBtn.addEventListener("click", togglePlay);

  stopBtn.addEventListener("click", function () {
    stopReading();
  });

  closeBtn.addEventListener("click", function () {
    stopReading();
    closePanel();
  });

  rateBtns.forEach(function (button) {
    button.addEventListener("click", function () {
      changeRate(Number(button.dataset.rate), button);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && panel.classList.contains("open")) {
      stopReading();
      closePanel();
    }
  });

  window.addEventListener("beforeunload", function () {
    synth.cancel();
  });

  /* ---------------- 七、记住上次选择的语速 ---------------- */
  try {
    var savedRate = Number(localStorage.getItem(RATE_KEY));
    if (savedRate === 0.8 || savedRate === 1 || savedRate === 1.2) {
      state.rate = savedRate;
      rateBtns.forEach(function (button) {
        button.classList.toggle(
          "active",
          Number(button.dataset.rate) === savedRate
        );
      });
    }
  } catch (error) {
    /* 无法读取时使用默认语速 1.0 */
  }

  updateUI();
})();