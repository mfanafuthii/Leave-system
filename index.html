<!DOCTYPE html>
<html lang="en">
<head>
  <base target="_top">
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-dark: #040d0a;
      --card-bg: #091814;
      --input-bg: #0e221b;
      --primary-emerald: #0b4d3c;
      --accent-green: #107c5e;
      --light-green: #22c55e;
      --glow-green: #10b981;
      --glow-emerald: #059669;
      --text-main: #f3f4f6;
      --text-muted: #80a396;
      --border-color: #173b2f;
      --border-glow: #10b98133;
      --status-pending: #f59e0b;
      --status-approved: #10b981;
      --status-declined: #ef4444;
      --app-max-width: 1080px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    html, body {
      width: 100%;
      height: 100%;
    }

    body {
      position: relative;
      background-color: var(--bg-dark);
      color: var(--text-main);
      min-height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: clamp(10px, 3%, 28px);
      -webkit-font-smoothing: antialiased;
      background-image: radial-gradient(circle at 50% 0%, #082920 0%, var(--bg-dark) 70%);
      overflow-x: hidden;
    }

    #authOverlay, .modal-backdrop {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      background: rgba(4, 13, 10, 0.96);
      backdrop-filter: blur(8px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
    }

    .auth-card {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      width: 100%;
      max-width: 440px;
      padding: clamp(16px, 5%, 32px);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5), 0 0 10px rgba(16, 185, 129, 0.08);
      text-align: center;
      max-height: 90%;
      overflow-y: auto;
    }

    .auth-logo-img {
      width: 72px;
      height: 72px;
      margin-bottom: 12px;
      object-fit: contain;
      filter: drop-shadow(0 0 6px rgba(16, 185, 129, 0.3));
    }

    .auth-tabs {
      display: flex;
      gap: 16px;
      margin-bottom: 20px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 10px;
      justify-content: center;
    }

    .auth-tab {
      cursor: pointer;
      color: var(--text-muted);
      font-size: 14px;
      font-weight: 600;
      padding: 6px 4px;
      transition: all 0.3s;
    }

    .auth-tab.active {
      color: var(--glow-green);
      border-bottom: 2px solid var(--glow-green);
    }

    .navbar {
      width: 100%;
      max-width: var(--app-max-width);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 12px 18px;
      background: var(--card-bg);
      border-radius: 12px;
      border: 1px solid var(--border-color);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      margin-bottom: 18px;
    }

    .brand-container {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }
    .brand-logo-img {
      width: 44px;
      height: 44px;
      object-fit: contain;
      filter: drop-shadow(0 0 4px rgba(16, 185, 129, 0.3));
    }
    .brand-title {
      font-size: 18px;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: 0.5px;
    }

    .nav-links {
      display: flex;
      flex-wrap: nowrap;
      gap: 14px;
      align-items: center;
    }
    .nav-links a {
      color: var(--text-muted);
      text-decoration: none;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      padding: 8px 4px;
      white-space: nowrap;
      transition: all 0.2s;
    }
    .nav-links a.active, .nav-links a:hover {
      color: var(--glow-green);
      border-bottom: 2px solid var(--glow-green);
    }

    .tab-content {
      display: none;
      width: 100%;
      max-width: var(--app-max-width);
    }
    .tab-content.active { display: block; }

    .container {
      background: var(--card-bg);
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.8), 0 0 10px rgba(16, 185, 129, 0.04);
      overflow: hidden;
      border: 1px solid var(--border-color);
      margin-bottom: 20px;
    }

    .header {
      background: linear-gradient(135deg, #032018 0%, #084032 100%);
      color: white;
      padding: clamp(16px, 4%, 24px);
      text-align: center;
      border-bottom: 1px solid var(--border-color);
    }
    .header h1 {
      font-size: clamp(16px, 3.5vw, 22px);
      font-weight: 700;
      margin-bottom: 4px;
      color: #ffffff;
    }
    .header p {
      font-size: 10px;
      color: var(--glow-green);
      text-transform: uppercase;
      letter-spacing: 1.5px;
      font-weight: 600;
    }

    .form-body { padding: clamp(14px, 4%, 28px); }

    .alert {
      padding: 12px;
      background: rgba(16, 185, 129, 0.1);
      color: var(--glow-green);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      margin-bottom: 18px;
      font-size: 13px;
      display: none;
      word-break: break-word;
    }
    .alert-error {
      background: rgba(239, 68, 68, 0.15);
      color: #f87171;
      border-color: var(--status-declined);
      box-shadow: 0 0 10px rgba(239, 68, 68, 0.2);
    }

    .day-preview-banner {
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid var(--glow-green);
      color: var(--glow-green);
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    .form-group { margin-bottom: 16px; text-align: left; }
    label { display: block; font-size: 13px; font-weight: 600; color: var(--text-main); margin-bottom: 6px; }

    input, select, textarea {
      width: 100%;
      padding: 12px 14px;
      background: var(--input-bg);
      border: 1px solid var(--border-color);
      color: var(--text-main);
      border-radius: 8px;
      font-size: 14px;
      outline: none;
      transition: all 0.3s;
      min-height: 44px;
    }
    input:focus, select:focus, textarea:focus {
      border-color: var(--glow-green);
      box-shadow: 0 0 6px rgba(16, 185, 129, 0.25);
    }

    .otp-input {
      text-align: center;
      font-size: 22px;
      letter-spacing: 6px;
      font-weight: 700;
      color: var(--glow-green);
    }

    .row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 14px;
    }

    .btn {
      width: 100%;
      min-height: 48px;
      background: linear-gradient(135deg, #0b6b50 0%, #107c5e 100%);
      color: #ffffff;
      border: 1px solid var(--border-color);
      padding: 12px;
      font-size: 14px;
      font-weight: 600;
      border-radius: 8px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }
    .btn:hover {
      background: var(--glow-green);
      color: #040d0a;
      font-weight: 700;
    }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; box-shadow: none; }

    .btn-ghost {
      background: transparent;
      color: var(--text-muted);
      border: none;
      box-shadow: none;
      margin-top: 8px;
    }
    .btn-ghost:hover {
      background: rgba(255,255,255,0.04);
      color: #ffffff;
    }

    .table-container {
      overflow-x: auto;
      margin-top: 10px;
      -webkit-overflow-scrolling: touch;
      border-radius: 8px;
      border: 1px solid var(--border-color);
    }
    table { width: 100%; min-width: 660px; border-collapse: collapse; text-align: left; font-size: 13px; }
    th { background: var(--input-bg); color: var(--glow-green); padding: 12px; border-bottom: 1px solid var(--border-color); font-weight: 600; }
    td { padding: 12px; border-bottom: 1px solid var(--border-color); color: var(--text-main); }
    tr:hover { background: rgba(16, 185, 129, 0.03); }

    .badge { padding: 4px 8px; border-radius: 4px; font-weight: 600; font-size: 11px; display: inline-block; white-space: nowrap; }
    .badge-PENDING { background: rgba(245, 158, 11, 0.15); color: var(--status-pending); border: 1px solid var(--status-pending); }
    .badge-APPROVED { background: rgba(16, 185, 129, 0.15); color: var(--glow-green); border: 1px solid var(--glow-green); }
    .badge-DECLINED { background: rgba(239, 68, 68, 0.15); color: var(--status-declined); border: 1px solid var(--status-declined); }
    .badge-self { background: rgba(156, 163, 175, 0.15); color: var(--text-muted); border: 1px solid #4b5563; }

    .btn-sm {
      padding: 6px 10px;
      font-size: 11px;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      margin-right: 4px;
      margin-bottom: 2px;
      font-weight: 600;
      white-space: nowrap;
      min-height: 32px;
      transition: all 0.2s;
    }
    .btn-approve { background: var(--glow-green); color: #000; }
    .btn-promote { background: rgba(16, 185, 129, 0.2); color: var(--glow-green); border: 1px solid var(--glow-green); }
    .btn-promote:hover { background: var(--glow-green); color: #000; }
    .btn-reset { background: rgba(245, 158, 11, 0.2); color: var(--status-pending); border: 1px solid var(--status-pending); }
    .btn-reset:hover { background: var(--status-pending); color: #000; }
    .btn-decline, .btn-delete { background: rgba(239, 68, 68, 0.2); color: #f87171; border: 1px solid var(--status-declined); }
    .btn-decline:hover, .btn-delete:hover { background: var(--status-declined); color: #fff; }

    /* LEAVE BALANCES & DASHBOARD CARDS */
    .balance-strip {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 14px;
      margin-bottom: 20px;
    }
    .balance-pill {
      background: linear-gradient(135deg, #0b261e 0%, #0e221b 100%);
      border: 1px solid var(--glow-emerald);
      border-radius: 12px;
      padding: 14px 18px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .balance-label {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: var(--text-muted);
      font-weight: 600;
    }
    .balance-num {
      font-size: 28px;
      font-weight: 700;
      color: var(--glow-green);
    }
    .balance-unit {
      font-size: 11px;
      color: var(--text-muted);
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 14px;
      margin-bottom: 20px;
    }
    .metric-card {
      background: var(--input-bg);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .metric-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }
    .metric-title {
      font-size: 12px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      font-weight: 600;
    }
    .metric-value {
      font-size: 26px;
      font-weight: 700;
      color: #ffffff;
    }
    .metric-sub {
      font-size: 11px;
      color: var(--text-muted);
    }

    .diagram-panel-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
      margin-bottom: 20px;
    }
    .diagram-panel {
      background: var(--input-bg);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 16px;
    }
    .diagram-panel-header {
      font-size: 14px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .segmented-bar {
      width: 100%;
      height: 18px;
      background: #040d0a;
      border-radius: 9px;
      overflow: hidden;
      display: flex;
      margin-bottom: 14px;
      border: 1px solid var(--border-color);
    }
    .seg-part { height: 100%; transition: width 0.3s ease; }
    .seg-pending { background-color: var(--status-pending); }
    .seg-approved { background-color: var(--glow-green); }
    .seg-declined { background-color: var(--status-declined); }

    .diagram-legend { display: flex; flex-direction: column; gap: 8px; }
    .legend-row { display: flex; justify-content: space-between; align-items: center; font-size: 12px; }
    .legend-indicator { display: flex; align-items: center; gap: 8px; color: var(--text-main); }
    .legend-dot { width: 10px; height: 10px; border-radius: 50%; }

    .cat-bar-item { margin-bottom: 12px; }
    .cat-bar-item:last-child { margin-bottom: 0; }
    .cat-bar-meta { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px; }
    .cat-progress-track {
      width: 100%;
      height: 8px;
      background: #040d0a;
      border-radius: 4px;
      overflow: hidden;
      border: 1px solid var(--border-color);
    }
    .cat-progress-fill { height: 100%; background: var(--glow-green); border-radius: 4px; transition: width 0.3s ease; }

    .recent-list-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid var(--border-color);
      font-size: 12px;
    }
    .recent-list-item:last-child { border-bottom: none; }

    .footer-brand {
      text-align: center;
      padding: 14px;
      font-size: 11px;
      color: var(--text-muted);
      background: #040d0a;
      border-top: 1px solid var(--border-color);
    }

    /* Stack logo above links cleanly when embedded in narrower containers */
    @media (max-width: 780px) {
      .navbar {
        flex-direction: column;
        align-items: stretch;
        padding: 10px 14px;
        gap: 10px;
      }
      .brand-container {
        justify-content: center;
      }
      .nav-links {
        justify-content: space-between;
        width: 100%;
        border-top: 1px solid var(--border-color);
        padding-top: 8px;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .nav-links::-webkit-scrollbar {
        display: none;
      }
      .nav-links a {
        font-size: 12px;
        padding: 6px 2px;
      }
    }

    @media (max-width: 600px) {
      body { padding: 8px; }
      .metrics-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
      .metric-value { font-size: 22px; }
      .row { grid-template-columns: 1fr; gap: 10px; }
      .auth-card { padding: 20px 14px; }
      .diagram-panel-grid { grid-template-columns: 1fr; }
      table { min-width: 560px; }
      th, td { padding: 8px 10px; font-size: 12px; }
    }
  </style>
</head>
<body>

  <!-- AUTHENTICATION, MFA & PASSWORD RESET OVERLAY -->
  <div id="authOverlay">
    <div class="auth-card">
      <img src="https://lh3.googleusercontent.com/d/1yiZo2KPmls-Kt0FcGuzwV-lDr6_yNArv" class="auth-logo-img" alt="Omn1 Logo">

      <div class="auth-tabs" id="authTabsHeader">
        <span id="tabLogin" class="auth-tab active" onclick="toggleAuthMode('login')">Log In</span>
        <span id="tabRegister" class="auth-tab" onclick="toggleAuthMode('register')">Create Account</span>
      </div>

      <h2 id="authTitle" style="margin-bottom: 16px; font-size: 19px; color: #ffffff;">Log In to Omn1</h2>
      <div id="authAlert" class="alert"></div>

      <!-- Step 1: Login / Register Credentials -->
      <div id="standardCredsContainer">
        <input type="hidden" id="authMode" value="login">
        
        <div id="registerExtraFields" style="display: none;">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" id="authFullName" placeholder="e.g. Jane Doe">
          </div>
          <div class="form-group">
            <label>Select Role</label>
            <select id="authRole">
              <option value="Worker">Employee / Worker</option>
              <option value="Senior">Management / Approver</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>Work Email</label>
          <input type="email" id="authEmail" placeholder="name@omn1.com" required>
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" id="authPassword" placeholder="••••••••" required>
        </div>
        <button type="button" id="authSubmitBtn" class="btn" onclick="handleAuthSubmit()">Send Verification Code</button>
        
        <div id="forgotPwdTrigger" style="margin-top: 14px;">
          <a href="javascript:void(0)" onclick="openForgotPassword()" style="color: var(--text-muted); font-size: 12px; text-decoration: underline;">Forgot Password?</a>
        </div>
      </div>

      <!-- Step 2: MFA Verification (Email OTP + Optional TOTP) -->
      <div id="mfaStepContainer" style="display: none;">
        <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 14px;">
          Enter the 6-digit code sent to <strong id="mfaTargetEmail" style="color:var(--glow-green);"></strong>:
        </p>
        <div class="form-group">
          <label>Email Verification Code</label>
          <input type="text" id="emailOtpInput" inputmode="numeric" maxlength="6" placeholder="123456" class="otp-input">
        </div>
        <div class="form-group" id="totpLoginFieldGroup" style="display: none;">
          <label>Google Authenticator Code</label>
          <input type="text" id="totpCodeInput" inputmode="numeric" maxlength="6" placeholder="654321" class="otp-input">
        </div>
        <button type="button" id="mfaVerifyBtn" class="btn" onclick="verifyMfaSubmission()">Confirm &amp; Log In</button>
        <button type="button" class="btn btn-ghost" onclick="cancelMfa()">Back to Login</button>
      </div>

      <!-- Forgot Password Container -->
      <div id="forgotPwdContainer" style="display: none;">
        <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 14px;">
          Enter your work email to receive a 6-digit password reset code.
        </p>
        <div class="form-group">
          <label>Work Email</label>
          <input type="email" id="resetEmailInput" placeholder="name@omn1.com">
        </div>
        <button type="button" id="sendResetCodeBtn" class="btn" onclick="handleSendResetCode()">Send Reset Code</button>

        <div id="resetConfirmFields" style="display: none; margin-top: 16px; border-top: 1px solid var(--border-color); padding-top: 16px;">
          <div class="form-group">
            <label>6-Digit Reset Code</label>
            <input type="text" id="resetOtpInput" inputmode="numeric" maxlength="6" placeholder="123456" class="otp-input">
          </div>
          <div class="form-group">
            <label>New Password (min 6 chars)</label>
            <input type="password" id="resetNewPwdInput" placeholder="••••••••">
          </div>
          <button type="button" id="confirmResetBtn" class="btn" onclick="handleConfirmPasswordReset()">Update Password</button>
        </div>

        <button type="button" class="btn btn-ghost" onclick="toggleAuthMode('login')">Back to Login</button>
      </div>

    </div>
  </div>

  <!-- 2FA GOOGLE AUTHENTICATOR SETUP MODAL -->
  <div id="totpModal" class="modal-backdrop" style="display: none;">
    <div class="auth-card" style="max-width: 420px;">
      <h2 style="font-size: 18px; color: #ffffff; margin-bottom: 8px;">Google Authenticator 2FA</h2>
      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 14px;">
        Scan this QR code with Google Authenticator or Authy, then enter the 6-digit code to activate.
      </p>
      <div id="totpModalAlert" class="alert"></div>
      <div id="totpQrWrapper" style="background: #ffffff; padding: 10px; border-radius: 10px; display: inline-block; margin-bottom: 12px;">
        <img id="totpQrImg" src="" alt="2FA QR Code" style="width: 170px; height: 170px; display: block;">
      </div>
      <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 14px;">
        Manual Key: <strong id="totpSecretText" style="color: var(--glow-green); letter-spacing: 1px;"></strong>
      </div>
      <div class="form-group">
        <input type="text" id="totpSetupVerifyInput" inputmode="numeric" maxlength="6" placeholder="000000" class="otp-input">
      </div>
      <button type="button" id="confirmTotpBtn" class="btn" onclick="submitTotpVerification()">Verify &amp; Enable 2FA</button>
      <button type="button" id="disableTotpBtn" class="btn btn-decline" style="margin-top: 8px; display: none;" onclick="handleDisableTotp()">Disable Authenticator 2FA</button>
      <button type="button" class="btn btn-ghost" onclick="closeTotpModal()">Close</button>
    </div>
  </div>

  <!-- ADMIN RESET USER PASSWORD MODAL -->
  <div id="adminResetModal" class="modal-backdrop" style="display: none;">
    <div class="auth-card" style="max-width: 400px;">
      <h2 style="font-size: 18px; color: #ffffff; margin-bottom: 8px;">Reset User Password</h2>
      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 14px;">
        Set a new temporary password for <strong id="adminResetTargetEmail" style="color: var(--glow-green);"></strong>:
      </p>
      <div id="adminResetAlert" class="alert"></div>
      <div class="form-group">
        <label>New Temporary Password (min 6 chars)</label>
        <input type="text" id="adminResetNewPwd" value="Omn1@2026" placeholder="Omn1@2026">
      </div>
      <button type="button" id="adminResetSubmitBtn" class="btn" onclick="submitAdminResetPwd()">Confirm Password Reset</button>
      <button type="button" class="btn btn-ghost" onclick="closeAdminResetModal()">Cancel</button>
    </div>
  </div>

  <!-- NAVBAR -->
  <div class="navbar">
    <div class="brand-container">
      <img src="https://lh3.googleusercontent.com/d/1yiZo2KPmls-Kt0FcGuzwV-lDr6_yNArv" class="brand-logo-img" alt="Omn1 Logo">
      <span class="brand-title">Omn1</span>
    </div>
    <div class="nav-links">
      <a id="nav-dashboardTab" class="active" onclick="switchTab('dashboardTab')">Dashboard</a>
      <a id="nav-createRequestTab" onclick="switchTab('createRequestTab')">Create Request</a>
      <a id="nav-myRequestsTab" onclick="switchTab('myRequestsTab')">My Requests</a>
      <a id="navAdminTab" style="display:none;" onclick="switchTab('adminTab')">Admin Panel</a>
      <a onclick="openTotpModal()" style="color: var(--glow-green);">2FA Security</a>
      <a onclick="logout()" style="color:var(--status-declined);">Log Out</a>
    </div>
  </div>

  <!-- 1. DASHBOARD TAB -->
  <div id="dashboardTab" class="tab-content active">
    <div class="container">
      <div class="header">
        <h1>Leave Analytics Dashboard</h1>
        <p>BALANCES, METRICS &amp; REAL-TIME DIAGRAMS</p>
      </div>
      <div class="form-body">

        <!-- Personal Leave Balances -->
        <div class="balance-strip">
          <div class="balance-pill">
            <span class="balance-label">Annual Leave Remaining</span>
            <span class="balance-num" id="balAnnual">15</span>
            <span class="balance-unit">working days</span>
          </div>
          <div class="balance-pill">
            <span class="balance-label">Sick Leave Remaining</span>
            <span class="balance-num" id="balSick">10</span>
            <span class="balance-unit">working days</span>
          </div>
          <div class="balance-pill">
            <span class="balance-label">Family Responsibility</span>
            <span class="balance-num" id="balFamily">3</span>
            <span class="balance-unit">working days</span>
          </div>
        </div>
        
        <div id="dashScopeControl" style="display:none; margin-bottom: 16px; text-align: right;">
          <label style="display:inline-block; font-size:12px; margin-right:8px; color:var(--text-muted);">View Analytics For:</label>
          <select id="dashScopeSelect" style="width:auto; display:inline-block; padding:6px 10px;" onchange="loadDashboardAnalytics()">
            <option value="my">My Personal Requests</option>
            <option value="all">Organization Overview</option>
          </select>
        </div>

        <div class="metrics-grid">
          <div class="metric-card">
            <span class="metric-title">Total Submissions</span>
            <span class="metric-value" id="metricTotal">0</span>
            <span class="metric-sub">Processed or in-review</span>
          </div>
          <div class="metric-card" style="border-left: 3px solid var(--status-pending);">
            <span class="metric-title">Pending Review</span>
            <span class="metric-value" style="color:var(--status-pending);" id="metricPending">0</span>
            <span class="metric-sub">Awaiting peer/mgmt action</span>
          </div>
          <div class="metric-card" style="border-left: 3px solid var(--glow-green);">
            <span class="metric-title">Approved Leave</span>
            <span class="metric-value" style="color:var(--glow-green);" id="metricApproved">0</span>
            <span class="metric-sub">Confirmed &amp; scheduled</span>
          </div>
          <div class="metric-card" style="border-left: 3px solid var(--status-declined);">
            <span class="metric-title">Declined</span>
            <span class="metric-value" style="color:var(--status-declined);" id="metricDeclined">0</span>
            <span class="metric-sub">Requires rescheduling</span>
          </div>
        </div>

        <div class="diagram-panel-grid">
          <div class="diagram-panel">
            <div class="diagram-panel-header">
              <span>Status Ratio Diagram</span>
              <span style="font-size:11px; color:var(--text-muted);">Distribution</span>
            </div>
            
            <div class="segmented-bar">
              <div id="barPending" class="seg-part seg-pending" style="width: 0%;"></div>
              <div id="barApproved" class="seg-part seg-approved" style="width: 0%;"></div>
              <div id="barDeclined" class="seg-part seg-declined" style="width: 0%;"></div>
            </div>

            <div class="diagram-legend">
              <div class="legend-row">
                <div class="legend-indicator">
                  <span class="legend-dot" style="background:var(--status-pending);"></span>
                  <span>Pending Action</span>
                </div>
                <strong id="labelPendingPct">0 (0%)</strong>
              </div>
              <div class="legend-row">
                <div class="legend-indicator">
                  <span class="legend-dot" style="background:var(--glow-green);"></span>
                  <span>Approved</span>
                </div>
                <strong id="labelApprovedPct" style="color: var(--glow-green);">0 (0%)</strong>
              </div>
              <div class="legend-row">
                <div class="legend-indicator">
                  <span class="legend-dot" style="background:var(--status-declined);"></span>
                  <span>Declined</span>
                </div>
                <strong id="labelDeclinedPct">0 (0%)</strong>
              </div>
            </div>
          </div>

          <div class="diagram-panel">
            <div class="diagram-panel-header">
              <span>Leave Category Breakdown</span>
              <span style="font-size:11px; color:var(--text-muted);">Volume</span>
            </div>
            <div id="categoryMetersContainer">
              <div style="color:var(--text-muted); font-size:12px; text-align:center; padding:12px;">Querying leave types...</div>
            </div>
          </div>
        </div>

        <div class="diagram-panel">
          <div class="diagram-panel-header">
            <span>Recent Activity Stream</span>
            <button type="button" class="btn-sm" style="background:var(--input-bg); border:1px solid var(--border-color); color:var(--glow-green);" onclick="loadDashboardAnalytics()">Refresh</button>
          </div>
          <div id="recentFeedContainer">
            <div style="color:var(--text-muted); font-size:12px; text-align:center; padding:12px;">Querying activity...</div>
          </div>
        </div>

      </div>
      <div class="footer-brand">&copy; 2026 Omn1 Technologies · Internal HR Web Portal</div>
    </div>
  </div>

  <!-- 2. CREATE REQUEST TAB -->
  <div id="createRequestTab" class="tab-content">
    <div class="container">
      <div class="header">
        <h1>Create Leave Request</h1>
        <p>SUBMIT APPLICATION FOR REVIEW</p>
      </div>
      <div class="form-body">
        <div id="alertBox" class="alert"></div>
        <form id="leaveForm" onsubmit="event.preventDefault(); handleSubmit(this);">
          <input type="hidden" id="formSessionToken" name="sessionToken">
          <div class="form-group">
            <label for="formName">Employee Name</label>
            <input type="text" id="formName" name="name" required placeholder="Full Name">
          </div>
          <div class="form-group">
            <label for="formEmail">Work Email Address</label>
            <input type="email" id="formEmail" name="email" required readonly style="opacity:0.7;">
          </div>
          <div class="form-group">
            <label for="leave_type">Leave Type</label>
            <select id="leave_type" name="leave_type" onchange="toggleDoctorNote()" required>
              <option value="Annual Leave">Annual Leave</option>
              <option value="Sick Leave">Sick Leave</option>
              <option value="Family Responsibility">Family Responsibility</option>
              <option value="Unpaid Leave">Unpaid Leave</option>
            </select>
          </div>
          <div class="row">
            <div class="form-group">
              <label for="start_date">First Day of Leave</label>
              <input type="date" id="start_date" name="start_date" onchange="updateBusinessDayPreview()" required>
            </div>
            <div class="form-group">
              <label for="end_date">Last Day of Leave (Inclusive)</label>
              <input type="date" id="end_date" name="end_date" onchange="updateBusinessDayPreview()" required>
            </div>
          </div>
          <div id="businessDayPreview" class="day-preview-banner" style="display:none;"></div>
          <div class="form-group">
            <label for="reason">Reason for Leave</label>
            <textarea name="reason" rows="3" required placeholder="Reason for Leave..."></textarea>
          </div>
          <div class="form-group" id="doc_upload_group" style="display: none;">
            <label for="doc_note">Doctor's Note (Restricted to HR &amp; Approvers only)</label>
            <input type="file" id="doc_note" name="doc_note" accept=".pdf,.png,.jpg,.jpeg">
          </div>
          <button type="submit" id="submitBtn" class="btn">Submit Application</button>
        </form>
      </div>
      <div class="footer-brand">&copy; 2026 Omn1 Technologies · Internal HR Web Portal</div>
    </div>
  </div>

  <!-- 3. MY REQUESTS TAB -->
  <div id="myRequestsTab" class="tab-content">
    <div class="container">
      <div class="header">
        <h1>My Leave Requests</h1>
        <p>TRACK YOUR SUBMISSIONS</p>
      </div>
      <div class="form-body">
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Type</th>
                <th>Dates</th>
                <th>Days</th>
                <th>Reason</th>
                <th>Doc Note</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody id="myRequestsBody">
              <tr><td colspan="7" style="text-align:center;">Loading your requests...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="footer-brand">&copy; 2026 Omn1 Technologies · Internal HR Web Portal</div>
    </div>
  </div>

  <!-- 4. ADMIN PANEL TAB -->
  <div id="adminTab" class="tab-content">
    
    <!-- Add User -->
    <div class="container">
      <div class="header" style="padding: 20px;">
        <h1 style="font-size: 18px;">Manage Team Access &amp; Roles</h1>
        <p>ADD WORKERS OR PROMOTE SENIORS</p>
      </div>
      <div class="form-body">
        <div id="addUserAlert" class="alert"></div>
        <form id="addUserForm" onsubmit="event.preventDefault(); handleAddUser(this);">
          <div class="row">
            <div class="form-group">
              <label>Full Name</label>
              <input type="text" name="newUserFullName" required placeholder="Employee Name">
            </div>
            <div class="form-group">
              <label>Work Email</label>
              <input type="email" name="newUserEmail" required placeholder="name@omn1.com">
            </div>
          </div>
          <div class="row">
            <div class="form-group">
              <label>System Role</label>
              <select name="newUserRole" required>
                <option value="Worker">Normal Worker / Employee</option>
                <option value="Senior">Senior / Approver</option>
              </select>
            </div>
            <div class="form-group">
              <label>Initial Password</label>
              <input type="text" name="newUserPassword" placeholder="Default: Omn1@2026" value="Omn1@2026" required>
            </div>
          </div>
          <button type="submit" id="addUserBtn" class="btn">Add User / Request Senior Role</button>
        </form>
      </div>
    </div>

    <!-- User Management Table -->
    <div class="container">
      <div class="header" style="padding: 20px;">
        <h1 style="font-size: 18px;">Registered Team Members</h1>
        <p>PROMOTE, RESET PASSWORDS, OR REMOVE USERS</p>
      </div>
      <div class="form-body">
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Email Address</th>
                <th>Role &amp; Status</th>
                <th>Balances (A/S/F)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="systemUsersBody">
              <tr><td colspan="5" style="text-align:center;">Loading users...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="footer-brand">&copy; 2026 Omn1 Technologies · Internal HR Web Portal</div>
    </div>

    <!-- Leave Requests Control Panel -->
    <div class="container">
      <div class="header" style="padding: 20px;">
        <h1 style="font-size: 18px;">Leave Approvals</h1>
        <p>ALL EMPLOYEE REQUESTS</p>
      </div>
      <div class="form-body">
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Employee Email</th>
                <th>Type</th>
                <th>Dates</th>
                <th>Days</th>
                <th>Doc Note</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="adminRequestsBody">
              <tr><td colspan="8" style="text-align:center;">Loading all requests...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="footer-brand">&copy; 2026 Omn1 Technologies · Internal HR Web Portal</div>
    </div>

  </div>

  <script>
    let currentUserEmail = "";
    let currentUserName = "";
    let currentSessionToken = "";
    let isApproverUser = false;
    let userHasTotp = false;

    let pendingMfaEmail = "";
    let pendingMfaRole = "Worker";
    let pendingHasTotp = false;
    let pendingAdminResetEmail = "";

    // ========================================================
    // XSS SANITIZATION HELPER
    // ========================================================
    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    // ========================================================
    // 5-MINUTE ROLLING IDLE TIMEOUT & SESSION ERROR HANDLER
    // ========================================================
    let idleTimer = null;
    const IDLE_LIMIT = 5 * 60 * 1000;

    function startSessionTimer() {
      resetSessionTimer();
      ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'].forEach(evt => {
        window.addEventListener(evt, resetSessionTimer);
      });
    }

    function resetSessionTimer() {
      if (!currentUserEmail) return;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(handleIdleTimeout, IDLE_LIMIT);
    }

    function stopSessionTimer() {
      clearTimeout(idleTimer);
      ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'].forEach(evt => {
        window.removeEventListener(evt, resetSessionTimer);
      });
    }

    function handleIdleTimeout() {
      alert("Session Expired: You have been logged out due to 5 minutes of inactivity.");
      logout();
    }

    function handleRpcError(err, fallbackCallback) {
      const msg = String(err && err.message ? err.message : err);
      if (msg.indexOf("SESSION_EXPIRED") !== -1) {
        alert("Your session has expired. Please log in again.");
        logout();
        return;
      }
      if (fallbackCallback) fallbackCallback(msg);
    }

    // ========================================================
    // AUTHENTICATION, MFA & FORGOT PASSWORD FLOWS
    // ========================================================
    function setAuthAlert(msg, isError = false) {
      const alertBox = document.getElementById("authAlert");
      alertBox.className = "alert" + (isError ? " alert-error" : "");
      alertBox.innerText = msg;
      alertBox.style.display = msg ? "block" : "none";
    }

    function toggleAuthMode(mode) {
      setAuthAlert("");
      document.getElementById("mfaStepContainer").style.display = "none";
      document.getElementById("forgotPwdContainer").style.display = "none";
      document.getElementById("standardCredsContainer").style.display = "block";
      document.getElementById("authTabsHeader").style.display = "flex";

      const authBtn = document.getElementById("authSubmitBtn");
      const sendResetBtn = document.getElementById("sendResetCodeBtn");
      const confirmResetBtn = document.getElementById("confirmResetBtn");
      authBtn.disabled = false;
      sendResetBtn.disabled = false;
      sendResetBtn.innerText = "Send Reset Code";
      confirmResetBtn.disabled = false;
      confirmResetBtn.innerText = "Update Password";

      if (mode === 'login') {
        document.getElementById('authTitle').innerText = "Log In to Omn1";
        authBtn.innerText = "Send Verification Code";
        document.getElementById('tabLogin').classList.add('active');
        document.getElementById('tabRegister').classList.remove('active');
        document.getElementById('registerExtraFields').style.display = "none";
        document.getElementById('forgotPwdTrigger').style.display = "block";
        document.getElementById('authMode').value = "login";
      } else {
        document.getElementById('authTitle').innerText = "Create Account";
        authBtn.innerText = "Register Account";
        document.getElementById('tabRegister').classList.add('active');
        document.getElementById('tabLogin').classList.remove('active');
        document.getElementById('registerExtraFields').style.display = "block";
        document.getElementById('forgotPwdTrigger').style.display = "none";
        document.getElementById('authMode').value = "register";
      }
    }

    function openForgotPassword() {
      setAuthAlert("");
      document.getElementById("authTabsHeader").style.display = "none";
      document.getElementById("standardCredsContainer").style.display = "none";
      document.getElementById("mfaStepContainer").style.display = "none";
      document.getElementById("forgotPwdContainer").style.display = "block";
      document.getElementById("resetConfirmFields").style.display = "none";

      const sendBtn = document.getElementById("sendResetCodeBtn");
      const confirmBtn = document.getElementById("confirmResetBtn");
      sendBtn.disabled = false;
      sendBtn.innerText = "Send Reset Code";
      confirmBtn.disabled = false;
      confirmBtn.innerText = "Update Password";

      document.getElementById("resetOtpInput").value = "";
      document.getElementById("resetNewPwdInput").value = "";
      document.getElementById("authTitle").innerText = "Reset Password";
      document.getElementById("resetEmailInput").value = document.getElementById("authEmail").value.trim();
    }

    function handleSendResetCode() {
      const email = document.getElementById("resetEmailInput").value.trim().toLowerCase();
      const btn = document.getElementById("sendResetCodeBtn");
      if (!email) {
        setAuthAlert("Please enter your work email address.", true);
        return;
      }

      if (typeof google === "undefined" || !google.script || !google.script.run || typeof google.script.run.requestPasswordReset !== "function") {
        setAuthAlert("Backend out of sync: Ensure Code.gs is updated and published as a New Version under Deploy > Manage deployments.", true);
        return;
      }

      btn.disabled = true;
      btn.innerText = "Sending Code...";
      setAuthAlert("");

      google.script.run
        .withSuccessHandler(function(res) {
          btn.disabled = false;
          btn.innerText = "Send Reset Code";
          if (!res) {
            setAuthAlert("No response from server. Please check your Apps Script deployment.", true);
            return;
          }
          setAuthAlert(res.message, !res.success);
          if (res.success) {
            document.getElementById("resetConfirmFields").style.display = "block";
            document.getElementById("resetOtpInput").focus();
          }
        })
        .withFailureHandler(function(err) {
          btn.disabled = false;
          btn.innerText = "Send Reset Code";
          setAuthAlert("Error: " + (err && err.message ? err.message : err), true);
        })
        .requestPasswordReset(email);
    }

    function handleConfirmPasswordReset() {
      const email = document.getElementById("resetEmailInput").value.trim().toLowerCase();
      const otp = document.getElementById("resetOtpInput").value.trim();
      const newPwd = document.getElementById("resetNewPwdInput").value;
      const btn = document.getElementById("confirmResetBtn");

      if (!otp || otp.length !== 6 || newPwd.length < 6) {
        setAuthAlert("Enter the 6-digit code and a new password of at least 6 characters.", true);
        return;
      }

      if (typeof google === "undefined" || !google.script || !google.script.run || typeof google.script.run.confirmPasswordReset !== "function") {
        setAuthAlert("Backend out of sync: Ensure Code.gs is updated and published as a New Version under Deploy > Manage deployments.", true);
        return;
      }

      btn.disabled = true;
      btn.innerText = "Updating Password...";
      setAuthAlert("");

      google.script.run
        .withSuccessHandler(function(res) {
          btn.disabled = false;
          btn.innerText = "Update Password";
          if (res && res.success) {
            toggleAuthMode('login');
            setAuthAlert(res.message, false);
          } else {
            setAuthAlert((res && res.message) || "Password reset failed.", true);
          }
        })
        .withFailureHandler(function(err) {
          btn.disabled = false;
          btn.innerText = "Update Password";
          setAuthAlert("Reset error: " + (err && err.message ? err.message : err), true);
        })
        .confirmPasswordReset(email, otp, newPwd);
    }

    function handleAuthSubmit() {
      const email = document.getElementById("authEmail").value.trim().toLowerCase();
      const password = document.getElementById("authPassword").value;
      const mode = document.getElementById("authMode").value;
      const role = document.getElementById("authRole") ? document.getElementById("authRole").value : "Worker";
      const fullName = document.getElementById("authFullName") ? document.getElementById("authFullName").value.trim() : "";
      const submitBtn = document.getElementById("authSubmitBtn");

      if (!email || !password || (mode === 'register' && !fullName)) {
        setAuthAlert("Please fill in all required credentials.", true);
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerText = "Processing...";
      setAuthAlert("");

      if (mode === 'register') {
        google.script.run
          .withSuccessHandler(function(res) {
            submitBtn.disabled = false;
            submitBtn.innerText = "Register Account";
            if (res && res.success) {
              toggleAuthMode('login');
              setAuthAlert(res.message, false);
            } else {
              setAuthAlert((res && res.message) || "Registration failed.", true);
            }
          })
          .withFailureHandler(function(err) {
            submitBtn.disabled = false;
            submitBtn.innerText = "Register Account";
            setAuthAlert("Registration error: " + (err && err.message ? err.message : err), true);
          })
          .registerUser(email, password, role, fullName);
      } else {
        google.script.run
          .withSuccessHandler(function(res) {
            submitBtn.disabled = false;
            submitBtn.innerText = "Send Verification Code";
            if (res && res.success) {
              pendingMfaEmail = res.email;
              pendingMfaRole = res.role;
              pendingHasTotp = Boolean(res.hasTotpSetup);

              document.getElementById("mfaTargetEmail").innerText = res.email;
              document.getElementById("authTabsHeader").style.display = "none";
              document.getElementById("authTitle").innerText = "Two-Step Verification";
              document.getElementById("standardCredsContainer").style.display = "none";
              document.getElementById("mfaStepContainer").style.display = "block";
              document.getElementById("emailOtpInput").value = "";
              document.getElementById("totpCodeInput").value = "";
              document.getElementById("totpLoginFieldGroup").style.display = pendingHasTotp ? "block" : "none";
              document.getElementById("emailOtpInput").focus();
            } else {
              setAuthAlert((res && res.message) || "Login failed.", true);
            }
          })
          .withFailureHandler(function(err) {
            submitBtn.disabled = false;
            submitBtn.innerText = "Send Verification Code";
            setAuthAlert("Login error: " + (err && err.message ? err.message : err), true);
          })
          .loginUser(email, password, role);
      }
    }

    function verifyMfaSubmission() {
      const emailOtp = document.getElementById("emailOtpInput").value.trim();
      const totpCode = document.getElementById("totpCodeInput").value.trim();
      const verifyBtn = document.getElementById("mfaVerifyBtn");

      if (!emailOtp || emailOtp.length !== 6) {
        setAuthAlert("Enter the full 6-digit email verification code.", true);
        return;
      }
      if (pendingHasTotp && (!totpCode || totpCode.length !== 6)) {
        setAuthAlert("Enter the 6-digit Google Authenticator code.", true);
        return;
      }

      verifyBtn.disabled = true;
      verifyBtn.innerText = "Verifying...";
      setAuthAlert("");

      google.script.run
        .withSuccessHandler(function(res) {
          verifyBtn.disabled = false;
          verifyBtn.innerText = "Confirm & Log In";
          if (res && res.success) {
            currentUserEmail = res.email;
            currentUserName = res.fullName || "";
            currentSessionToken = res.sessionToken;
            isApproverUser = res.isApprover;
            userHasTotp = Boolean(res.hasTotpSetup);

            document.getElementById("authOverlay").style.display = "none";
            document.getElementById("formEmail").value = currentUserEmail;
            document.getElementById("formName").value = currentUserName;
            document.getElementById("formSessionToken").value = currentSessionToken;

            document.getElementById("navAdminTab").style.display = isApproverUser ? "inline-block" : "none";
            document.getElementById("dashScopeControl").style.display = isApproverUser ? "block" : "none";

            switchTab('dashboardTab');
            startSessionTimer();
          } else {
            setAuthAlert((res && res.message) || "Verification failed.", true);
          }
        })
        .withFailureHandler(function(err) {
          verifyBtn.disabled = false;
          verifyBtn.innerText = "Confirm & Log In";
          setAuthAlert("Verification error: " + (err && err.message ? err.message : err), true);
        })
        .verifyLoginMfa(pendingMfaEmail, emailOtp, totpCode, pendingMfaRole);
    }

    function cancelMfa() {
      toggleAuthMode('login');
    }

    function logout() {
      const em = currentUserEmail;
      const tok = currentSessionToken;
      stopSessionTimer();
      currentUserEmail = "";
      currentUserName = "";
      currentSessionToken = "";
      isApproverUser = false;
      pendingMfaEmail = "";

      if (em && tok) {
        google.script.run.logoutUser(em, tok);
      }

      document.getElementById("authOverlay").style.display = "flex";
      document.getElementById("authEmail").value = "";
      document.getElementById("authPassword").value = "";
      document.getElementById("emailOtpInput").value = "";
      document.getElementById("totpCodeInput").value = "";
      toggleAuthMode('login');
    }

    // ========================================================
    // GOOGLE AUTHENTICATOR (TOTP) SETUP MODAL
    // ========================================================
    function openTotpModal() {
      if (!currentUserEmail || !currentSessionToken) return;
      const modal = document.getElementById("totpModal");
      const alertBox = document.getElementById("totpModalAlert");
      alertBox.style.display = "none";
      document.getElementById("totpSetupVerifyInput").value = "";
      modal.style.display = "flex";

      google.script.run
        .withSuccessHandler(function(res) {
          document.getElementById("totpQrImg").src = res.qrCodeUrl;
          document.getElementById("totpSecretText").innerText = res.secret;
          document.getElementById("disableTotpBtn").style.display = res.alreadyEnabled ? "inline-flex" : "none";
        })
        .withFailureHandler(function(err) {
          handleRpcError(err, function(msg) {
            alertBox.className = "alert alert-error";
            alertBox.innerText = msg;
            alertBox.style.display = "block";
          });
        })
        .setupTotpMfa(currentUserEmail, currentSessionToken);
    }

    function closeTotpModal() {
      document.getElementById("totpModal").style.display = "none";
    }

    function submitTotpVerification() {
      const code = document.getElementById("totpSetupVerifyInput").value.trim();
      const btn = document.getElementById("confirmTotpBtn");
      const alertBox = document.getElementById("totpModalAlert");

      if (!code || code.length !== 6) {
        alertBox.className = "alert alert-error";
        alertBox.innerText = "Enter the 6-digit code shown in your Authenticator app.";
        alertBox.style.display = "block";
        return;
      }

      btn.disabled = true;
      btn.innerText = "Verifying...";

      google.script.run
        .withSuccessHandler(function(res) {
          btn.disabled = false;
          btn.innerText = "Verify & Enable 2FA";
          alertBox.className = "alert" + (res.success ? "" : " alert-error");
          alertBox.innerText = res.message;
          alertBox.style.display = "block";
          if (res.success) {
            userHasTotp = true;
            document.getElementById("disableTotpBtn").style.display = "inline-flex";
          }
        })
        .withFailureHandler(function(err) {
          btn.disabled = false;
          btn.innerText = "Verify & Enable 2FA";
          handleRpcError(err, function(msg) {
            alertBox.className = "alert alert-error";
            alertBox.innerText = msg;
            alertBox.style.display = "block";
          });
        })
        .confirmTotpSetup(currentUserEmail, currentSessionToken, code);
    }

    function handleDisableTotp() {
      if (!confirm("Disable Google Authenticator 2FA? Email verification codes will still be required at login.")) return;
      google.script.run
        .withSuccessHandler(function(res) {
          alert(res.message);
          if (res.success) {
            userHasTotp = false;
            closeTotpModal();
          }
        })
        .withFailureHandler(function(err) { handleRpcError(err, alert); })
        .disableTotpMfa(currentUserEmail, currentSessionToken);
    }

    // ========================================================
    // NAVIGATION & LIVE WORKING-DAY CALCULATOR
    // ========================================================
    function switchTab(tabId) {
      document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
      document.querySelectorAll('.nav-links a').forEach(el => el.classList.remove('active'));

      const targetView = document.getElementById(tabId);
      const targetNav = document.getElementById('nav-' + tabId);
      if (targetView) targetView.classList.add('active');
      if (targetNav) targetNav.classList.add('active');

      if (tabId === 'dashboardTab') {
        loadDashboardAnalytics();
      } else if (tabId === 'myRequestsTab') {
        loadMyRequests();
      } else if (tabId === 'adminTab') {
        loadAdminRequests();
        loadSystemUsers();
      }
    }

    function toggleDoctorNote() {
      const type = document.getElementById("leave_type").value;
      document.getElementById("doc_upload_group").style.display = (type === "Sick Leave") ? "block" : "none";
    }

    function updateBusinessDayPreview() {
      const startVal = document.getElementById("start_date").value;
      const endVal = document.getElementById("end_date").value;
      const banner = document.getElementById("businessDayPreview");

      if (!startVal || !endVal) {
        banner.style.display = "none";
        return;
      }

      const sParts = startVal.split("-").map(Number);
      const eParts = endVal.split("-").map(Number);
      const start = new Date(sParts[0], sParts[1] - 1, sParts[2]);
      const end = new Date(eParts[0], eParts[1] - 1, eParts[2]);

      if (end < start) {
        banner.style.display = "block";
        banner.style.borderColor = "var(--status-declined)";
        banner.style.color = "#f87171";
        banner.innerText = "End Date cannot be earlier than Start Date.";
        return;
      }

      let weekdays = 0;
      const cursor = new Date(start.getTime());
      while (cursor <= end) {
        const dow = cursor.getDay();
        if (dow !== 0 && dow !== 6) weekdays++;
        cursor.setDate(cursor.getDate() + 1);
      }

      banner.style.display = "block";
      banner.style.borderColor = "var(--glow-green)";
      banner.style.color = "var(--glow-green)";
      banner.innerText = "Estimated Working Days: " + weekdays + " weekday(s) (public holidays excluded automatically upon submission).";
    }

    // ========================================================
    // FORM SUBMISSION (CLEAN FILE INPUT & SESSION TOKEN)
    // ========================================================
    function handleSubmit(form) {
      const btn = document.getElementById("submitBtn");
      const alertBox = document.getElementById("alertBox");
      document.getElementById("formSessionToken").value = currentSessionToken;
      document.getElementById("formEmail").value = currentUserEmail;

      btn.disabled = true;
      btn.innerText = "Submitting Application...";
      alertBox.style.display = "none";

      google.script.run
        .withSuccessHandler(function(res) {
          btn.disabled = false;
          btn.innerText = "Submit Application";
          alertBox.style.display = "block";
          alertBox.className = "alert" + (res.success ? "" : " alert-error");
          alertBox.innerText = res.message;

          if (res.message && res.message.indexOf("SESSION_EXPIRED") !== -1) {
            logout();
            return;
          }

          if (res.success) {
            form.reset();
            const fileInput = document.getElementById("doc_note");
            if (fileInput) fileInput.value = "";
            document.getElementById("formEmail").value = currentUserEmail;
            document.getElementById("formName").value = currentUserName;
            document.getElementById("formSessionToken").value = currentSessionToken;
            document.getElementById("businessDayPreview").style.display = "none";
            toggleDoctorNote();
          }
        })
        .withFailureHandler(function(err) {
          btn.disabled = false;
          btn.innerText = "Submit Application";
          handleRpcError(err, function(msg) {
            alertBox.style.display = "block";
            alertBox.className = "alert alert-error";
            alertBox.innerText = "An error occurred: " + msg;
          });
        })
        .processLeaveForm(form);
    }

    // ========================================================
    // ADMIN TEAM MANAGEMENT & PASSWORD RESET MODAL
    // ========================================================
    function handleAddUser(form) {
      const btn = document.getElementById("addUserBtn");
      const alertBox = document.getElementById("addUserAlert");
      btn.disabled = true;
      btn.innerText = "Processing...";
      alertBox.style.display = "none";

      const name = form.newUserFullName.value;
      const email = form.newUserEmail.value;
      const role = form.newUserRole.value;
      const pwd = form.newUserPassword.value;

      google.script.run
        .withSuccessHandler(function(res) {
          btn.disabled = false;
          btn.innerText = "Add User / Request Senior Role";
          alertBox.style.display = "block";
          alertBox.className = "alert" + (res.success ? "" : " alert-error");
          alertBox.innerText = res.message;
          if (res.success) {
            form.reset();
            loadSystemUsers();
          }
        })
        .withFailureHandler(function(err) {
          btn.disabled = false;
          btn.innerText = "Add User / Request Senior Role";
          handleRpcError(err, function(msg) {
            alertBox.style.display = "block";
            alertBox.className = "alert alert-error";
            alertBox.innerText = "Error: " + msg;
          });
        })
        .addNewSystemUser(currentUserEmail, currentSessionToken, email, name, role, pwd);
    }

    function loadSystemUsers() {
      const tbody = document.getElementById("systemUsersBody");
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Loading users...</td></tr>';

      google.script.run
        .withSuccessHandler(function(users) {
          if (!users || users.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">No users found.</td></tr>';
            return;
          }
          let html = '';
          users.forEach(u => {
            const safeName = escapeHtml(u.fullName);
            const safeEmail = escapeHtml(u.email);
            const safeRole = escapeHtml(u.role);
            const safeStatus = escapeHtml(u.status);
            const isSelf = u.email === currentUserEmail.toLowerCase();

            let actionsHtml = '';
            if (isSelf) {
              actionsHtml = '<span style="color:var(--text-muted); font-size:11px;">(You)</span>';
            } else {
              if (u.role === "Worker") {
                actionsHtml += `<button type="button" class="btn-sm btn-promote" onclick="handlePromoteUser('${safeEmail}')">Promote</button>`;
              }
              actionsHtml += `<button type="button" class="btn-sm btn-reset" onclick="handleAdminResetPwd('${safeEmail}')">Reset Pwd</button>`;
              actionsHtml += `<button type="button" class="btn-sm btn-delete" onclick="handleDeleteUser('${safeEmail}')">Delete</button>`;
            }

            html += `<tr>
              <td><strong>${safeName}</strong></td>
              <td>${safeEmail}</td>
              <td><span class="badge" style="background:#0e221b; border:1px solid var(--border-color); color:var(--glow-green);">${safeRole} (${safeStatus})</span></td>
              <td>${u.annualBalance}d / ${u.sickBalance}d / ${u.familyBalance}d</td>
              <td>${actionsHtml}</td>
            </tr>`;
          });
          tbody.innerHTML = html;
        })
        .withFailureHandler(function(err) {
          handleRpcError(err, function(msg) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--status-declined);">Error: ' + escapeHtml(msg) + '</td></tr>';
          });
        })
        .getSystemUsers(currentUserEmail, currentSessionToken);
    }

    function handlePromoteUser(targetEmail) {
      if (!confirm("Request promotion of " + targetEmail + " to Senior / Approver? An approval prompt will be sent to the Super Admin.")) return;
      google.script.run
        .withSuccessHandler(function(res) {
          alert(res.message);
          if (res.success) loadSystemUsers();
        })
        .withFailureHandler(function(err) { handleRpcError(err, alert); })
        .promoteUserToSenior(currentUserEmail, currentSessionToken, targetEmail);
    }

    function handleAdminResetPwd(targetEmail) {
      pendingAdminResetEmail = targetEmail;
      document.getElementById("adminResetTargetEmail").innerText = targetEmail;
      document.getElementById("adminResetNewPwd").value = "Omn1@2026";
      const alertBox = document.getElementById("adminResetAlert");
      alertBox.style.display = "none";
      const btn = document.getElementById("adminResetSubmitBtn");
      btn.disabled = false;
      btn.innerText = "Confirm Password Reset";
      document.getElementById("adminResetModal").style.display = "flex";
    }

    function closeAdminResetModal() {
      document.getElementById("adminResetModal").style.display = "none";
      pendingAdminResetEmail = "";
    }

    function submitAdminResetPwd() {
      const newPwd = document.getElementById("adminResetNewPwd").value;
      const btn = document.getElementById("adminResetSubmitBtn");
      const alertBox = document.getElementById("adminResetAlert");

      if (!newPwd || newPwd.length < 6) {
        alertBox.className = "alert alert-error";
        alertBox.innerText = "Temporary password must be at least 6 characters.";
        alertBox.style.display = "block";
        return;
      }

      btn.disabled = true;
      btn.innerText = "Resetting...";
      alertBox.style.display = "none";

      google.script.run
        .withSuccessHandler(function(res) {
          btn.disabled = false;
          btn.innerText = "Confirm Password Reset";
          alertBox.className = "alert" + (res.success ? "" : " alert-error");
          alertBox.innerText = res.message;
          alertBox.style.display = "block";
          if (res.success) {
            setTimeout(closeAdminResetModal, 1200);
          }
        })
        .withFailureHandler(function(err) {
          btn.disabled = false;
          btn.innerText = "Confirm Password Reset";
          handleRpcError(err, function(msg) {
            alertBox.className = "alert alert-error";
            alertBox.innerText = msg;
            alertBox.style.display = "block";
          });
        })
        .adminResetUserPassword(currentUserEmail, currentSessionToken, pendingAdminResetEmail, newPwd);
    }

    function handleDeleteUser(userEmail) {
      if (confirm("Are you sure you want to permanently delete user: " + userEmail + "? This will revoke their access completely.")) {
        google.script.run
          .withSuccessHandler(function(res) {
            alert(res.message);
            if (res.success) loadSystemUsers();
          })
          .withFailureHandler(function(err) { handleRpcError(err, alert); })
          .deleteSystemUser(currentUserEmail, currentSessionToken, userEmail);
      }
    }

    // ========================================================
    // ANALYTICS DASHBOARD & TABLES (XSS-ESCAPED)
    // ========================================================
    function loadDashboardAnalytics() {
      if (!currentUserEmail || !currentSessionToken) return;
      const scopeSelect = document.getElementById("dashScopeSelect");
      const scope = (isApproverUser && scopeSelect) ? scopeSelect.value : "my";

      google.script.run
        .withSuccessHandler(function(payload) {
          if (payload && payload.balances) {
            document.getElementById("balAnnual").innerText = payload.balances["Annual Leave"] ?? 0;
            document.getElementById("balSick").innerText = payload.balances["Sick Leave"] ?? 0;
            document.getElementById("balFamily").innerText = payload.balances["Family Responsibility"] ?? 0;
          }
          renderDiagrams(payload ? payload.requests : []);
        })
        .withFailureHandler(function(err) { handleRpcError(err); })
        .getDashboardData(currentUserEmail, currentSessionToken, scope);
    }

    function renderDiagrams(data) {
      const requests = Array.isArray(data) ? data : [];
      const total = requests.length;

      let pending = 0, approved = 0, declined = 0;
      const categories = { "Annual Leave": 0, "Sick Leave": 0, "Family Responsibility": 0, "Unpaid Leave": 0 };

      requests.forEach(r => {
        const status = (r.status || "").toUpperCase();
        if (status === 'APPROVED') approved++;
        else if (status === 'DECLINED') declined++;
        else pending++;

        const type = r.type || "Annual Leave";
        categories[type] = (categories[type] || 0) + 1;
      });

      document.getElementById("metricTotal").innerText = total;
      document.getElementById("metricPending").innerText = pending;
      document.getElementById("metricApproved").innerText = approved;
      document.getElementById("metricDeclined").innerText = declined;

      const pPending = total ? ((pending / total) * 100) : 0;
      const pApproved = total ? ((approved / total) * 100) : 0;
      const pDeclined = total ? ((declined / total) * 100) : 0;

      document.getElementById("barPending").style.width = pPending + "%";
      document.getElementById("barApproved").style.width = pApproved + "%";
      document.getElementById("barDeclined").style.width = pDeclined + "%";

      document.getElementById("labelPendingPct").innerText = `${pending} (${Math.round(pPending)}%)`;
      document.getElementById("labelApprovedPct").innerText = `${approved} (${Math.round(pApproved)}%)`;
      document.getElementById("labelDeclinedPct").innerText = `${declined} (${Math.round(pDeclined)}%)`;

      const catList = document.getElementById("categoryMetersContainer");
      let catHtml = '';
      for (const [catName, count] of Object.entries(categories)) {
        const pct = total ? Math.round((count / total) * 100) : 0;
        catHtml += `
          <div class="cat-bar-item">
            <div class="cat-bar-meta">
              <span style="color:#ffffff; font-weight:500;">${escapeHtml(catName)}</span>
              <span style="color:var(--text-muted);">${count} requests (${pct}%)</span>
            </div>
            <div class="cat-progress-track">
              <div class="cat-progress-fill" style="width: ${pct}%;"></div>
            </div>
          </div>
        `;
      }
      catList.innerHTML = catHtml;

      const recentContainer = document.getElementById("recentFeedContainer");
      const recentItems = requests.slice(0, 5);
      if (recentItems.length === 0) {
        recentContainer.innerHTML = '<div style="color:var(--text-muted); font-size:12px; text-align:center; padding:12px;">No activity logged yet.</div>';
      } else {
        let feedHtml = '';
        recentItems.forEach(item => {
          const safeStatus = escapeHtml(item.status);
          feedHtml += `
            <div class="recent-list-item">
              <div>
                <strong style="color:#ffffff;">${escapeHtml(item.type)}</strong>
                <div style="color:var(--text-muted); font-size:11px;">${escapeHtml(item.startDate)} &rarr; ${escapeHtml(item.endDate)} (${item.days || 0}d)</div>
              </div>
              <span class="badge badge-${safeStatus}">${safeStatus}</span>
            </div>
          `;
        });
        recentContainer.innerHTML = feedHtml;
      }
    }

    function loadMyRequests() {
      const tbody = document.getElementById("myRequestsBody");
      if (!tbody || !currentUserEmail) return;

      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">Loading your requests...</td></tr>';

      google.script.run
        .withSuccessHandler(function(data) {
          if (!data || !Array.isArray(data) || data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">No leave requests found for ' + escapeHtml(currentUserEmail) + '.</td></tr>';
            return;
          }
          let html = '';
          data.forEach(function(req) {
            const hasDoc = req.docNote && req.docNote !== 'N/A' && req.docNote.indexOf('http') === 0;
            const docLink = hasDoc ? `<a href="${escapeHtml(req.docNote)}" target="_blank" style="color:var(--glow-green); font-weight:600;">View Note</a>` : '<span style="color:var(--text-muted);">N/A</span>';
            const safeStatus = escapeHtml(req.status || 'PENDING');

            html += `<tr>
              <td><strong>${escapeHtml(req.id || '-')}</strong></td>
              <td>${escapeHtml(req.type || '-')}</td>
              <td>${escapeHtml(req.startDate || '')} &rarr; ${escapeHtml(req.endDate || '')}</td>
              <td>${req.days || 0}d</td>
              <td>${escapeHtml(req.reason || '-')}</td>
              <td>${docLink}</td>
              <td><span class="badge badge-${safeStatus}">${safeStatus}</span></td>
            </tr>`;
          });
          tbody.innerHTML = html;
        })
        .withFailureHandler(function(err) {
          handleRpcError(err, function(msg) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:var(--status-declined);">Error: ' + escapeHtml(msg) + '</td></tr>';
          });
        })
        .getEmployeeRequests(currentUserEmail, currentSessionToken);
    }

    function loadAdminRequests() {
      const tbody = document.getElementById("adminRequestsBody");
      if (!tbody || !currentUserEmail) return;

      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">Loading all employee requests...</td></tr>';

      google.script.run
        .withSuccessHandler(function(data) {
          if (!data || !Array.isArray(data) || data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; color:var(--text-muted);">No leave applications found.</td></tr>';
            return;
          }
          let html = '';
          const currentEmailClean = String(currentUserEmail || "").trim().toLowerCase();

          data.forEach(function(req) {
            const reqEmail = String(req.email || "").trim().toLowerCase();
            const hasDoc = req.docNote && req.docNote !== 'N/A' && req.docNote.indexOf('http') === 0;
            const docLink = hasDoc ? `<a href="${escapeHtml(req.docNote)}" target="_blank" style="color:var(--glow-green); font-weight:600;">View</a>` : '<span style="color:var(--text-muted);">N/A</span>';
            const safeStatus = escapeHtml(req.status || 'PENDING');
            const safeId = escapeHtml(req.id || '-');

            let actions = '<span style="color:var(--text-muted);">-</span>';
            if (req.status === 'PENDING') {
              if (reqEmail === currentEmailClean) {
                actions = `<span class="badge badge-self">Self-Request (Awaiting Peer)</span>`;
              } else {
                actions = `
                  <button type="button" class="btn-sm btn-approve" onclick="adminAction('${safeId}', 'APPROVED')">Approve</button>
                  <button type="button" class="btn-sm btn-decline" onclick="adminAction('${safeId}', 'DECLINED')">Decline</button>
                `;
              }
            }

            html += `<tr>
              <td><strong>${safeId}</strong></td>
              <td>${escapeHtml(req.email || '-')}</td>
              <td>${escapeHtml(req.type || '-')}</td>
              <td>${escapeHtml(req.startDate || '')} &rarr; ${escapeHtml(req.endDate || '')}</td>
              <td>${req.days || 0}d</td>
              <td>${docLink}</td>
              <td><span class="badge badge-${safeStatus}">${safeStatus}</span></td>
              <td>${actions}</td>
            </tr>`;
          });
          tbody.innerHTML = html;
        })
        .withFailureHandler(function(err) {
          handleRpcError(err, function(msg) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; color:var(--status-declined);">Error: ' + escapeHtml(msg) + '</td></tr>';
          });
        })
        .getAllRequests(currentUserEmail, currentSessionToken);
    }

    function adminAction(reqId, status) {
      if (confirm(`Are you sure you want to mark ${reqId} as ${status}?`)) {
        google.script.run
          .withSuccessHandler(function(res) {
            alert(res.message);
            loadAdminRequests();
          })
          .withFailureHandler(function(err) { handleRpcError(err, alert); })
          .updateRequestStatus(reqId, status, currentUserEmail, currentSessionToken);
      }
    }
  </script>
</body>
</html>