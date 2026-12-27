const inviteData = [
  { so: 1, x1: "anh", ten: "Lại Hợp Thành Công", x2: "em", cauChuc: "Sẽ thật tuyệt nếu những bức ảnh thanh xuân của em có sự góp mặt của anh !", matKhau: "BAO_GRADUATE_LHTC" },
  { so: 2, x1: "anh", ten: "Vũ Đức Kiên", x2: "em", cauChuc: "Sẽ thật tuyệt nếu những bức ảnh thanh xuân của em có sự góp mặt của anh !", matKhau: "BAO_GRADUATE_VDK" },
  { so: 3, x1: "anh", ten: "Nguyễn Ngọc Sơn Phước", x2: "em", cauChuc: "Sẽ thật tuyệt nếu những bức ảnh thanh xuân của em có sự góp mặt của anh !", matKhau: "BAO_GRADUATE_NNSP" },
  { so: 4, x1: "anh", ten: "Nguyễn Anh Tuấn", x2: "em", cauChuc: "Sẽ thật tuyệt nếu những bức ảnh thanh xuân của em có sự góp mặt của anh !", matKhau: "BAO_GRADUATE_NAT" },
  { so: 5, x1: "chị", ten: "Đoàn Hương Quỳnh", x2: "em", cauChuc: "Sẽ thật tuyệt nếu những bức ảnh thanh xuân của em có sự góp mặt của chị !", matKhau: "BAO_GRADUATE_DHQ" },
  { so: 6, x1: "chị", ten: "Lưu Thị Khánh Huyền", x2: "em", cauChuc: "Thank you for being a Part of my youth. This February is my yearbook photoshoot and I really hope you can come.", matKhau: "BAO_GRADUATE_LTKH" },
  { so: 7, x1: "cô", ten: "Nguyễn Thị Thụy", x2: "em", cauChuc: "Sẽ thật tuyệt nếu những bức ảnh thanh xuân của em có sự góp mặt của cô !", matKhau: "BAO_GRADUATE_NTT" },
  { so: 8, x1: "cháu", ten: "Đoàn Thị Minh Thư", x2: "tao", cauChuc: "Thank you for being a Part of my youth. This February is my yearbook photoshoot and I really hope you can come.", matKhau: "BAO_GRADUATE_DTMT" },
  { so: 9, x1: "cháu", ten: "Đoàn Phương Thùy", x2: "tao", cauChuc: "Thank you for being a Part of my youth. This February is my yearbook photoshoot and I really hope you can come.", matKhau: "BAO_GRADUATE_DPT" },
  { so: 10, x1: "bạn", ten: "Nguyễn Đức Anh", x2: "tớ", cauChuc: "Thank you for being a Part of my youth. This February is my yearbook photoshoot and I really hope you can come.", matKhau: "BAO_GRADUATE_NDA" },
  { so: 11, x1: "bạn", ten: "Nông Đức Mạnh", x2: "tớ", cauChuc: "Thank you for being a Part of my youth. This February is my yearbook photoshoot and I really hope you can come.", matKhau: "BAO_GRADUATE_NDM" },
  { so: 12, x1: "bạn", ten: "Đoàn Ngọc Vinh", x2: "tớ", cauChuc: "Thank you for being a Part of my youth. This February is my yearbook photoshoot and I really hope you can come.", matKhau: "BAO_GRADUATE_DNV" },
  { so: 13, x1: "em", ten: "Vũ Thùy Linh", x2: "anh", cauChuc: "Thank you for being a Part of my youth. This February is my yearbook photoshoot and I really hope you can come.", matKhau: "BAO_GRADUATE_VTL" },
  { so: 14, x1: "anh", ten: "Phạm Anh Minh", x2: "em", cauChuc: "Sẽ thật tuyệt nếu những bức ảnh thanh xuân của em có sự góp mặt của anh !", matKhau: "BAO_GRADUATE_PAM" },
  { so: 15, x1: "bạn", ten: "Phạm Hải Yến", x2: "tớ", cauChuc: "Thank you for being a Part of my youth. This February is my yearbook photoshoot and I really hope you can come.", matKhau: "BAO_GRADUATE_PHY" },
  { so: 16, x1: "anh", ten: "Khương Công Ba", x2: "em", cauChuc: "Sẽ thật tuyệt nếu những bức ảnh thanh xuân của em có sự góp mặt của anh !", matKhau: "BAO_GRADUATE_KCB" }
];

const accessForm = document.querySelector("#access-form");
const invitePage = document.body.classList.contains("invite-page");

if (accessForm) {
  const message = document.querySelector("#access-message");
  const passwordInput = document.querySelector("#invite-password");
  const passwordToggle = document.querySelector("#password-toggle");
  sessionStorage.removeItem("unlockedInvite");

  passwordToggle.addEventListener("click", () => {
    const showPassword = passwordInput.type === "password";
    passwordInput.type = showPassword ? "text" : "password";
    passwordToggle.setAttribute("aria-label", showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu");
    passwordToggle.setAttribute("aria-pressed", String(showPassword));
    passwordToggle.querySelector(".eye-open").hidden = showPassword;
    passwordToggle.querySelector(".eye-closed").hidden = !showPassword;
  });

  accessForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const password = new FormData(accessForm).get("password").trim();
    const invite = inviteData.find((item) => item.matKhau === password);

    if (!invite) {
      message.textContent = "Mật khẩu không đúng. Vui lòng kiểm tra và thử lại.";
      return;
    }

    sessionStorage.setItem("unlockedInvite", String(invite.so));
    window.location.href = `thiep.html?so=${invite.so}`;
  });
}

if (invitePage) {
  const number = Number(new URLSearchParams(window.location.search).get("so"));
  const invite = inviteData.find((item) => item.so === number);

  if (
    !Number.isInteger(number) ||
    number < 1 ||
    number > 16 ||
    !invite ||
    sessionStorage.getItem("unlockedInvite") !== String(number)
  ) {
    window.location.replace("index.html");
  } else {
    document.title = "Thiệp mời kỉ yếu · Đoàn Gia Bảo";
    document.querySelector(".recipient-blank").textContent = `${invite.x1} ${invite.ten}`;
    document.querySelector(".poster-message").textContent =
      `Trân trọng mời ${invite.x1} cùng lưu giữ những khoảnh khắc thanh xuân trong ngày kỉ yếu của ${invite.x2}`;
    document.querySelector(".poster-thanks").textContent = invite.cauChuc;
    const totalMinutes = 570 + (invite.so - 1) * 5;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    document.querySelector(".poster-time-value").textContent =
      `${hours}:${String(minutes).padStart(2, "0")}`;
  }
}

