/* ==========================================================
   城市鸟类观测记录网 —— 公共交互脚本 js/main.js
   所有页面都引入这一个文件，所以：
   1. 每段代码前面先判断元素是否存在，只属于首页的部分在别的页面自动跳过；
   2. 整个文件包在一个匿名函数里，里面的变量只在本文件有效，
      以后再加 birds.js、records.js 时不会出现变量重名报错。
   ========================================================== */

(function () {
  /* ---------- 1. 首页开屏：小鸟飞进 Logo ---------- */
  const btn = document.getElementById("startBtn");
  const hero = document.getElementById("hero");
  const bird = document.getElementById("bird");
  const logoSlot = document.querySelector(".logo-slot");

  /* 四个元素都存在才执行，别的页面没有开屏，这里直接跳过 */
  if (btn && hero && bird && logoSlot) {
    btn.onclick = function () {
      // 获取 Logo 位置：此时 Logo 里还放着静态小鸟图
      const position = logoSlot.getBoundingClientRect();

      // 隐藏开场页面
      hero.style.display = "none";

      // 让小鸟移动到 Logo 的位置
      bird.style.left = position.left + "px";
      bird.style.top = position.top + "px";

      // 缩小小鸟
      bird.style.width = "45px";

      // 取消原来的水平居中
      bird.style.transform = "none";

      // 等小鸟飞行结束后，把它放进 Logo
      setTimeout(function () {
        logoSlot.innerHTML = ""; // 先清掉 Logo 里的静态小鸟，避免出现两只
        logoSlot.appendChild(bird);

        // 取消固定定位
        bird.style.position = "static";

        // 清除原来的定位属性
        bird.style.left = "auto";
        bird.style.top = "auto";
      }, 1500);
    };
  }

  /* ---------- 2. 每日推荐轮播（自己写的，不依赖插件） ---------- */
  const slides = document.querySelectorAll(".recommend-slide");
  const dots = document.querySelectorAll(".carousel-dots .dot");
  const prevBtn = document.querySelector(".carousel-btn.prev");
  const nextBtn = document.querySelector(".carousel-btn.next");

  let current = 0;

  if (slides.length > 0 && prevBtn && nextBtn) {
    const showSlide = function (index) {
      // 取余运算：超过最后一张回到第一张，小于第一张回到最后一张
      current = (index + slides.length) % slides.length;

      // 所有图片先隐藏，只让当前这张显示
      slides.forEach(function (slide, i) {
        if (i === current) {
          slide.classList.add("active");
        } else {
          slide.classList.remove("active");
        }
      });

      // 圆点跟着一起切换
      dots.forEach(function (dot, i) {
        if (i === current) {
          dot.classList.add("active");
        } else {
          dot.classList.remove("active");
        }
      });
    };

    prevBtn.onclick = function () {
      showSlide(current - 1);
    };

    nextBtn.onclick = function () {
      showSlide(current + 1);
    };

    dots.forEach(function (dot, i) {
      dot.onclick = function () {
        showSlide(i);
      };
    });

    showSlide(0);
  }

  /* ---------- 3. 返回顶部：向下滚动超过 400px 时出现 ---------- */
  const backTop = document.getElementById("backTop");

  if (backTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        backTop.classList.add("show");
      } else {
        backTop.classList.remove("show");
      }
    });

    backTop.onclick = function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }
})();
