
// ========================================================
// GLOBAL CONFIGURATION
// ========================================================
const SUPER_ADMIN_EMAIL = "mfanafuthi@omn1.com"; // <-- REPLACE WITH YOUR EXACT EMAIL ADDRESS

const DEFAULT_BALANCES = {
  "Annual Leave": 15,
  "Sick Leave": 10,
  "Family Responsibility": 3
};

const SESSION_TIMEOUT_MS = 5 * 60 * 1000;              // 5 minutes rolling idle timeout
const OTP_EXPIRY_MS = 10 * 60 * 1000;                  // 10 minutes
const EMAIL_TOKEN_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000; // 7 days for email action links

// ========================================================
// WEB APP ENTRY & SIGNED GET ROUTING
// ========================================================
function doGet(e) {
  if (e && e.parameter && e.parameter.token) {
    return handleSignedEmailToken(String(e.parameter.token).trim());
  }

  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Omn1 — Leave Application Portal')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ========================================================
// SYSTEM AUTH SHEET DATABASE (SCALABLE USER & BALANCE STORE)
// ========================================================
function getOrInitAuthSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName("System_Auth");
  if (!sheet) {
    sheet = ss.insertSheet("System_Auth");
    sheet.appendRow([
      "Email",          // Col 1 (idx 0)
      "Full Name",      // Col 2 (idx 1)
      "Password Hash",  // Col 3 (idx 2)
      "Role",           // Col 4 (idx 3) - Worker | Senior | Admin
      "Status",         // Col 5 (idx 4) - Active | Pending_Approval
      "TOTP Secret",    // Col 6 (idx 5)
      "Annual Balance", // Col 7 (idx 6)
      "Sick Balance",   // Col 8 (idx 7)
      "Family Balance", // Col 9 (idx 8)
      "Created At"      // Col 10 (idx 9)
    ]);
    sheet.setFrozenRows(1);
    try { sheet.hideSheet(); } catch (e) {}
  }
  return sheet;
}

function getUserRecord(email) {
  email = String(email || "").trim().toLowerCase();
  if (!email) return null;
  const sheet = getOrInitAuthSheet();
  const lastRow = sheet.getLastRow();

  if (lastRow > 1) {
    const data = sheet.getRange(2, 1, lastRow - 1, 10).getValues();
    for (let i = 0; i < data.length; i++) {
      if (String(data[i][0] || "").trim().toLowerCase() === email) {
        return {
          rowIndex: i + 2,
          email: email,
          fullName: String(data[i][1] || ""),
          passwordHash: String(data[i][2] || ""),
          role: String(data[i][3] || "Worker"),
          status: String(data[i][4] || "Active"),
          totpSecret: String(data[i][5] || ""),
          balances: {
            "Annual Leave": Number(data[i][6] !== "" ? data[i][6] : DEFAULT_BALANCES["Annual Leave"]),
            "Sick Leave": Number(data[i][7] !== "" ? data[i][7] : DEFAULT_BALANCES["Sick Leave"]),
            "Family Responsibility": Number(data[i][8] !== "" ? data[i][8] : DEFAULT_BALANCES["Family Responsibility"])
          }
        };
      }
    }
  }

  // Auto-migrate legacy PropertiesService user record if present
  const props = PropertiesService.getScriptProperties();
  const legacyHash = props.getProperty("pwd_" + email);
  if (legacyHash) {
    const legacyRole = props.getProperty("role_" + email) || "Worker";
    const legacyTotp = props.getProperty("totp_secret_" + email) || "";
    const normRole = (legacyRole === "Admin" || legacyRole === "Senior") ? "Senior" : "Worker";
    let status = "Active";
    let fullName = email.split("@")[0];

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (normRole === "Senior") {
      const appSheet = ss.getSheetByName("Approvers");
      if (appSheet && appSheet.getLastRow() > 1) {
        const appRows = appSheet.getDataRange().getValues();
        for (let i = 1; i < appRows.length; i++) {
          if (String(appRows[i][2]).trim().toLowerCase() === email) {
            fullName = String(appRows[i][0] || fullName);
            status = String(appRows[i][3] || "Active");
            break;
          }
        }
      }
    } else {
      const empSheet = ss.getSheetByName("Employees");
      if (empSheet && empSheet.getLastRow() > 1) {
        const empRows = empSheet.getDataRange().getValues();
        for (let i = 1; i < empRows.length; i++) {
          if (String(empRows[i][1]).trim().toLowerCase() === email) {
            fullName = String(empRows[i][0] || fullName);
            status = String(empRows[i][2] || "Active");
            break;
          }
        }
      }
    }

    const createdAt = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss");
    sheet.appendRow([
      email,
      fullName,
      legacyHash,
      normRole,
      status,
      legacyTotp,
      DEFAULT_BALANCES["Annual Leave"],
      DEFAULT_BALANCES["Sick Leave"],
      DEFAULT_BALANCES["Family Responsibility"],
      createdAt
    ]);
    SpreadsheetApp.flush();
    return getUserRecord(email);
  }

  return null;
}

function syncDirectorySheets(email, fullName, role, status) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  email = String(email).trim().toLowerCase();

  if (role === "Admin" || role === "Senior") {
    const appSheet = ss.getSheetByName("Approvers") || ss.insertSheet("Approvers");
    if (appSheet.getLastRow() === 0) {
      appSheet.appendRow(["Full Name", "Department", "Email", "Status"]);
    }
    const appData = appSheet.getDataRange().getValues();
    let found = false;
    for (let i = 1; i < appData.length; i++) {
      if (String(appData[i][2]).trim().toLowerCase() === email) {
        appSheet.getRange(i + 1, 1).setValue(fullName);
        appSheet.getRange(i + 1, 4).setValue(status);
        found = true;
        break;
      }
    }
    if (!found) {
      appSheet.appendRow([fullName, "Management", email, status]);
    }
  } else {
    const empSheet = ss.getSheetByName("Employees") || ss.insertSheet("Employees");
    if (empSheet.getLastRow() === 0) {
      empSheet.appendRow(["Full Name", "Email", "Status"]);
    }
    const empData = empSheet.getDataRange().getValues();
    let found = false;
    for (let i = 1; i < empData.length; i++) {
      if (String(empData[i][1]).trim().toLowerCase() === email) {
        empSheet.getRange(i + 1, 1).setValue(fullName);
        empSheet.getRange(i + 1, 3).setValue(status);
        found = true;
        break;
      }
    }
    if (!found) {
      empSheet.appendRow([fullName, email, status]);
    }
  }
}

// ========================================================
// SESSION TOKEN MANAGEMENT (ENFORCED 5-MIN ROLLING TIMEOUT)
// ========================================================
function createSessionToken(email) {
  email = String(email).trim().toLowerCase();
  const props = PropertiesService.getScriptProperties();
  const token = Utilities.getUuid();
  const expiryTime = Date.now() + SESSION_TIMEOUT_MS;

  props.setProperty("sess_token_" + email, token);
  props.setProperty("sess_exp_" + email, expiryTime.toString());

  return { token: token, expiresAt: expiryTime };
}

function validateSessionToken(email, token) {
  email = String(email || "").trim().toLowerCase();
  token = String(token || "").trim();
  const props = PropertiesService.getScriptProperties();
  const storedToken = props.getProperty("sess_token_" + email);
  const storedExp = props.getProperty("sess_exp_" + email);

  if (!email || !token || !storedToken || !storedExp || storedToken !== token) {
    return { valid: false, message: "SESSION_EXPIRED: Invalid or missing session token. Please log in again." };
  }

  const now = Date.now();
  if (now > parseInt(storedExp, 10)) {
    props.deleteProperty("sess_token_" + email);
    props.deleteProperty("sess_exp_" + email);
    return { valid: false, message: "SESSION_EXPIRED: Session timed out due to 5 minutes of inactivity." };
  }

  // Extend rolling session by 5 minutes on valid activity
  const newExpiry = now + SESSION_TIMEOUT_MS;
  props.setProperty("sess_exp_" + email, newExpiry.toString());

  return { valid: true, expiresAt: newExpiry };
}

function logoutUser(email, sessionToken) {
  email = String(email || "").trim().toLowerCase();
  const props = PropertiesService.getScriptProperties();
  const storedToken = props.getProperty("sess_token_" + email);
  if (storedToken && storedToken === sessionToken) {
    props.deleteProperty("sess_token_" + email);
    props.deleteProperty("sess_exp_" + email);
  }
  return { success: true };
}

function requireActiveSession(email, sessionToken) {
  const check = validateSessionToken(email, sessionToken);
  if (!check.valid) {
    throw new Error(check.message);
  }
}

function requireApproverSession(email, sessionToken) {
  requireActiveSession(email, sessionToken);
  if (!checkIsApprover(email)) {
    throw new Error("Unauthorized access. Active Approver privileges required.");
  }
}

// ========================================================
// SIGNED SINGLE-USE CRYPTOGRAPHIC TOKENS FOR EMAIL LINKS
// ========================================================
function createSignedActionToken(payloadObj) {
  const token = Utilities.getUuid() + "-" + Utilities.getUuid();
  const props = PropertiesService.getScriptProperties();
  payloadObj.exp = Date.now() + EMAIL_TOKEN_EXPIRY_MS;
  props.setProperty("act_tok_" + token, JSON.stringify(payloadObj));
  return token;
}

function handleSignedEmailToken(token) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const props = PropertiesService.getScriptProperties();
    const raw = props.getProperty("act_tok_" + token);

    if (!raw) {
      return renderStyledMessage(
        "Link Invalid or Already Used",
        "This authorization link has already been processed or is invalid.",
        "#f59e0b"
      );
    }

    const payload = JSON.parse(raw);
    props.deleteProperty("act_tok_" + token); // Single-use enforcement

    if (Date.now() > Number(payload.exp || 0)) {
      return renderStyledMessage(
        "Link Expired",
        "This email action link has expired. Please log in to the Omn1 Portal to process this request.",
        "#ef4444"
      );
    }

    if (payload.type === "senior_approval") {
      if (payload.siblingToken) props.deleteProperty("act_tok_" + payload.siblingToken);
      return executeSeniorAccountApproval(payload.action, payload.targetEmail);
    }

    if (payload.type === "leave_action") {
      if (payload.siblingToken) props.deleteProperty("act_tok_" + payload.siblingToken);
      return executeLeaveApprovalFromToken(payload.action, payload.requestId, payload.approverEmail);
    }

    return renderStyledMessage("Invalid Action", "Unrecognized authorization request.", "#ef4444");
  } finally {
    lock.releaseLock();
  }
}

// ========================================================
// USER REGISTRATION & ACCOUNT CREATION
// ========================================================
function registerUser(email, password, role, fullName) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    email = String(email || "").trim().toLowerCase();
    fullName = String(fullName || email.split('@')[0]).trim();
    role = (role === "Admin" || role === "Senior") ? "Senior" : "Worker";

    if (!email || !password || password.length < 6) {
      return { success: false, message: "Please provide a valid email and a password of at least 6 characters." };
    }

    const existing = getUserRecord(email);
    if (existing) {
      return { success: false, message: "Account already exists. Please log in or reset your password." };
    }

    const authSheet = getOrInitAuthSheet();
    const hashedPassword = hashPassword(password, email);
    const status = (role === "Senior") ? "Pending_Approval" : "Active";
    const createdAt = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss");

    authSheet.appendRow([
      email,
      fullName,
      hashedPassword,
      role,
      status,
      "",
      DEFAULT_BALANCES["Annual Leave"],
      DEFAULT_BALANCES["Sick Leave"],
      DEFAULT_BALANCES["Family Responsibility"],
      createdAt
    ]);

    syncDirectorySheets(email, fullName, role, status);
    SpreadsheetApp.flush();

    if (role === "Senior") {
      sendSuperAdminApprovalPrompt(fullName, email, role);
      return {
        success: true,
        message: "Account submitted! A senior approval request was sent to the Super Admin for authorization before Admin access is granted."
      };
    }

    return {
      success: true,
      message: "Account created successfully! Please log in."
    };
  } catch (err) {
    return { success: false, message: "Registration failed: " + err.message };
  } finally {
    lock.releaseLock();
  }
}

function addNewSystemUser(adminEmail, sessionToken, newUserEmail, fullName, role, initialPassword) {
  try {
    requireApproverSession(adminEmail, sessionToken);
  } catch (authErr) {
    return { success: false, message: authErr.message };
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    newUserEmail = String(newUserEmail || "").trim().toLowerCase();
    fullName = String(fullName || newUserEmail.split('@')[0]).trim();
    role = (role === "Senior" || role === "Admin") ? "Senior" : "Worker";
    const defaultPassword = String(initialPassword || "Omn1@2026");

    const authSheet = getOrInitAuthSheet();
    const existing = getUserRecord(newUserEmail);

    if (existing) {
      if (role === "Senior" && existing.role === "Worker") {
        authSheet.getRange(existing.rowIndex, 4).setValue("Senior");
        authSheet.getRange(existing.rowIndex, 5).setValue("Pending_Approval");
        syncDirectorySheets(newUserEmail, existing.fullName, "Senior", "Pending_Approval");
        SpreadsheetApp.flush();
        sendSuperAdminApprovalPrompt(existing.fullName, newUserEmail, "Senior");
        return {
          success: true,
          message: "Promotion request logged for " + newUserEmail + ". Super Admin authorization email sent."
        };
      }
      return { success: false, message: "User " + newUserEmail + " already exists in the system." };
    }

    const status = (role === "Senior") ? "Pending_Approval" : "Active";
    const createdAt = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss");

    authSheet.appendRow([
      newUserEmail,
      fullName,
      hashPassword(defaultPassword, newUserEmail),
      role,
      status,
      "",
      DEFAULT_BALANCES["Annual Leave"],
      DEFAULT_BALANCES["Sick Leave"],
      DEFAULT_BALANCES["Family Responsibility"],
      createdAt
    ]);

    syncDirectorySheets(newUserEmail, fullName, role, status);
    SpreadsheetApp.flush();

    if (role === "Senior") {
      sendSuperAdminApprovalPrompt(fullName, newUserEmail, role);
      return {
        success: true,
        message: "Senior request logged. An authorization prompt has been sent to the Super Admin."
      };
    }

    return { success: true, message: "User " + newUserEmail + " successfully added as Worker!" };
  } catch (err) {
    return { success: false, message: "Error adding user: " + err.message };
  } finally {
    lock.releaseLock();
  }
}

// ========================================================
// SUPER ADMIN APPROVAL WORKFLOW (SIGNED TOKENS)
// ========================================================
function sendSuperAdminApprovalPrompt(targetName, targetEmail, role) {
  const scriptUrl = ScriptApp.getService().getUrl();
  const approveToken = createSignedActionToken({
    type: "senior_approval",
    action: "approve_senior",
    targetEmail: targetEmail
  });
  const declineToken = createSignedActionToken({
    type: "senior_approval",
    action: "decline_senior",
    targetEmail: targetEmail,
    siblingToken: approveToken
  });

  const props = PropertiesService.getScriptProperties();
  const approvePayload = JSON.parse(props.getProperty("act_tok_" + approveToken));
  approvePayload.siblingToken = declineToken;
  props.setProperty("act_tok_" + approveToken, JSON.stringify(approvePayload));

  const approveUrl = scriptUrl + "?token=" + encodeURIComponent(approveToken);
  const declineUrl = scriptUrl + "?token=" + encodeURIComponent(declineToken);

  const safeName = escapeHtml(targetName);
  const safeEmail = escapeHtml(targetEmail);
  const safeRole = escapeHtml(role);

  const subject = "[Approval Required] New Senior/Approver Request: " + targetName;
  const htmlBody =
    '<div style="background-color: #091210; padding: 30px 0; font-family: \'Inter\', Arial, sans-serif;">' +
      '<div style="max-width: 600px; margin: 0 auto; background: #111c18; border: 1px solid #23352e; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">' +
        '<div style="background: linear-gradient(135deg, #052e24 0%, #0b4d3c 100%); padding: 25px; text-align: center; border-bottom: 1px solid #23352e;">' +
          '<h1 style="color: #ffffff; font-size: 19px; font-weight: 700; margin: 0 0 4px 0;">Senior Account Approval Requested</h1>' +
          '<p style="color: #10b981; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin: 0; font-weight: 600;">Authorization Required</p>' +
        '</div>' +
        '<div style="padding: 30px; color: #f3f4f6; font-size: 14px; line-height: 1.6;">' +
          '<p style="margin-top: 0; color: #80a396;">Hello Primary Administrator,</p>' +
          '<p>An attempt was made to register or promote a user to a Senior/Approver role in the Omn1 portal. Please review and authorize below:</p>' +
          '<div style="background: #0e221b; border: 1px solid #173b2f; padding: 18px; border-radius: 8px; margin: 20px 0;">' +
            '<p style="margin: 4px 0; color: #ffffff;"><strong>Full Name:</strong> ' + safeName + '</p>' +
            '<p style="margin: 4px 0; color: #ffffff;"><strong>Email Address:</strong> ' + safeEmail + '</p>' +
            '<p style="margin: 4px 0; color: #10b981;"><strong>Target Role:</strong> ' + safeRole + '</p>' +
          '</div>' +
          '<p style="text-align: center; margin: 25px 0 10px 0; font-weight: 600; color: #ffffff;">Select your decision:</p>' +
          '<div style="text-align: center;">' +
            '<a href="' + approveUrl + '" style="background-color: #10b981; color: #000000; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block; margin-right: 12px;">Authorize Senior Account</a>' +
            '<a href="' + declineUrl + '" style="background-color: #ef4444; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block;">Decline &amp; Revoke</a>' +
          '</div>' +
        '</div>' +
        '<div style="text-align: center; padding: 16px; font-size: 11px; color: #80a396; background: #040d0a; border-top: 1px solid #173b2f;">' +
          '&copy; 2026 Omn1 Technologies &middot; Security Authorization System' +
        '</div>' +
      '</div>' +
    '</div>';

  GmailApp.sendEmail(SUPER_ADMIN_EMAIL, subject, "", { htmlBody: htmlBody });
}

function executeSeniorAccountApproval(action, targetEmail) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const authSheet = getOrInitAuthSheet();
  const user = getUserRecord(targetEmail);

  if (!user) {
    return renderStyledMessage("User Not Found", "No record found for " + escapeHtml(targetEmail), "#ef4444");
  }

  if (action === "approve_senior") {
    authSheet.getRange(user.rowIndex, 4).setValue("Senior");
    authSheet.getRange(user.rowIndex, 5).setValue("Active");
    syncDirectorySheets(targetEmail, user.fullName, "Senior", "Active");
    SpreadsheetApp.flush();

    notifyExistingApproversOnNewSenior(user.fullName, targetEmail, "Senior");

    return renderStyledMessage(
      "Senior Authorized",
      "User <strong>" + escapeHtml(targetEmail) + "</strong> has been officially approved and activated as a Senior / Approver.",
      "#10b981"
    );
  } else {
    authSheet.getRange(user.rowIndex, 4).setValue("Worker");
    authSheet.getRange(user.rowIndex, 5).setValue("Active");
    const approversSheet = ss.getSheetByName("Approvers");
    if (approversSheet && approversSheet.getLastRow() > 1) {
      const appData = approversSheet.getDataRange().getValues();
      for (let i = appData.length - 1; i >= 1; i--) {
        if (String(appData[i][2]).trim().toLowerCase() === targetEmail) {
          approversSheet.deleteRow(i + 1);
        }
      }
    }
    syncDirectorySheets(targetEmail, user.fullName, "Worker", "Active");
    SpreadsheetApp.flush();

    return renderStyledMessage(
      "Senior Creation Declined",
      "Senior privilege request for <strong>" + escapeHtml(targetEmail) + "</strong> was declined. Account remains active as a standard Worker.",
      "#ef4444"
    );
  }
}

// ========================================================
// AUTHENTICATION, LOGIN & SELF-SERVICE PASSWORD RESET
// ========================================================
function loginUser(email, password, selectedRole) {
  try {
    email = String(email || "").trim().toLowerCase();
    const user = getUserRecord(email);

    if (!user) {
      return { success: false, message: "No account found for this email. Please register first." };
    }

    const inputHash = hashPassword(password, email);
    if (user.passwordHash !== inputHash) {
      return { success: false, message: "Incorrect password. Please try again." };
    }

    const isApprover = (user.role === "Senior" || user.role === "Admin") && user.status === "Active";
    if (selectedRole === "Admin" && !isApprover) {
      return { success: false, message: "Access denied. Your account is either pending Senior approval or lacks Admin privileges." };
    }

    const hasTotpSetup = Boolean(user.totpSecret);
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiryTime = Date.now() + OTP_EXPIRY_MS;

    const props = PropertiesService.getScriptProperties();
    props.setProperty("email_otp_" + email, otpCode);
    props.setProperty("email_otp_exp_" + email, expiryTime.toString());

    sendOtpEmail(email, otpCode, "Login Verification");

    return {
      success: true,
      requiresMfa: true,
      hasTotpSetup: hasTotpSetup,
      email: email,
      role: selectedRole || (isApprover ? "Admin" : "Worker"),
      isApprover: isApprover,
      message: "Verification code sent to your email."
    };
  } catch (err) {
    return { success: false, message: "Login failed: " + err.message };
  }
}

function verifyLoginMfa(email, otpCode, totpCode, selectedRole) {
  try {
    email = String(email || "").trim().toLowerCase();
    const props = PropertiesService.getScriptProperties();
    const storedOtp = props.getProperty("email_otp_" + email);
    const storedExp = props.getProperty("email_otp_exp_" + email);

    if (!storedOtp || !storedExp) {
      return { success: false, message: "Email verification code expired or not found. Please log in again." };
    }

    if (Date.now() > parseInt(storedExp, 10)) {
      props.deleteProperty("email_otp_" + email);
      props.deleteProperty("email_otp_exp_" + email);
      return { success: false, message: "Code has expired. Please log in again to generate a new code." };
    }

    if (String(otpCode || "").trim() !== storedOtp) {
      return { success: false, message: "Invalid email verification code. Please check your inbox." };
    }

    const user = getUserRecord(email);
    if (!user) {
      return { success: false, message: "Account record not found." };
    }

    if (user.totpSecret) {
      if (!totpCode || !verifyTotpCode(email, totpCode)) {
        return { success: false, message: "Invalid Google Authenticator code. Please try again." };
      }
    }

    props.deleteProperty("email_otp_" + email);
    props.deleteProperty("email_otp_exp_" + email);

    const isApprover = (user.role === "Senior" || user.role === "Admin") && user.status === "Active";
    const sessionData = createSessionToken(email);

    return {
      success: true,
      email: email,
      fullName: user.fullName,
      role: selectedRole,
      isApprover: isApprover,
      hasTotpSetup: Boolean(user.totpSecret),
      sessionToken: sessionData.token,
      expiresAt: sessionData.expiresAt,
      message: "Verification successful!"
    };
  } catch (err) {
    return { success: false, message: "Verification error: " + err.message };
  }
}

function requestPasswordReset(email) {
  try {
    email = String(email || "").trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { success: false, message: "Please enter a valid email address." };
    }

    const user = getUserRecord(email);
    if (!user) {
      return { success: true, message: "If an account exists for " + email + ", a 6-digit password reset code has been sent." };
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiryTime = Date.now() + OTP_EXPIRY_MS;

    const props = PropertiesService.getScriptProperties();
    props.setProperty("pwd_reset_otp_" + email, otpCode);
    props.setProperty("pwd_reset_exp_" + email, expiryTime.toString());

    sendOtpEmail(email, otpCode, "Password Reset");
    return { success: true, message: "Verification code sent to " + email + ". Enter it below with your new password." };
  } catch (err) {
    return { success: false, message: "Error sending reset code: " + err.message };
  }
}

function confirmPasswordReset(email, otpCode, newPassword) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    email = String(email || "").trim().toLowerCase();
    if (!newPassword || newPassword.length < 6) {
      return { success: false, message: "New password must be at least 6 characters long." };
    }

    const props = PropertiesService.getScriptProperties();
    const storedOtp = props.getProperty("pwd_reset_otp_" + email);
    const storedExp = props.getProperty("pwd_reset_exp_" + email);

    if (!storedOtp || !storedExp || Date.now() > parseInt(storedExp, 10)) {
      props.deleteProperty("pwd_reset_otp_" + email);
      props.deleteProperty("pwd_reset_exp_" + email);
      return { success: false, message: "Reset code expired or invalid. Please request a new code." };
    }

    if (String(otpCode || "").trim() !== storedOtp) {
      return { success: false, message: "Incorrect verification code." };
    }

    const user = getUserRecord(email);
    if (!user) {
      return { success: false, message: "Account not found." };
    }

    const newHash = hashPassword(newPassword, email);
    const authSheet = getOrInitAuthSheet();
    authSheet.getRange(user.rowIndex, 3).setValue(newHash);
    SpreadsheetApp.flush();

    // Update legacy property if it existed
    if (props.getProperty("pwd_" + email)) {
      props.setProperty("pwd_" + email, newHash);
    }

    props.deleteProperty("pwd_reset_otp_" + email);
    props.deleteProperty("pwd_reset_exp_" + email);
    props.deleteProperty("sess_token_" + email);
    props.deleteProperty("sess_exp_" + email);

    return { success: true, message: "Password updated successfully! You may now log in." };
  } catch (err) {
    return { success: false, message: "Password reset failed: " + err.message };
  } finally {
    lock.releaseLock();
  }
}

// ========================================================
// TOTP (GOOGLE AUTHENTICATOR) SETUP & VERIFICATION
// ========================================================
function setupTotpMfa(email, sessionToken) {
  requireActiveSession(email, sessionToken);
  email = String(email).trim().toLowerCase();
  const user = getUserRecord(email);
  if (!user) throw new Error("User record not found.");

  const props = PropertiesService.getScriptProperties();
  let pendingSecret = props.getProperty("pending_totp_" + email);
  if (!pendingSecret) {
    pendingSecret = generateRandomBase32Secret(16);
    props.setProperty("pending_totp_" + email, pendingSecret);
  }

  const issuer = "Omn1 Portal";
  const otpauthUrl = "otpauth://totp/" + encodeURIComponent(issuer) + ":" + encodeURIComponent(email) +
    "?secret=" + pendingSecret + "&issuer=" + encodeURIComponent(issuer);
  const qrCodeUrl = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(otpauthUrl);

  return {
    secret: pendingSecret,
    qrCodeUrl: qrCodeUrl,
    alreadyEnabled: Boolean(user.totpSecret)
  };
}

function confirmTotpSetup(email, sessionToken, totpCode) {
  requireActiveSession(email, sessionToken);
  email = String(email).trim().toLowerCase();
  const props = PropertiesService.getScriptProperties();
  const pendingSecret = props.getProperty("pending_totp_" + email);

  if (!pendingSecret) {
    return { success: false, message: "Setup session expired. Please reopen Authenticator Setup." };
  }

  const currentWindow = Math.floor(Date.now() / 1000 / 30);
  let valid = false;
  for (let w = -1; w <= 1; w++) {
    if (calculateTotp(pendingSecret, currentWindow + w) === String(totpCode || "").trim()) {
      valid = true;
      break;
    }
  }

  if (!valid) {
    return { success: false, message: "Invalid 6-digit Authenticator code. Ensure your device time is synced and try again." };
  }

  const user = getUserRecord(email);
  const authSheet = getOrInitAuthSheet();
  authSheet.getRange(user.rowIndex, 6).setValue(pendingSecret);
  SpreadsheetApp.flush();
  props.deleteProperty("pending_totp_" + email);

  return { success: true, message: "Google Authenticator 2FA is now enabled for your account!" };
}

function disableTotpMfa(email, sessionToken) {
  requireActiveSession(email, sessionToken);
  email = String(email).trim().toLowerCase();
  const user = getUserRecord(email);
  if (!user) return { success: false, message: "User not found." };

  const authSheet = getOrInitAuthSheet();
  authSheet.getRange(user.rowIndex, 6).setValue("");
  SpreadsheetApp.flush();

  return { success: true, message: "Google Authenticator 2FA has been disabled. Email OTP remains active." };
}

function verifyTotpCode(email, code) {
  const user = getUserRecord(email);
  if (!user || !user.totpSecret) return false;

  const currentWindow = Math.floor(Date.now() / 1000 / 30);
  for (let errorWindow = -1; errorWindow <= 1; errorWindow++) {
    if (calculateTotp(user.totpSecret, currentWindow + errorWindow) === String(code || "").trim()) {
      return true;
    }
  }
  return false;
}

function generateRandomBase32Secret(length) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let secret = "";
  for (let i = 0; i < length; i++) {
    secret += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return secret;
}

function calculateTotp(secret, timeStep) {
  const keyBytes = base32Decode(secret);
  let timeStepNum = Number(timeStep);
  const timeBytes = [];
  for (let i = 7; i >= 0; i--) {
    timeBytes[i] = timeStepNum & 0xff;
    timeStepNum = Math.floor(timeStepNum / 256);
  }

  const hmac = computeHmacSha1(keyBytes, timeBytes);
  const offset = hmac[hmac.length - 1] & 0xf;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  let otp = (binary % 1000000).toString();
  while (otp.length < 6) {
    otp = "0" + otp;
  }
  return otp;
}

function base32Decode(base32) {
  const base32chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = "";
  for (let i = 0; i < base32.length; i++) {
    const val = base32chars.indexOf(base32.charAt(i).toUpperCase());
    if (val === -1) continue;
    bits += ("00000" + val.toString(2)).slice(-5);
  }
  const bytes = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    bytes.push(parseInt(bits.substr(i, 8), 2));
  }
  return bytes;
}

function computeHmacSha1(keyBytes, messageBytes) {
  const blockSize = 64;
  if (keyBytes.length > blockSize) {
    keyBytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_1, keyBytes);
  }
  while (keyBytes.length < blockSize) {
    keyBytes.push(0);
  }

  const oPad = keyBytes.map(b => b ^ 0x5c);
  const iPad = keyBytes.map(b => b ^ 0x36);

  const innerMsg = iPad.concat(messageBytes);
  const innerHash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_1, innerMsg);
  const outerMsg = oPad.concat(innerHash);

  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_1, outerMsg);
}

// ========================================================
// SYSTEM USER MANAGEMENT (PROMOTE, RESET PWD, DELETE)
// ========================================================
function getSystemUsers(adminEmail, sessionToken) {
  requireApproverSession(adminEmail, sessionToken);

  const authSheet = getOrInitAuthSheet();
  const lastRow = authSheet.getLastRow();
  if (lastRow <= 1) return [];

  const data = authSheet.getRange(2, 1, lastRow - 1, 9).getValues();
  const users = [];

  data.forEach(r => {
    const email = String(r[0] || "").trim().toLowerCase();
    if (email) {
      users.push({
        email: email,
        fullName: String(r[1] || ""),
        role: String(r[3] || "Worker"),
        status: String(r[4] || "Active"),
        annualBalance: Number(r[6] || 0),
        sickBalance: Number(r[7] || 0),
        familyBalance: Number(r[8] || 0)
      });
    }
  });

  return users;
}

function promoteUserToSenior(adminEmail, sessionToken, targetEmail) {
  try {
    requireApproverSession(adminEmail, sessionToken);
  } catch (e) {
    return { success: false, message: e.message };
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    targetEmail = String(targetEmail || "").trim().toLowerCase();
    const user = getUserRecord(targetEmail);
    if (!user) return { success: false, message: "User not found." };
    if (user.role === "Senior" && user.status === "Active") {
      return { success: false, message: "User is already an active Senior / Approver." };
    }

    const authSheet = getOrInitAuthSheet();
    authSheet.getRange(user.rowIndex, 4).setValue("Senior");
    authSheet.getRange(user.rowIndex, 5).setValue("Pending_Approval");
    syncDirectorySheets(targetEmail, user.fullName, "Senior", "Pending_Approval");
    SpreadsheetApp.flush();

    sendSuperAdminApprovalPrompt(user.fullName, targetEmail, "Senior");
    return {
      success: true,
      message: "Promotion request submitted for " + targetEmail + ". Authorization email sent to Super Admin."
    };
  } catch (err) {
    return { success: false, message: "Error promoting user: " + err.message };
  } finally {
    lock.releaseLock();
  }
}

function adminResetUserPassword(adminEmail, sessionToken, targetEmail, newPassword) {
  try {
    requireApproverSession(adminEmail, sessionToken);
  } catch (e) {
    return { success: false, message: e.message };
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    targetEmail = String(targetEmail || "").trim().toLowerCase();
    if (!newPassword || newPassword.length < 6) {
      return { success: false, message: "Temporary password must be at least 6 characters." };
    }

    const user = getUserRecord(targetEmail);
    if (!user) return { success: false, message: "User not found." };

    const newHash = hashPassword(newPassword, targetEmail);
    const authSheet = getOrInitAuthSheet();
    authSheet.getRange(user.rowIndex, 3).setValue(newHash);
    SpreadsheetApp.flush();

    const props = PropertiesService.getScriptProperties();
    if (props.getProperty("pwd_" + targetEmail)) {
      props.setProperty("pwd_" + targetEmail, newHash);
    }
    props.deleteProperty("sess_token_" + targetEmail);
    props.deleteProperty("sess_exp_" + targetEmail);

    return { success: true, message: "Password reset successfully for " + targetEmail + "." };
  } catch (err) {
    return { success: false, message: "Error resetting password: " + err.message };
  } finally {
    lock.releaseLock();
  }
}

function deleteSystemUser(adminEmail, sessionToken, targetEmail) {
  try {
    requireApproverSession(adminEmail, sessionToken);
  } catch (e) {
    return { success: false, message: e.message };
  }

  targetEmail = String(targetEmail || "").trim().toLowerCase();
  adminEmail = String(adminEmail || "").trim().toLowerCase();

  if (targetEmail === adminEmail) {
    return { success: false, message: "You cannot delete your own account." };
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const props = PropertiesService.getScriptProperties();

    props.deleteProperty("pwd_" + targetEmail);
    props.deleteProperty("role_" + targetEmail);
    props.deleteProperty("totp_secret_" + targetEmail);
    props.deleteProperty("email_otp_" + targetEmail);
    props.deleteProperty("email_otp_exp_" + targetEmail);
    props.deleteProperty("sess_token_" + targetEmail);
    props.deleteProperty("sess_exp_" + targetEmail);

    const authSheet = getOrInitAuthSheet();
    const user = getUserRecord(targetEmail);
    if (user) {
      authSheet.deleteRow(user.rowIndex);
    }

    ["Approvers", "Employees"].forEach(sheetName => {
      const sh = ss.getSheetByName(sheetName);
      if (sh && sh.getLastRow() > 1) {
        const emailCol = (sheetName === "Approvers") ? 2 : 1;
        const rows = sh.getDataRange().getValues();
        for (let i = rows.length - 1; i >= 1; i--) {
          if (String(rows[i][emailCol]).trim().toLowerCase() === targetEmail) {
            sh.deleteRow(i + 1);
          }
        }
      }
    });

    SpreadsheetApp.flush();
    return { success: true, message: "User " + targetEmail + " has been permanently deleted from the system." };
  } catch (err) {
    return { success: false, message: "Error deleting user: " + err.message };
  } finally {
    lock.releaseLock();
  }
}

// ========================================================
// WORKING-DAY CALCULATOR (WEEKENDS & SA PUBLIC HOLIDAYS)
// ========================================================
function getSouthAfricanHolidays(year) {
  const fixed = [
    [0, 1],   // New Year's Day
    [2, 21],  // Human Rights Day
    [3, 27],  // Freedom Day
    [4, 1],   // Workers' Day
    [5, 16],  // Youth Day
    [7, 9],   // National Women's Day
    [8, 24],  // Heritage Day
    [11, 16], // Day of Reconciliation
    [11, 25], // Christmas Day
    [11, 26]  // Day of Goodwill
  ];

  const holidaySet = {};
  fixed.forEach(([m, d]) => {
    const dt = new Date(year, m, d);
    const key = Utilities.formatDate(dt, Session.getScriptTimeZone(), "yyyy-MM-dd");
    holidaySet[key] = true;
    if (dt.getDay() === 0) {
      const mon = new Date(year, m, d + 1);
      const monKey = Utilities.formatDate(mon, Session.getScriptTimeZone(), "yyyy-MM-dd");
      holidaySet[monKey] = true;
    }
  });
  return holidaySet;
}

function calculateBusinessDays(startStr, endStr) {
  const startParts = String(startStr).split("-").map(Number);
  const endParts = String(endStr).split("-").map(Number);
  if (startParts.length !== 3 || endParts.length !== 3) return 0;

  const start = new Date(startParts[0], startParts[1] - 1, startParts[2]);
  const end = new Date(endParts[0], endParts[1] - 1, endParts[2]);
  if (isNaN(start.getTime()) || isNaN(end.getTime()) || end < start) return 0;

  const holidaysCache = {};
  let count = 0;
  const cursor = new Date(start.getTime());

  while (cursor <= end) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const yr = cursor.getFullYear();
      if (!holidaysCache[yr]) {
        holidaysCache[yr] = getSouthAfricanHolidays(yr);
      }
      const dateKey = Utilities.formatDate(cursor, Session.getScriptTimeZone(), "yyyy-MM-dd");
      if (!holidaysCache[yr][dateKey]) {
        count++;
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return count;
}

// ========================================================
// LEAVE REQUEST PROCESSING, OVERLAP CHECK & APPROVALS
// ========================================================
function processLeaveForm(formObject) {
  const empEmail = String(formObject.email || "").trim().toLowerCase();
  const sessionToken = String(formObject.sessionToken || "").trim();

  try {
    requireActiveSession(empEmail, sessionToken);
  } catch (authErr) {
    return { success: false, message: authErr.message };
  }

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('Leave_Requests');
    if (!sheet) {
      sheet = ss.insertSheet('Leave_Requests');
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Request ID",
        "Timestamp",
        "Email",
        "Leave Type",
        "Start Date",
        "End Date",
        "Reason",
        "Doctor Note",
        "Status",
        "Working Days"
      ]);
    }

    const empName = String(formObject.name || "").trim();
    const leaveType = String(formObject.leave_type || "Annual Leave");
    const startDate = String(formObject.start_date || "").trim();
    const endDate = String(formObject.end_date || "").trim();
    const reason = String(formObject.reason || "").trim();

    if (!empName || !startDate || !endDate || !reason) {
      return { success: false, message: "Please fill in all required fields." };
    }

    if (endDate < startDate) {
      return { success: false, message: "End Date cannot be earlier than Start Date." };
    }

    const workingDays = calculateBusinessDays(startDate, endDate);
    if (workingDays <= 0) {
      return { success: false, message: "Selected range contains 0 working days (weekends/public holidays only)." };
    }

    // 1. Check for overlapping PENDING or APPROVED requests & tally pending days
    const lastRow = sheet.getLastRow();
    let pendingDaysForType = 0;

    if (lastRow > 1) {
      const existingData = sheet.getRange(2, 1, lastRow - 1, 10).getValues();
      for (let i = 0; i < existingData.length; i++) {
        const rEmail = String(existingData[i][2] || "").trim().toLowerCase();
        const rType = String(existingData[i][3] || "");
        const rStart = formatSheetDate(existingData[i][4]);
        const rEnd = formatSheetDate(existingData[i][5]);
        const rStatus = String(existingData[i][8] || "").toUpperCase();
        const rDays = Number(existingData[i][9] || calculateBusinessDays(rStart, rEnd));

        if (rEmail === empEmail && (rStatus === "PENDING" || rStatus === "APPROVED")) {
          if (startDate <= rEnd && endDate >= rStart) {
            return {
              success: false,
              message: "Date Overlap Detected: You already have a " + rStatus + " request (" + rStart + " to " + rEnd + ") overlapping these dates."
            };
          }
          if (rStatus === "PENDING" && rType === leaveType) {
            pendingDaysForType += rDays;
          }
        }
      }
    }

    // 2. Check available leave balance
    const user = getUserRecord(empEmail);
    if (user && Object.prototype.hasOwnProperty.call(user.balances, leaveType)) {
      const currentBal = user.balances[leaveType];
      const effectiveAvailable = currentBal - pendingDaysForType;
      if (workingDays > effectiveAvailable) {
        return {
          success: false,
          message: "Insufficient " + leaveType + " balance. Requested: " + workingDays + " day(s), Available: " + effectiveAvailable + " day(s) (" + currentBal + " remaining, " + pendingDaysForType + " pending)."
        };
      }
    }

    // 3. Handle Doctor's Note privately (POPIA / GDPR compliant: NO public link sharing)
    const requestId = "LR-" + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyyMMdd-HHmmss");
    const timestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss");

    let docNoteUrl = "N/A";
    if (formObject.doc_note && formObject.doc_note.name) {
      const folder = getOrCreateFolder("Omn1_Doctor_Notes");
      const blob = formObject.doc_note;
      blob.setName(requestId + "_" + blob.getName());
      const file = folder.createFile(blob);

      file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
      const viewers = getActiveApproverEmails();
      if (viewers.indexOf(SUPER_ADMIN_EMAIL.toLowerCase()) === -1) {
        viewers.push(SUPER_ADMIN_EMAIL.toLowerCase());
      }
      viewers.forEach(viewerEmail => {
        if (viewerEmail && viewerEmail !== empEmail) {
          try { file.addViewer(viewerEmail); } catch (e) {}
        }
      });

      docNoteUrl = file.getUrl();
    }

    sheet.appendRow([
      requestId,
      timestamp,
      empEmail,
      leaveType,
      startDate,
      endDate,
      reason,
      docNoteUrl,
      "PENDING",
      workingDays
    ]);

    SpreadsheetApp.flush();

    sendUnderReviewEmail(empEmail, empName, leaveType, startDate, endDate, workingDays);
    notifySeniors(requestId, empName, empEmail, leaveType, startDate, endDate, workingDays, reason, docNoteUrl);

    return {
      success: true,
      message: "Leave application (" + workingDays + " working day" + (workingDays === 1 ? "" : "s") + ") submitted for " + empName + "!"
    };
  } catch (err) {
    return { success: false, message: "Error processing request: " + err.message };
  } finally {
    lock.releaseLock();
  }
}

function getDashboardData(email, sessionToken, scope) {
  requireActiveSession(email, sessionToken);
  const cleanEmail = String(email).trim().toLowerCase();
  const isApprover = checkIsApprover(cleanEmail);
  const user = getUserRecord(cleanEmail);

  const requests = (scope === "all" && isApprover)
    ? fetchRequestsInternal(null)
    : fetchRequestsInternal(cleanEmail);

  return {
    requests: requests,
    balances: user ? user.balances : DEFAULT_BALANCES,
    hasTotpSetup: user ? Boolean(user.totpSecret) : false
  };
}

function getEmployeeRequests(email, sessionToken) {
  requireActiveSession(email, sessionToken);
  return fetchRequestsInternal(String(email).trim().toLowerCase());
}

function getAllRequests(userEmail, sessionToken) {
  requireApproverSession(userEmail, sessionToken);
  return fetchRequestsInternal(null);
}

function fetchRequestsInternal(filterEmail) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Leave_Requests');
  if (!sheet) return [];

  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];

  const numCols = Math.max(10, sheet.getLastColumn());
  const data = sheet.getRange(1, 1, lastRow, numCols).getValues();
  const requests = [];

  for (let i = 1; i < data.length; i++) {
    const rowId = String(data[i][0] || "").trim();
    const rowEmail = String(data[i][2] || "").trim().toLowerCase();
    if (!rowId) continue;

    if (!filterEmail || rowEmail === filterEmail) {
      const sDate = formatSheetDate(data[i][4]);
      const eDate = formatSheetDate(data[i][5]);
      const days = data[i][9] !== "" && data[i][9] !== undefined
        ? Number(data[i][9])
        : calculateBusinessDays(sDate, eDate);

      requests.push({
        id: rowId,
        dateSubmitted: data[i][1] instanceof Date
          ? Utilities.formatDate(data[i][1], Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm")
          : String(data[i][1] || ""),
        email: rowEmail,
        type: String(data[i][3] || ""),
        startDate: sDate,
        endDate: eDate,
        days: days,
        reason: String(data[i][6] || ""),
        docNote: String(data[i][7] || "N/A"),
        status: String(data[i][8] || "PENDING").toUpperCase()
      });
    }
  }
  return requests.reverse();
}

function deductEmployeeLeaveBalance(empEmail, leaveType, days) {
  if (!Object.prototype.hasOwnProperty.call(DEFAULT_BALANCES, leaveType)) return;
  const user = getUserRecord(empEmail);
  if (!user) return;

  const colMap = {
    "Annual Leave": 7,
    "Sick Leave": 8,
    "Family Responsibility": 9
  };
  const targetCol = colMap[leaveType];
  if (!targetCol) return;

  const currentBal = Number(user.balances[leaveType] || 0);
  const updatedBal = Math.max(0, currentBal - Number(days || 0));
  const authSheet = getOrInitAuthSheet();
  authSheet.getRange(user.rowIndex, targetCol).setValue(updatedBal);
}

function updateRequestStatus(requestId, newStatus, adminEmail, sessionToken) {
  try {
    requireApproverSession(adminEmail, sessionToken);
  } catch (e) {
    return { success: false, message: e.message };
  }

  adminEmail = String(adminEmail).trim().toLowerCase();
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName("Leave_Requests");
    const numCols = Math.max(10, sheet.getLastColumn());
    const data = sheet.getRange(1, 1, sheet.getLastRow(), numCols).getValues();

    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === requestId) {
        const applicantEmail = String(data[i][2] || "").trim().toLowerCase();
        const currentStatus = String(data[i][8] || "").toUpperCase();

        if (applicantEmail === adminEmail) {
          return {
            success: false,
            message: "Self-Approval Prohibited: You cannot review your own leave request."
          };
        }

        if (currentStatus !== "PENDING") {
          return {
            success: false,
            message: "This request has already been marked as " + currentStatus + "."
          };
        }

        const leaveType = String(data[i][3] || "");
        const startDate = formatSheetDate(data[i][4]);
        const endDate = formatSheetDate(data[i][5]);
        const workingDays = Number(data[i][9] || calculateBusinessDays(startDate, endDate));

        sheet.getRange(i + 1, 9).setValue(newStatus);
        if (newStatus === "APPROVED") {
          deductEmployeeLeaveBalance(applicantEmail, leaveType, workingDays);
        }
        SpreadsheetApp.flush();

        sendOutcomeEmail(applicantEmail, newStatus, leaveType, startDate, endDate, workingDays);
        return { success: true, message: "Request " + requestId + " updated to " + newStatus + "." };
      }
    }
    return { success: false, message: "Request ID not found." };
  } finally {
    lock.releaseLock();
  }
}

function executeLeaveApprovalFromToken(action, requestId, approverEmail) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Leave_Requests");
  if (!sheet) {
    return renderStyledMessage("Database Error", "Leave_Requests sheet not found.", "#ef4444");
  }

  const numCols = Math.max(10, sheet.getLastColumn());
  const data = sheet.getRange(1, 1, sheet.getLastRow(), numCols).getValues();

  let rowIndex = -1;
  let empEmail = "", leaveType = "", startDate = "", endDate = "", workingDays = 0;

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === requestId) {
      rowIndex = i + 1;
      empEmail = String(data[i][2] || "").trim().toLowerCase();
      leaveType = String(data[i][3] || "");
      startDate = formatSheetDate(data[i][4]);
      endDate = formatSheetDate(data[i][5]);
      workingDays = Number(data[i][9] || calculateBusinessDays(startDate, endDate));
      break;
    }
  }

  if (rowIndex === -1) {
    return renderStyledMessage("Request Not Found", "The requested leave ID could not be located.", "#ef4444");
  }

  if (approverEmail && empEmail === approverEmail.toLowerCase()) {
    return renderStyledMessage(
      "Self-Approval Prohibited",
      "Approvers cannot approve or decline their own leave applications.",
      "#ef4444"
    );
  }

  const currentStatus = String(sheet.getRange(rowIndex, 9).getValue()).toUpperCase();
  if (currentStatus !== "PENDING") {
    return renderStyledMessage(
      "Already Processed",
      "This request has already been recorded as <strong>" + escapeHtml(currentStatus) + "</strong>.",
      "#f59e0b"
    );
  }

  if (action === "approve") {
    sheet.getRange(rowIndex, 9).setValue("APPROVED");
    deductEmployeeLeaveBalance(empEmail, leaveType, workingDays);
    SpreadsheetApp.flush();
    sendOutcomeEmail(empEmail, "APPROVED", leaveType, startDate, endDate, workingDays);
    return renderStyledMessage(
      "Leave Request Approved",
      "Confirmed (" + workingDays + " working day(s)) and deducted from balance. An email update has been sent to the employee.",
      "#10b981"
    );
  } else if (action === "decline") {
    sheet.getRange(rowIndex, 9).setValue("DECLINED");
    SpreadsheetApp.flush();
    sendOutcomeEmail(empEmail, "DECLINED", leaveType, startDate, endDate, workingDays);
    return renderStyledMessage(
      "Leave Request Declined",
      "A notification update has been sent to the employee.",
      "#ef4444"
    );
  }

  return renderStyledMessage("Invalid Action", "Unsupported operation.", "#ef4444");
}

// ========================================================
// XSS-SAFE EMAIL NOTIFICATION HELPERS
// ========================================================
function sendOtpEmail(recipientEmail, otpCode, purposeLabel) {
  const safePurpose = escapeHtml(purposeLabel || "Portal Verification");
  const safeOtp = escapeHtml(otpCode);
  const subject = "Your Omn1 " + (purposeLabel || "Portal Verification") + " Code: " + otpCode;

  const htmlBody =
    '<div style="background-color: #091210; padding: 30px 0; font-family: \'Inter\', Arial, sans-serif;">' +
      '<div style="max-width: 500px; margin: 0 auto; background: #111c18; border: 1px solid #23352e; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">' +
        '<div style="background: linear-gradient(135deg, #052e24 0%, #0b4d3c 100%); padding: 25px; text-align: center; border-bottom: 1px solid #23352e;">' +
          '<h1 style="color: #ffffff; font-size: 19px; font-weight: 700; margin: 0 0 4px 0;">Omn1 ' + safePurpose + '</h1>' +
          '<p style="color: #10b981; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin: 0; font-weight: 600;">Security Code</p>' +
        '</div>' +
        '<div style="padding: 30px; color: #f3f4f6; font-size: 14px; line-height: 1.6; text-align: center;">' +
          '<p style="margin-top: 0; color: #80a396;">Use the one-time code below to verify your identity:</p>' +
          '<div style="background: #0e221b; border: 1px solid #173b2f; padding: 18px; border-radius: 8px; margin: 24px 0;">' +
            '<span style="font-size: 32px; font-weight: 700; letter-spacing: 6px; color: #10b981;">' + safeOtp + '</span>' +
          '</div>' +
          '<p style="font-size: 12px; color: #80a396; margin-bottom: 0;">This code will expire in <strong>10 minutes</strong>. If you did not request this code, please ignore this email.</p>' +
        '</div>' +
        '<div style="text-align: center; padding: 16px; font-size: 11px; color: #80a396; background: #040d0a; border-top: 1px solid #173b2f;">' +
          '&copy; 2026 Omn1 Technologies &middot; Automated Auth System' +
        '</div>' +
      '</div>' +
    '</div>';

  GmailApp.sendEmail(recipientEmail, subject, "", { htmlBody: htmlBody });
}

function sendUnderReviewEmail(empEmail, empName, leaveType, startDate, endDate, workingDays) {
  const subject = "[Received] Your Omn1 Leave Request is Under Review (" + startDate + " to " + endDate + ")";
  const htmlBody =
    '<div style="background-color: #091210; padding: 30px 0; font-family: \'Inter\', Arial, sans-serif;">' +
      '<div style="max-width: 600px; margin: 0 auto; background: #111c18; border: 1px solid #23352e; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">' +
        '<div style="background: linear-gradient(135deg, #052e24 0%, #0b4d3c 100%); padding: 30px; text-align: center; border-bottom: 1px solid #23352e;">' +
          '<h1 style="color: #ffffff; font-size: 20px; font-weight: 700; margin: 0 0 6px 0;">Leave Application Received</h1>' +
          '<p style="color: #10b981; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin: 0; font-weight: 600;">Internal HR Web Portal</p>' +
        '</div>' +
        '<div style="padding: 30px; color: #f3f4f6; font-size: 14px; line-height: 1.6;">' +
          '<p style="margin-top: 0; color: #80a396;">Dear ' + escapeHtml(empName || 'Colleague') + ',</p>' +
          '<div style="background: #0e221b; border-left: 4px solid #f59e0b; padding: 16px; border-radius: 0 8px 8px 0; margin: 20px 0;">' +
            '<p style="margin: 0; font-weight: 700; color: #f59e0b; font-size: 15px;">Status: UNDER REVIEW</p>' +
          '</div>' +
          '<p style="color: #f3f4f6;">We have received your application for <strong>' + escapeHtml(leaveType) + '</strong> from <strong>' + escapeHtml(startDate) + '</strong> to <strong>' + escapeHtml(endDate) + '</strong> (<strong>' + workingDays + ' working day' + (workingDays === 1 ? '' : 's') + '</strong>).</p>' +
          '<p style="color: #f3f4f6;">Your request is currently being reviewed by your management team. You will receive an automated email response once a final decision is made.</p>' +
          '<p style="margin-top: 30px; color: #80a396; font-size: 13px;">Warm regards,<br><strong style="color: #ffffff;">Omn1 HR Management Team</strong></p>' +
        '</div>' +
        '<div style="text-align: center; padding: 20px; font-size: 11px; color: #80a396; background: #040d0a; border-top: 1px solid #173b2f;">' +
          '&copy; 2026 Omn1 Technologies &middot; Internal HR Web Portal' +
        '</div>' +
      '</div>' +
    '</div>';

  GmailApp.sendEmail(empEmail, subject, "", { htmlBody: htmlBody });
}

function notifySeniors(requestId, empName, empEmail, leaveType, startDate, endDate, workingDays, reason, docNoteUrl) {
  const applicantEmailClean = String(empEmail || "").trim().toLowerCase();
  const recipientEmails = getActiveApproverEmails().filter(e => e !== applicantEmailClean);

  if (recipientEmails.length === 0) return;

  const scriptUrl = ScriptApp.getService().getUrl();
  const subject = "[Action Required] Omn1 Leave Request: " + empName + " (" + leaveType + ")";
  const props = PropertiesService.getScriptProperties();

  recipientEmails.forEach(approverEmail => {
    const approveToken = createSignedActionToken({
      type: "leave_action",
      action: "approve",
      requestId: requestId,
      approverEmail: approverEmail
    });
    const declineToken = createSignedActionToken({
      type: "leave_action",
      action: "decline",
      requestId: requestId,
      approverEmail: approverEmail,
      siblingToken: approveToken
    });

    const approvePayload = JSON.parse(props.getProperty("act_tok_" + approveToken));
    approvePayload.siblingToken = declineToken;
    props.setProperty("act_tok_" + approveToken, JSON.stringify(approvePayload));

    const approveUrl = scriptUrl + "?token=" + encodeURIComponent(approveToken);
    const declineUrl = scriptUrl + "?token=" + encodeURIComponent(declineToken);

    const htmlBody =
      '<div style="background-color: #091210; padding: 30px 0; font-family: \'Inter\', Arial, sans-serif;">' +
        '<div style="max-width: 600px; margin: 0 auto; background: #111c18; border: 1px solid #23352e; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">' +
          '<div style="background: linear-gradient(135deg, #052e24 0%, #0b4d3c 100%); padding: 30px; text-align: center; border-bottom: 1px solid #23352e;">' +
            '<h1 style="color: #ffffff; font-size: 20px; font-weight: 700; margin: 0 0 6px 0;">Omn1 Leave Approval Request</h1>' +
            '<p style="color: #10b981; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin: 0; font-weight: 600;">Internal HR Web Portal</p>' +
          '</div>' +
          '<div style="padding: 30px; color: #f3f4f6; font-size: 14px; line-height: 1.6;">' +
            '<p style="margin-top: 0; color: #80a396;">A new leave application has been submitted and requires peer review.</p>' +
            '<table style="width: 100%; border-collapse: collapse; margin: 20px 0; background: #0e221b; border-radius: 8px; overflow: hidden;">' +
              '<tr><td style="padding: 12px 16px; color: #80a396; border-bottom: 1px solid #173b2f; width: 35%;">Request ID</td><td style="padding: 12px 16px; color: #ffffff; font-weight: 600; border-bottom: 1px solid #173b2f;">' + escapeHtml(requestId) + '</td></tr>' +
              '<tr><td style="padding: 12px 16px; color: #80a396; border-bottom: 1px solid #173b2f;">Employee Name</td><td style="padding: 12px 16px; color: #ffffff; font-weight: 600; border-bottom: 1px solid #173b2f;">' + escapeHtml(empName) + '</td></tr>' +
              '<tr><td style="padding: 12px 16px; color: #80a396; border-bottom: 1px solid #173b2f;">Work Email</td><td style="padding: 12px 16px; color: #ffffff; border-bottom: 1px solid #173b2f;">' + escapeHtml(empEmail) + '</td></tr>' +
              '<tr><td style="padding: 12px 16px; color: #80a396; border-bottom: 1px solid #173b2f;">Leave Type</td><td style="padding: 12px 16px; color: #10b981; font-weight: 600; border-bottom: 1px solid #173b2f;">' + escapeHtml(leaveType) + '</td></tr>' +
              '<tr><td style="padding: 12px 16px; color: #80a396; border-bottom: 1px solid #173b2f;">Duration</td><td style="padding: 12px 16px; color: #ffffff; border-bottom: 1px solid #173b2f;">' + escapeHtml(startDate) + ' &rarr; ' + escapeHtml(endDate) + ' (' + workingDays + ' working days)</td></tr>' +
              '<tr><td style="padding: 12px 16px; color: #80a396; border-bottom: 1px solid #173b2f;">Reason</td><td style="padding: 12px 16px; color: #ffffff; border-bottom: 1px solid #173b2f;">' + escapeHtml(reason) + '</td></tr>' +
              '<tr><td style="padding: 12px 16px; color: #80a396;">Doctor\'s Note</td><td style="padding: 12px 16px;">' + (docNoteUrl !== "N/A" ? '<a href="' + escapeHtml(docNoteUrl) + '" target="_blank" style="color: #10b981; font-weight: bold; text-decoration: none;">View Restricted Document &rarr;</a>' : '<span style="color: #80a396;">Not Applicable</span>') + '</td></tr>' +
            '</table>' +
            '<p style="margin: 25px 0 15px 0; text-align: center; font-weight: 600; color: #ffffff;">Please select a single-use action below:</p>' +
            '<div style="text-align: center; margin-bottom: 10px;">' +
              '<a href="' + approveUrl + '" style="background-color: #10b981; color: #000000; padding: 12px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block; margin-right: 12px;">Approve Request</a>' +
              '<a href="' + declineUrl + '" style="background-color: #ef4444; color: #ffffff; padding: 12px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block;">Decline Request</a>' +
            '</div>' +
          '</div>' +
          '<div style="text-align: center; padding: 20px; font-size: 11px; color: #80a396; background: #040d0a; border-top: 1px solid #173b2f;">' +
            '&copy; 2026 Omn1 Technologies &middot; Internal HR Web Portal' +
          '</div>' +
        '</div>' +
      '</div>';

    GmailApp.sendEmail(approverEmail, subject, "", { htmlBody: htmlBody });
  });
}

function notifyExistingApproversOnNewSenior(newSeniorName, newSeniorEmail, role) {
  const cleanNewEmail = String(newSeniorEmail).trim().toLowerCase();
  const recipientEmails = getActiveApproverEmails().filter(e => e !== cleanNewEmail);
  if (recipientEmails.length === 0) return;

  const subject = "[Security Alert] New Senior/Approver Added to Omn1 Portal";
  const htmlBody =
    '<div style="background-color: #091210; padding: 30px 0; font-family: \'Inter\', Arial, sans-serif;">' +
      '<div style="max-width: 600px; margin: 0 auto; background: #111c18; border: 1px solid #23352e; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">' +
        '<div style="background: linear-gradient(135deg, #052e24 0%, #0b4d3c 100%); padding: 25px; text-align: center; border-bottom: 1px solid #23352e;">' +
          '<h1 style="color: #ffffff; font-size: 19px; font-weight: 700; margin: 0 0 4px 0;">Approver Management Update</h1>' +
          '<p style="color: #10b981; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin: 0; font-weight: 600;">System Notification</p>' +
        '</div>' +
        '<div style="padding: 30px; color: #f3f4f6; font-size: 14px; line-height: 1.6;">' +
          '<p style="margin-top: 0; color: #80a396;">Hello Approver,</p>' +
          '<p style="color: #f3f4f6;">A new senior/approver user has been authorized within the Omn1 Leave Application Portal:</p>' +
          '<div style="background: #0e221b; border: 1px solid #173b2f; padding: 18px; border-radius: 8px; margin: 20px 0;">' +
            '<p style="margin: 4px 0; color: #ffffff;"><strong>Full Name:</strong> ' + escapeHtml(newSeniorName) + '</p>' +
            '<p style="margin: 4px 0; color: #ffffff;"><strong>Email:</strong> ' + escapeHtml(newSeniorEmail) + '</p>' +
            '<p style="margin: 4px 0; color: #10b981;"><strong>Role Assigned:</strong> ' + escapeHtml(role) + '</p>' +
          '</div>' +
        '</div>' +
        '<div style="text-align: center; padding: 16px; font-size: 11px; color: #80a396; background: #040d0a; border-top: 1px solid #173b2f;">' +
          '&copy; 2026 Omn1 Technologies &middot; Automated Security System' +
        '</div>' +
      '</div>' +
    '</div>';

  recipientEmails.forEach(email => {
    GmailApp.sendEmail(email, subject, "", { htmlBody: htmlBody });
  });
}

function sendOutcomeEmail(empEmail, status, leaveType, startDate, endDate, workingDays) {
  let subject, statusColor, statusText, messageBody;
  const safeType = escapeHtml(leaveType);
  const safeStart = escapeHtml(startDate);
  const safeEnd = escapeHtml(endDate);

  if (status === "APPROVED") {
    subject = "Leave Application Approved - Omn1 (" + startDate + " to " + endDate + ")";
    statusColor = "#10b981";
    statusText = "APPROVED";
    messageBody = "We are pleased to inform you that your request for <strong>" + safeType + "</strong> from <strong>" + safeStart + "</strong> to <strong>" + safeEnd + "</strong> (" + workingDays + " working day(s)) has been <strong>approved</strong>. Please ensure your handovers are updated so you can fully disconnect and recharge.";
  } else {
    subject = "Update Regarding Your Leave Application - Omn1 (" + startDate + " to " + endDate + ")";
    statusColor = "#ef4444";
    statusText = "DECLINED";
    messageBody = "Thank you for submitting your leave application for <strong>" + safeType + "</strong> (" + safeStart + " to " + safeEnd + "). After reviewing operational priorities and team coverage, we regret to inform you that we are unable to approve this request for the selected dates. Please connect with your manager to discuss alternative dates.";
  }

  const htmlBody =
    '<div style="background-color: #091210; padding: 30px 0; font-family: \'Inter\', Arial, sans-serif;">' +
      '<div style="max-width: 600px; margin: 0 auto; background: #111c18; border: 1px solid #23352e; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">' +
        '<div style="background: linear-gradient(135deg, #052e24 0%, #0b4d3c 100%); padding: 30px; text-align: center; border-bottom: 1px solid #23352e;">' +
          '<h1 style="color: #ffffff; font-size: 20px; font-weight: 700; margin: 0 0 6px 0;">Leave Application Update</h1>' +
          '<p style="color: #10b981; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin: 0; font-weight: 600;">Internal HR Web Portal</p>' +
        '</div>' +
        '<div style="padding: 30px; color: #f3f4f6; font-size: 14px; line-height: 1.6;">' +
          '<p style="margin-top: 0; color: #80a396;">Dear Colleague,</p>' +
          '<div style="background: #0e221b; border-left: 4px solid ' + statusColor + '; padding: 16px; border-radius: 0 8px 8px 0; margin: 20px 0;">' +
            '<p style="margin: 0; font-weight: 700; color: ' + statusColor + '; font-size: 15px;">Status: ' + statusText + '</p>' +
          '</div>' +
          '<p style="color: #f3f4f6;">' + messageBody + '</p>' +
          '<p style="margin-top: 30px; color: #80a396; font-size: 13px;">Warm regards,<br><strong style="color: #ffffff;">Omn1 Senior Leadership Team</strong></p>' +
        '</div>' +
        '<div style="text-align: center; padding: 20px; font-size: 11px; color: #80a396; background: #040d0a; border-top: 1px solid #173b2f;">' +
          '&copy; 2026 Omn1 Technologies &middot; Internal HR Web Portal' +
        '</div>' +
      '</div>' +
    '</div>';

  GmailApp.sendEmail(empEmail, subject, "", { htmlBody: htmlBody });
}

// ========================================================
// UTILITY & GENERAL HELPERS
// ========================================================
function getActiveApproverEmails() {
  const authSheet = getOrInitAuthSheet();
  const lastRow = authSheet.getLastRow();
  const emails = [];
  if (lastRow > 1) {
    const data = authSheet.getRange(2, 1, lastRow - 1, 5).getValues();
    data.forEach(r => {
      const em = String(r[0] || "").trim().toLowerCase();
      const role = String(r[3] || "");
      const status = String(r[4] || "").toUpperCase();
      if (em && (role === "Senior" || role === "Admin") && status === "ACTIVE") {
        emails.push(em);
      }
    });
  }
  return emails;
}

function checkIsApprover(email) {
  if (!email) return false;
  const user = getUserRecord(email);
  return Boolean(user && (user.role === "Senior" || user.role === "Admin") && user.status === "Active");
}

function hashPassword(password, salt) {
  const rawBytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, password + salt);
  return rawBytes.map(byte => ('0' + (byte & 0xFF).toString(16)).slice(-2)).join('');
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatSheetDate(val) {
  if (!val) return "";
  if (val instanceof Date) {
    return Utilities.formatDate(val, Session.getScriptTimeZone(), "yyyy-MM-dd");
  }
  return String(val).trim();
}

function getOrCreateFolder(folderName) {
  const folders = DriveApp.getFoldersByName(folderName);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(folderName);
}

function renderStyledMessage(title, subtitle, color) {
  const html =
    '<!DOCTYPE html><html><head><base target="_top"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">' +
    '<style>body { background-color: #040d0a; color: #f3f4f6; font-family: \'Inter\', sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 20px; box-sizing: border-box; }' +
    '.card { background: #091814; border: 1px solid #173b2f; border-radius: 16px; width: 100%; max-width: 480px; padding: 40px 24px; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.6); }' +
    '.title { color: ' + color + '; font-size: 22px; font-weight: 700; margin-bottom: 12px; }' +
    '.subtitle { color: #80a396; font-size: 14px; line-height: 1.6; margin-bottom: 24px; }' +
    '.brand { font-size: 11px; color: #10b981; font-weight: 700; letter-spacing: 2px; }</style></head>' +
    '<body><div class="card"><div class="title">' + title + '</div><div class="subtitle">' + subtitle + '</div><div class="brand">OMN1 HR PORTAL</div></div></body></html>';
  return HtmlService.createHtmlOutput(html);
}

