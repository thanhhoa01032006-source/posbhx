<?php
require_once __DIR__ . '/config.php';
$user = $_SESSION['user'] ?? null;
?>
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bách Hóa Xanh POS</title>
  <link rel="stylesheet" href="assets/css/style.css?v=3">
</head>
<body>
  <div id="loginPage" class="login-page">
    <div class="login-brand">
      <div class="brand-mark">BHX</div>
      <div>
        <h1>Bách Hóa Xanh</h1>
        <p>Hệ thống bán hàng POS</p>
      </div>
    </div>
    <form id="loginForm" class="login-card">
      <div class="login-heading">
        <p class="eyebrow">CHI NHÁNH 72 VẠN KIẾP</p>
        <h2>Đăng nhập hệ thống</h2>
      </div>
      <label>Tên đăng nhập
        <input id="username" name="username" value="quanly" autocomplete="username" minlength="4" maxlength="50" pattern="[a-zA-Z0-9_]{4,50}" required>
      </label>
      <label>Mật khẩu
        <div class="password-wrap">
          <input id="password" name="password" type="password" minlength="6" maxlength="50" value="Bhx@123" autocomplete="current-password" required>
          <button type="button" id="togglePassword" class="icon-button" aria-label="Hiện mật khẩu">
            <svg viewBox="0 0 24 24"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
      </label>
      <p id="loginError" class="form-error" role="alert"></p>
      <button class="primary-button login-button" type="submit">Đăng nhập</button>
      <div class="demo-hint">Demo: <b>quantri</b>, <b>quanly</b> hoặc <b>nhanvien</b> / <b>Bhx@123</b></div>
    </form>
  </div>

  <div id="app" class="app-shell <?php echo $user ? '' : 'hidden'; ?>">
    <aside class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-mark small">BHX</div>
        <div><strong>Bách Hóa Xanh</strong><span>POS - Cửa hàng</span></div>
      </div>
      <nav id="mainNav" class="main-nav"></nav>
      <div class="sidebar-footer">
        <div class="user-avatar" id="userAvatar">QL</div>
        <div class="user-meta"><strong id="userName"><?php echo htmlspecialchars($user['name'] ?? ''); ?></strong><span id="userRole"><?php echo htmlspecialchars($user['role'] ?? ''); ?></span></div>
        <button id="logoutButton" class="icon-button" title="Đăng xuất" aria-label="Đăng xuất">
          <svg viewBox="0 0 24 24"><path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/></svg>
        </button>
      </div>
    </aside>
    <main class="main-content">
      <header class="topbar">
        <div>
          <p id="pageBreadcrumb">Trang chủ</p>
          <h1 id="pageTitle">Bán hàng</h1>
        </div>
        <div class="topbar-actions">
          <div class="shift-status"><span></span> Ca đang làm việc</div>
        </div>
      </header>
      <section id="pageContent" class="page-content"></section>
    </main>
  </div>
  <div id="toastRoot" class="toast-root"></div>
  <script src="assets/js/api-config.js?v=1"></script>
  <script src="assets/js/app.js?v=22"></script>
</body>
</html>
