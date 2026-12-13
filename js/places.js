// =========================
// 观鸟地点：分类筛选 + 分页 + 展开收起
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");
const locationCards = Array.from(document.querySelectorAll(".location-card"));
const locationCount = document.getElementById("location-count");
const emptyMessage = document.getElementById("empty-message");
const pagination = document.getElementById("pagination");


// 每页显示 3 个地点（5 个地点刚好分成 2 页）
const pageSize = 3;

let currentPage = 1;        // 当前页码
let currentCategory = "all"; // 当前分类


// 取出当前分类下符合条件的地点
function getFilteredCards() {

    return locationCards.filter(card =>
        currentCategory === "all" || card.dataset.category === currentCategory
    );

}


// 渲染当前页：先全部隐藏，再显示这一页的几个
function renderPlaces() {

    const filtered = getFilteredCards();

    // 总页数：向上取整，没有结果时至少算 1 页
    const totalPages = Math.ceil(filtered.length / pageSize);

    // 页码越界时修正（比如筛选后只剩 1 页）
    if (currentPage > totalPages) {
        currentPage = totalPages || 1;
    }

    const start = (currentPage - 1) * pageSize;

    const currentCards = filtered.slice(start, start + pageSize);

    // 清空显示状态，再由当前页的卡片恢复
    locationCards.forEach(card => {
        card.style.display = "none";
    });

    currentCards.forEach(card => {
        card.style.display = "";
    });

    // 更新地点数量
    locationCount.textContent = filtered.length;

    // 没有符合条件的地点时显示提示
    emptyMessage.style.display = filtered.length === 0 ? "block" : "none";

    // 更新分页按钮
    renderPagination(totalPages);

}


// 创建一个分页按钮
function createPageButton(label, targetPage, disabled, active) {

    const button = document.createElement("button");

    button.className = "page-btn" + (active ? " active" : "");

    button.textContent = label;

    if (disabled) {
        button.disabled = true;
    }

    button.addEventListener("click", function () {

        currentPage = targetPage;

        renderPlaces();

    });

    return button;

}


// 创建分页按钮：首页 ‹ 1 2 › 末页
function renderPagination(totalPages) {

    pagination.innerHTML = "";

    // 只有一页时不显示分页
    if (totalPages <= 1) {
        return;
    }

    // 首页
    pagination.appendChild(createPageButton("首页", 1, currentPage === 1, false));

    // 上一页
    pagination.appendChild(createPageButton("‹", currentPage - 1, currentPage === 1, false));

    // 页码
    for (let i = 1; i <= totalPages; i++) {
        pagination.appendChild(createPageButton(i, i, false, i === currentPage));
    }

    // 下一页
    pagination.appendChild(createPageButton("›", currentPage + 1, currentPage === totalPages, false));

    // 末页
    pagination.appendChild(createPageButton("末页", totalPages, currentPage === totalPages, false));

}


// 分类筛选：切换分类后回到第一页
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // 切换按钮状态
        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        // 更新分类并重置页码
        currentCategory = this.dataset.category;

        currentPage = 1;

        renderPlaces();

    });

});


// 展开和收起观测提示
const detailButtons = document.querySelectorAll(".detail-btn");

detailButtons.forEach(button => {

    button.addEventListener("click", function () {

        const extra = this.nextElementSibling;

        this.classList.toggle("open");

        if (extra.style.maxHeight) {
            extra.style.maxHeight = null;
        } else {
            extra.style.maxHeight = extra.scrollHeight + "px";
        }

    });

});


// 初始显示
renderPlaces();