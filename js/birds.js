/* ==========================================================
   鸟类图鉴页脚本（birds.html）：搜索、栖息环境筛选、分页
   ========================================================== */

    // 获取页面元素
    const birdList = document.getElementById("birdList");

    const birdRecords = Array.from(
document.querySelectorAll(".bird-record")
    );

    const searchInput = document.getElementById("searchInput");

    const filterButtons = document.querySelectorAll(".filter-btn");

    const resultCount = document.getElementById("resultCount");

    const emptyMessage = document.getElementById("emptyMessage");

    const pagination = document.getElementById("pagination");


    // 当前筛选条件
    let currentCategory = "all";

    // 当前页码
    let currentPage = 1;

    // 每页显示5条档案
    const pageSize = 5;


    // 获取符合条件的鸟类
    function getFilteredRecords() {

const keyword = searchInput.value.trim().toLowerCase();

return birdRecords.filter(record => {

  const category = record.dataset.category;

  const searchText = record.dataset.search.toLowerCase();

  const matchesCategory =
    currentCategory === "all" ||
    category === currentCategory;

  const matchesSearch =
    searchText.includes(keyword);

  return matchesCategory && matchesSearch;

});

    }


    // 显示鸟类档案
    function renderRecords() {

const filteredRecords = getFilteredRecords();

const totalPages = Math.ceil(
  filteredRecords.length / pageSize
);

// 更新数量
resultCount.textContent = filteredRecords.length;

// 清空列表
birdList.innerHTML = "";

// 没有符合条件的鸟类
if (filteredRecords.length === 0) {

  emptyMessage.style.display = "block";

  pagination.innerHTML = "";

  return;

}

emptyMessage.style.display = "none";

// 防止页码超出范围
if (currentPage > totalPages) {
  currentPage = totalPages;
}

// 计算当前页显示范围
const start = (currentPage - 1) * pageSize;

const end = start + pageSize;

const currentRecords = filteredRecords.slice(start, end);

// 添加当前页档案
currentRecords.forEach(record => {
  birdList.appendChild(record);
});

// 更新分页
renderPagination(totalPages);

    }


    // 创建分页按钮
    function renderPagination(totalPages) {

pagination.innerHTML = "";

if (totalPages <= 1) {
  return;
}

// 首页
const firstButton = document.createElement("button");

firstButton.className = "page-btn";

firstButton.textContent = "首页";

firstButton.disabled = currentPage === 1;

firstButton.addEventListener("click", () => {

  currentPage = 1;

  renderRecords();

});

pagination.appendChild(firstButton);


// 上一页
const prevButton = document.createElement("button");

prevButton.className = "page-btn";

prevButton.textContent = "‹";

prevButton.disabled = currentPage === 1;

prevButton.addEventListener("click", () => {

  if (currentPage > 1) {

    currentPage--;

    renderRecords();

  }

});

pagination.appendChild(prevButton);


// 页码
for (let i = 1; i <= totalPages; i++) {

  const button = document.createElement("button");

  button.className =
    "page-btn" + (i === currentPage ? " active" : "");

  button.textContent = i;

  button.addEventListener("click", () => {

    currentPage = i;

    renderRecords();

  });

  pagination.appendChild(button);

}


// 下一页
const nextButton = document.createElement("button");

nextButton.className = "page-btn";

nextButton.textContent = "›";

nextButton.disabled = currentPage === totalPages;

nextButton.addEventListener("click", () => {

  if (currentPage < totalPages) {

    currentPage++;

    renderRecords();

  }

});

pagination.appendChild(nextButton);


// 末页
const lastButton = document.createElement("button");

lastButton.className = "page-btn";

lastButton.textContent = "末页";

lastButton.disabled = currentPage === totalPages;

lastButton.addEventListener("click", () => {

  currentPage = totalPages;

  renderRecords();

});

pagination.appendChild(lastButton);

    }


    // 分类筛选
    filterButtons.forEach(button => {

button.addEventListener("click", () => {

  // 更新按钮状态
  filterButtons.forEach(item => {
    item.classList.remove("active");
  });

  button.classList.add("active");

  // 更新分类
  currentCategory = button.dataset.category;

  currentPage = 1;

  renderRecords();

});

    });


    // 搜索功能
    searchInput.addEventListener("input", () => {

currentPage = 1;

renderRecords();

    });


    // 初始显示
    renderRecords();

  
