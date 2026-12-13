
// 获取所有知识卡片的展开按钮
const detailButtons = document.querySelectorAll(".detail-btn");

// 给每个按钮绑定点击事件
detailButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const card = button.closest(".knowledge-card");
    const isExpanded = card.classList.toggle("expanded");

    if (isExpanded) {
      button.innerHTML = '收起内容 <span>－</span>';
    } else {
      button.innerHTML = '了解更多 <span>＋</span>';
    }
  });
});