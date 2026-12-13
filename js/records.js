
// =========================
// 观测日志：本地数据存储
// =========================

const recordForm = document.getElementById("record-form");
const recordList = document.getElementById("record-list");
const recordFilter = document.getElementById("record-filter");

const totalRecords = document.getElementById("total-records");
const totalBirds = document.getElementById("total-birds");
const totalPlaces = document.getElementById("total-places");


// 从浏览器读取已有记录
let records = JSON.parse(
    localStorage.getItem("birdingRecords") || "[]"
);


// 保存记录
function saveRecords() {
    localStorage.setItem(
        "birdingRecords",
        JSON.stringify(records)
    );
}


// 防止用户输入内容被当作 HTML 执行
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}


// 更新统计数据
function updateSummary() {

    totalRecords.textContent = records.length;

    const birdCount = records.reduce((sum, record) => {
        return sum + Number(record.count);
    }, 0);

    totalBirds.textContent = birdCount;

    const places = new Set(
        records.map(record => record.place)
    );

    totalPlaces.textContent = places.size;
}


// 显示记录
function renderRecords() {

    const sortType = recordFilter.value;

    let displayRecords = [...records];

    displayRecords.sort((a, b) => {

        if (sortType === "newest") {
            return b.date.localeCompare(a.date);
        }

        return a.date.localeCompare(b.date);
    });


    if (displayRecords.length === 0) {

        recordList.innerHTML = `
            <div class="empty-record">
                <span>✳</span>
                <p>还没有观测记录</p>
                <small>添加你的第一次自然观察吧。</small>
            </div>
        `;

        updateSummary();
        return;
    }


    recordList.innerHTML = displayRecords.map(record => {

        return `
            <article class="record-card">

                <div class="record-date">
                    ${escapeHTML(record.date)}
                </div>

                <h3>${escapeHTML(record.bird)}</h3>

                <div class="record-info">
                    <span>地点：${escapeHTML(record.place)}</span>
                    <span>数量：${escapeHTML(record.count)}</span>
                    <span>天气：${escapeHTML(record.weather)}</span>
                </div>

                ${
                    record.note
                    ? `<p class="record-note-text">${escapeHTML(record.note)}</p>`
                    : ""
                }

                <button
                    class="record-delete"
                    data-id="${escapeHTML(record.id)}"
                >
                    删除记录
                </button>

            </article>
        `;

    }).join("");


    updateSummary();
}


// 新增记录
recordForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const date = document.getElementById("record-date").value;
    const place = document.getElementById("record-place").value;
    const bird = document.getElementById("record-bird").value.trim();

    const count = Number(
        document.getElementById("record-count").value
    );

    const weather = document.getElementById("record-weather").value;

    const note = document.getElementById("record-note").value.trim();


    if (!date || !place || !bird) {
        alert("请填写观测日期、地点和鸟类名称。");
        return;
    }

    if (!Number.isInteger(count) || count < 1) {
        alert("观察数量必须是大于0的整数。");
        return;
    }


    const newRecord = {
        id: Date.now().toString(),
        date: date,
        place: place,
        bird: bird,
        count: count,
        weather: weather,
        note: note
    };


    records.push(newRecord);

    saveRecords();
    renderRecords();

    recordForm.reset();

    document.getElementById("record-count").value = 1;

    alert("观测记录已保存！");
});


// 删除记录
recordList.addEventListener("click", function (event) {

    if (!event.target.classList.contains("record-delete")) {
        return;
    }

    const id = event.target.dataset.id;

    if (!confirm("确定删除这条观测记录吗？")) {
        return;
    }

    records = records.filter(record => record.id !== id);

    saveRecords();
    renderRecords();

});


// 切换排序
recordFilter.addEventListener("change", renderRecords);



// =========================
// 观察者交流区：论坛评论功能
// =========================

const commentForm = document.getElementById("comment-form");
const commentList = document.getElementById("comment-list");


// 读取当前用户资料
function getCurrentProfile() {

    const profile = JSON.parse(
        localStorage.getItem("birdingUserProfile") || "{}"
    );

    return {
        id: "current-user",
        name: profile.name || "观鸟者",
        avatar: profile.avatar || ""
    };

}


// 读取评论数据
let comments = JSON.parse(
    localStorage.getItem("birdingComments") || "[]"
);


// 旧评论数据兼容处理
comments = comments.map(comment => {

    return {
        id: comment.id,
        authorId: comment.authorId || "current-user",
        name: comment.name || "",
        avatar: comment.avatar || "",
        content: comment.content || "",
        time: comment.time || "",
        replies: Array.isArray(comment.replies)
            ? comment.replies
            : []
    };

});


// 保存评论
function saveComments() {

    localStorage.setItem(
        "birdingComments",
        JSON.stringify(comments)
    );

}


// 获取用户显示信息
function getAuthorInfo(comment) {

    const profile = getCurrentProfile();

    // 当前用户的评论始终读取最新个人资料
    if (comment.authorId === "current-user") {

        return {
            name: profile.name,
            avatar: profile.avatar
        };

    }

    // 为以后扩展其他用户预留
    return {
        name: comment.name || "观鸟者",
        avatar: comment.avatar || ""
    };

}


// 生成头像
function createAvatar(avatar) {

    if (avatar) {

        return `
            <img
                src="${escapeHTML(avatar)}"
                alt="用户头像"
                class="comment-avatar"
            >
        `;

    }

    return `
        <div class="comment-avatar default-avatar">
            ✳
        </div>
    `;

}


// 生成评论用户信息
function createUserInfo(comment) {

    const author = getAuthorInfo(comment);

    return `
        <div class="comment-user-info">

            ${createAvatar(author.avatar)}

            <span class="comment-user">
                ${escapeHTML(author.name)}
            </span>

        </div>
    `;

}


// 显示回复
function renderReplies(comment) {

    if (!comment.replies || comment.replies.length === 0) {
        return "";
    }

    return `
        <div class="reply-list">

            ${comment.replies.map(reply => {

                return `
                    <article class="reply-item">

                        <div class="comment-top">

                            ${createUserInfo(reply)}

                            <span class="comment-time">
                                ${escapeHTML(reply.time)}
                            </span>

                        </div>

                        <p class="comment-text">
                            ${escapeHTML(reply.content)}
                        </p>

                        <div class="comment-actions">

                            <button
                                class="reply-btn"
                                data-id="${escapeHTML(comment.id)}"
                                data-reply-id="${escapeHTML(reply.id)}"
                            >
                                回复
                            </button>

                            <button
                                class="delete-reply-btn"
                                data-id="${escapeHTML(comment.id)}"
                                data-reply-id="${escapeHTML(reply.id)}"
                            >
                                删除
                            </button>

                        </div>

                    </article>
                `;

            }).join("")}

        </div>
    `;
}


// 显示主评论
function renderComments() {

    if (comments.length === 0) {

        commentList.innerHTML = `
            <div class="empty-comment">
                还没有留言，来分享你的第一次观察吧。
            </div>
        `;

        return;
    }


    commentList.innerHTML = comments.map(comment => {

        return `
            <article class="comment-item" id="comment-${escapeHTML(comment.id)}">

                <div class="comment-top">

                    ${createUserInfo(comment)}

                    <span class="comment-time">
                        ${escapeHTML(comment.time)}
                    </span>

                </div>

                <p class="comment-text">
                    ${escapeHTML(comment.content)}
                </p>

                <div class="comment-actions">

                    <button
                        class="reply-btn"
                        data-id="${escapeHTML(comment.id)}"
                    >
                        回复
                    </button>

                    <button
                        class="delete-comment-btn"
                        data-id="${escapeHTML(comment.id)}"
                    >
                        删除
                    </button>

                </div>

                ${renderReplies(comment)}

            </article>
        `;

    }).join("");

}


// 发布主评论
commentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const content = document.getElementById("comment-content").value.trim();

    if (!content) {
        alert("请输入留言内容。");
        return;
    }

    const profile = getCurrentProfile();

    const newComment = {
        id: Date.now().toString(),
        authorId: profile.id,
        content: content,
        time: new Date().toLocaleString("zh-CN"),
        replies: []
    };

    comments.unshift(newComment);

    saveComments();
    renderComments();

    commentForm.reset();

});


// 评论区点击事件
commentList.addEventListener("click", function (event) {

    const target = event.target;


    // 点击回复按钮
    if (target.classList.contains("reply-btn")) {

        const commentId = target.dataset.id;

        const commentItem = document.getElementById(
            "comment-" + commentId
        );

        // 如果已经有回复框，就不重复添加
        if (commentItem.querySelector(".reply-form")) {
            return;
        }

        const replyForm = document.createElement("form");

        replyForm.className = "reply-form";

        replyForm.innerHTML = `
            <textarea
                rows="3"
                maxlength="300"
                placeholder="写下你的回复……"
                required
            ></textarea>

            <div class="reply-form-actions">

                <button type="button" class="reply-cancel">
                    取消
                </button>

                <button type="submit" class="reply-submit">
                    发布回复
                </button>

            </div>
        `;

        target.closest(".comment-actions").after(replyForm);

        replyForm.querySelector("textarea").focus();


        // 发布回复
        replyForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const content = replyForm.querySelector("textarea").value.trim();

            if (!content) {
                alert("请输入回复内容。");
                return;
            }

            const profile = getCurrentProfile();

            const comment = comments.find(
                item => item.id === commentId
            );

            if (!comment) {
                return;
            }

            comment.replies.push({

                id: Date.now().toString(),

                authorId: profile.id,

                content: content,

                time: new Date().toLocaleString("zh-CN")

            });

            saveComments();
            renderComments();

        });

        return;
    }


    // 取消回复
    if (target.classList.contains("reply-cancel")) {

        target.closest(".reply-form").remove();

        return;
    }


    // 删除主评论
    if (target.classList.contains("delete-comment-btn")) {

        const id = target.dataset.id;

        if (!confirm("确定删除这条主评论及其所有回复吗？")) {
            return;
        }

        comments = comments.filter(
            comment => comment.id !== id
        );

        saveComments();
        renderComments();

        return;
    }


    // 删除回复
    if (target.classList.contains("delete-reply-btn")) {

        const commentId = target.dataset.id;
        const replyId = target.dataset.replyId;

        if (!confirm("确定删除这条回复吗？")) {
            return;
        }

        const comment = comments.find(
            item => item.id === commentId
        );

        if (!comment) {
            return;
        }

        comment.replies = comment.replies.filter(
            reply => reply.id !== replyId
        );

        saveComments();
        renderComments();

    }

});


// 页面初始化
renderComments();


// 页面初始化
renderRecords();
renderComments();