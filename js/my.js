
// ---------- 获取页面元素 ----------
const profileForm = document.getElementById("profile-form");
const avatarInput = document.getElementById("avatar-input");

const nicknameInput = document.getElementById("nickname");
const bioInput = document.getElementById("bio");

const previewAvatar = document.getElementById("preview-avatar");
const formAvatar = document.getElementById("form-avatar");

const defaultAvatar = document.getElementById("default-avatar");
const formDefaultAvatar = document.getElementById("form-default-avatar");

const previewName = document.getElementById("preview-name");
const previewBio = document.getElementById("preview-bio");
const saveMessage = document.getElementById("save-message");

// ---------- 个人资料数据 ----------
const PROFILE_KEY = "birdingUserProfile";

let currentAvatar = "";

// ---------- 读取已保存的个人资料 ----------
function loadProfile() {
  let profile = {};

  try {
    profile = JSON.parse(localStorage.getItem(PROFILE_KEY)) || {};
  } catch (error) {
    profile = {};
  }

  nicknameInput.value = profile.name || "自然观察者";
  bioInput.value = profile.bio || "";
  currentAvatar = profile.avatar || "";

  updatePreview();
}

// ---------- 更新资料预览 ----------
function updatePreview() {
  const name = nicknameInput.value.trim() || "自然观察者";
  const bio = bioInput.value.trim() || "还没有填写个人简介。";

  previewName.textContent = name;
  previewBio.textContent = bio;

  if (currentAvatar) {
    previewAvatar.src = currentAvatar;
    previewAvatar.style.display = "block";
    defaultAvatar.style.display = "none";

    formAvatar.src = currentAvatar;
    formAvatar.style.display = "block";
    formDefaultAvatar.style.display = "none";
  } else {
    previewAvatar.style.display = "none";
    defaultAvatar.style.display = "block";

    formAvatar.style.display = "none";
    formDefaultAvatar.style.display = "block";
  }
}

// ---------- 头像上传 ----------
avatarInput.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) {
    return;
  }

  if (!file.type.startsWith("image/")) {
    alert("请选择图片文件。");
    this.value = "";
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    alert("图片不能超过2MB，请重新选择。");
    this.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function (event) {
    currentAvatar = event.target.result;
    updatePreview();
  };

  reader.readAsDataURL(file);
});

// ---------- 输入时实时预览 ----------
nicknameInput.addEventListener("input", updatePreview);
bioInput.addEventListener("input", updatePreview);

// ---------- 保存个人资料 ----------
profileForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nicknameInput.value.trim();

  if (!name) {
    alert("昵称不能为空。");
    nicknameInput.focus();
    return;
  }

  const profile = {
    name: name,
    bio: bioInput.value.trim(),
    avatar: currentAvatar
  };

  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    saveMessage.textContent = "资料保存成功！";
  } catch (error) {
    saveMessage.textContent = "保存失败，请更换较小的头像后重试。";
  }

  updatePreview();
});

// ---------- 页面初始化 ----------
loadProfile();