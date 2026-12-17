import { supabase } from "../supabase.js";

const ROOT_ID = "repqora-auth-root";

export async function initializeRepqoraAuth() {
  if (document.getElementById(ROOT_ID)) return;

  const root = document.createElement("div");
  root.id = ROOT_ID;

  root.innerHTML = `
    <button class="rq-account-trigger" id="rq-account-open">
      <span class="rq-account-avatar">R</span>
      <span id="rq-account-label">My Account</span>
    </button>

    <div class="rq-account-menu" id="rq-account-menu" hidden>
      <div class="rq-menu-user">
        <strong id="rq-menu-name">REPQORA Member</strong>
        <small id="rq-menu-email"></small>
      </div>
      <button type="button" data-account-page="profile">My Profile</button>
      <button type="button" data-account-page="home">Account Settings</button>
      <button type="button" data-account-page="manage">Manage Account</button>
      <button type="button" data-account-page="privacy">Privacy</button>
      <button type="button" data-account-page="security">Security</button>
      <button type="button" data-account-page="preferences">Preferences</button>
      <div class="rq-menu-divider"></div>
      <button type="button" class="rq-menu-logout" id="rq-menu-logout">Log Out</button>
    </div>

    <div class="rq-auth-overlay" id="rq-auth-overlay" hidden>
      <section class="rq-auth-card" role="dialog" aria-modal="true" aria-labelledby="rq-auth-title">
        <button class="rq-auth-close" id="rq-auth-close" aria-label="Close">×</button>

        <div class="rq-auth-logo">REPQORA</div>
        <div class="rq-auth-eyebrow">PERSONAL WORKSPACE</div>

        <div class="rq-auth-heading">
          <h2 id="rq-auth-title">Welcome back</h2>
          <p id="rq-auth-subtitle">Sign in to access your personal training space.</p>
        </div>

        <div id="rq-auth-content"></div>
        <p class="rq-auth-message" id="rq-auth-message" role="status"></p>
        <p class="rq-auth-footer">REPQORA · YOUR TRAINING, YOUR PROGRESS</p>
      </section>
    </div>
  `;

  document.body.appendChild(root);

  const style = document.createElement("style");
  style.textContent = `
    .rq-account-trigger {
      position: fixed;
      left: 18px;
      bottom: 18px;
      z-index: 9997;
      display: flex;
      align-items: center;
      gap: 10px;
      max-width: min(290px, calc(100vw - 36px));
      padding: 9px 15px 9px 9px;
      border: 1px solid rgba(168,85,247,.35);
      border-radius: 14px;
      background: #171020;
      color: #eee5fa;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      box-shadow: 0 8px 30px #0005;
    }
    .rq-account-avatar {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      flex: 0 0 32px;
      border-radius: 10px;
      background: linear-gradient(135deg,#9333ea,#c084fc);
      color: white;
      font-weight: 800;
    }
    #rq-account-label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .rq-auth-overlay {
      position: fixed;
      inset: 0;
      z-index: 9998;
      display: grid;
      place-items: center;
      padding: 18px;
      background: rgba(5,3,10,.78);
      backdrop-filter: blur(9px);
    }
    .rq-auth-overlay[hidden] { display: none; }
    .rq-auth-card {
      position: relative;
      box-sizing: border-box;
      width: min(100%, 440px);
      max-height: 92vh;
      overflow-y: auto;
      padding: 34px;
      border: 1px solid rgba(192,132,252,.25);
      border-radius: 23px;
      background: linear-gradient(160deg,#1d1428,#110d18 65%);
      color: #f3eafa;
      box-shadow: 0 25px 90px #000b;
      font-family: inherit;
    }
    .rq-auth-close {
      position: absolute;
      top: 17px;
      right: 19px;
      width: 34px;
      height: 34px;
      border: 1px solid #49345d;
      border-radius: 10px;
      background: #21182b;
      color: #ddd;
      font-size: 22px;
      cursor: pointer;
    }
    .rq-auth-logo {
      color: #d8b4fe;
      font-size: 18px;
      font-weight: 900;
      letter-spacing: 4px;
    }
    .rq-auth-eyebrow {
      margin-top: 7px;
      color: #9c83b2;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 2px;
    }
    .rq-auth-heading { margin: 30px 0 22px; }
    .rq-auth-heading h2 {
      margin: 0 0 8px;
      font-size: 25px;
      letter-spacing: -.5px;
    }
    .rq-auth-heading p {
      margin: 0;
      color: #a99bb8;
      font-size: 13px;
      line-height: 1.6;
    }
    .rq-auth-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5px;
      padding: 5px;
      margin-bottom: 20px;
      border: 1px solid #382744;
      border-radius: 12px;
      background: #100b17;
    }
    .rq-auth-tab {
      padding: 10px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: #a99bb8;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .rq-auth-tab.active {
      background: #382044;
      color: #f3eafa;
      font-weight: 700;
    }
    .rq-auth-card label {
      display: block;
      margin: 15px 0 7px;
      color: #d5c6e2;
      font-size: 12px;
      font-weight: 600;
    }
    .rq-auth-card input {
      box-sizing: border-box;
      width: 100%;
      padding: 13px 14px;
      border: 1px solid #453452;
      border-radius: 11px;
      outline: none;
      background: #100c16;
      color: white;
      font: inherit;
      font-size: 14px;
    }
    .rq-auth-card input:focus {
      border-color: #b66af1;
      box-shadow: 0 0 0 3px #a855f722;
    }
    .rq-auth-primary {
      width: 100%;
      margin-top: 22px;
      padding: 14px;
      border: 0;
      border-radius: 11px;
      background: linear-gradient(100deg,#9333ea,#a855f7);
      color: white;
      font: inherit;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
      transition: filter .2s, transform .2s;
    }
    .rq-auth-primary:hover { filter: brightness(1.12); }
    .rq-auth-primary:active { transform: scale(.99); }
    .rq-auth-primary:disabled { opacity: .55; cursor: wait; }
    .rq-auth-link {
      display: block;
      margin: 15px auto 0;
      padding: 5px;
      border: 0;
      background: transparent;
      color: #c084fc;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    .rq-auth-note {
      margin-top: 19px;
      color: #887a96;
      font-size: 11px;
      line-height: 1.6;
      text-align: center;
    }
    .rq-auth-message {
      min-height: 20px;
      margin: 13px 0 0;
      color: #d8b4fe;
      font-size: 12px;
      line-height: 1.6;
      overflow-wrap: anywhere;
    }
    .rq-auth-footer {
      margin: 25px 0 0;
      padding-top: 17px;
      border-top: 1px solid #34253f;
      color: #71647e;
      font-size: 9px;
      letter-spacing: 1.5px;
      text-align: center;
    }
    .rq-auth-userbox {
      padding: 17px;
      border: 1px solid #453452;
      border-radius: 13px;
      background: #100c16;
      overflow-wrap: anywhere;
    }
    .rq-auth-userbox strong {
      display: block;
      margin-bottom: 7px;
      color: #d8b4fe;
      font-size: 11px;
      letter-spacing: 1px;
    }
    .rq-auth-userbox span { font-size: 14px; }
    @media(max-width:480px) {
      .rq-auth-card { padding: 26px 21px; }
    }
  `;

  style.textContent += `
    .rq-auth-card.rq-account-mode {
      width: min(100%, 680px);
      padding: 32px;
    }
    .rq-center-profile {
      text-align: center;
      padding: 12px 0 25px;
    }
    .rq-center-profile h3 {
      margin: 13px 0 4px;
      font-size: 21px;
    }
    .rq-center-profile p {
      margin: 0;
      color: #a99bb8;
      font-size: 13px;
    }
    .rq-big-avatar {
      width: 86px;
      height: 86px;
      margin: 0 auto;
      display: grid;
      place-items: center;
      border-radius: 50%;
      border: 3px solid #a855f7;
      background-color: #382044;
      background-size: cover;
      background-position: center;
      color: white;
      font-size: 30px;
      font-weight: 900;
      box-shadow: 0 0 30px #a855f733;
    }
    .rq-profile-tag {
      display: inline-block;
      margin-top: 12px;
      padding: 5px 10px;
      border-radius: 20px;
      background: #a855f71c;
      color: #d8b4fe;
      font-size: 9px;
      letter-spacing: 1.5px;
      font-weight: 800;
    }
    .rq-settings-list { display: grid; gap: 9px; }
    .rq-settings-item {
      display: flex;
      align-items: center;
      gap: 14px;
      width: 100%;
      padding: 15px;
      border: 1px solid #392947;
      border-radius: 14px;
      background: #171020;
      color: #f3eafa;
      text-align: left;
      cursor: pointer;
      transition: border-color .2s, background .2s, transform .2s;
    }
    .rq-settings-item:hover {
      border-color: #a855f7;
      background: #21152d;
      transform: translateY(-1px);
    }
    .rq-settings-item > span:nth-child(2) { flex: 1; min-width: 0; }
    .rq-settings-item strong, .rq-settings-item small { display: block; }
    .rq-settings-item strong { font-size: 13px; }
    .rq-settings-item small {
      margin-top: 4px;
      color: #9c8daa;
      font-size: 11px;
      line-height: 1.5;
    }
    .rq-settings-icon {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      flex: 0 0 40px;
      border-radius: 12px;
      background: #a855f71c;
      color: #d8b4fe;
      font-size: 21px;
    }
    .rq-settings-arrow { color: #a78bba; font-size: 25px; }
    .rq-back-button {
      margin: 0 0 20px;
      padding: 8px 0;
      border: 0;
      background: transparent;
      color: #c084fc;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    .rq-profile-editor {
      padding: 10px 0 18px;
      text-align: center;
    }
    .rq-upload-label {
      display: block !important;
      width: fit-content;
      margin: 12px auto 8px !important;
      color: #c084fc !important;
      cursor: pointer;
    }
    #rq-avatar-file {
      max-width: 100%;
      padding: 9px;
      font-size: 11px;
    }
    .rq-field-hint {
      display: block;
      margin: 9px 0;
      color: #93839f;
      font-size: 11px;
      line-height: 1.6;
    }
    .rq-auth-card textarea {
      box-sizing: border-box;
      width: 100%;
      padding: 13px 14px;
      border: 1px solid #453452;
      border-radius: 11px;
      outline: none;
      resize: vertical;
      background: #100c16;
      color: white;
      font: inherit;
      font-size: 14px;
    }
    .rq-auth-card textarea:focus { border-color: #b66af1; }
    .rq-settings-panel {
      margin: 12px 0;
      padding: 17px;
      border: 1px solid #453452;
      border-radius: 13px;
      background: #100c16;
    }
    .rq-settings-panel strong, .rq-settings-panel small,
    .rq-panel-label { display: block; }
    .rq-settings-panel strong { color: #f3eafa; font-size: 14px; overflow-wrap: anywhere; }
    .rq-settings-panel small {
      margin-top: 7px;
      color: #9c8daa;
      font-size: 11px;
      line-height: 1.6;
    }
    .rq-panel-label {
      margin-bottom: 8px;
      color: #c084fc;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.2px;
    }
    .rq-user-id { font-size: 11px !important; }
    .rq-switch-row {
      display: flex !important;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 15px !important;
    }
    .rq-switch-row input {
      width: 20px !important;
      height: 20px;
      accent-color: #a855f7;
    }
    .rq-danger-panel { border-color: #713044; margin-top: 25px; }
    .rq-danger-button {
      margin-top: 14px;
      padding: 10px 15px;
      border: 1px solid #8c3854;
      border-radius: 10px;
      background: #451b2b;
      color: #ffd9e3;
      cursor: pointer;
    }
    @media(max-width:480px) {
      .rq-auth-card.rq-account-mode { padding: 25px 18px; }
      .rq-settings-item { padding: 12px; }
    }
  `;  style.textContent += `
    .rq-account-trigger { position: relative; }
    .rq-account-avatar {
      border-radius: 50% !important;
      background-size: cover !important;
      background-position: center !important;
      overflow: hidden;
    }
    .rq-account-avatar.rq-has-photo {
      border: 2px solid #c084fc;
      box-shadow: 0 0 12px #a855f755;
    }
    .rq-account-menu {
      position: fixed;
      top: 76px;
      right: 22px;
      z-index: 10001;
      width: min(280px, calc(100vw - 28px));
      padding: 10px;
      border: 1px solid #493354;
      border-radius: 17px;
      background: #171020;
      box-shadow: 0 18px 55px #0009;
    }
    .rq-account-menu[hidden] { display: none !important; }
    .rq-menu-user {
      padding: 12px 12px 15px;
      border-bottom: 1px solid #392947;
      margin-bottom: 7px;
    }
    .rq-menu-user strong, .rq-menu-user small {
      display: block;
      overflow-wrap: anywhere;
    }
    .rq-menu-user strong { color: #f3eafa; font-size: 14px; }
    .rq-menu-user small { color: #a99bb8; font-size: 11px; margin-top: 5px; }
    .rq-account-menu button {
      display: block;
      width: 100%;
      padding: 11px 12px;
      border: 0;
      border-radius: 9px;
      background: transparent;
      color: #eee3f7;
      text-align: left;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .rq-account-menu button:hover { background: #30203e; color: #d8b4fe; }
    .rq-account-menu .rq-menu-divider {
      height: 1px;
      margin: 7px 3px;
      background: #392947;
    }
    .rq-account-menu button.rq-menu-logout { color: #ff91ad; }
    @media(max-width:480px) {
      .rq-account-menu { top: 68px; right: 12px; }
    }
  `;  style.textContent += `
    .rq-account-trigger {
      display: none !important;
    }
    .topbar-right .avatar {
      cursor: pointer !important;
      border: 0;
      padding: 0;
      outline-offset: 4px;
    }
    .rq-account-menu {
      position: fixed !important;
      top: 76px !important;
      right: 22px !important;
      left: auto !important;
      z-index: 10001 !important;
    }
  `;
  document.head.appendChild(style);

  const overlay = root.querySelector("#rq-auth-overlay");
  const content = root.querySelector("#rq-auth-content");
  const message = root.querySelector("#rq-auth-message");
  const label = root.querySelector("#rq-account-label");
  const title = root.querySelector("#rq-auth-title");
  const subtitle = root.querySelector("#rq-auth-subtitle");
  const trigger = root.querySelector("#rq-account-open");
  const accountAvatar = root.querySelector(".rq-account-avatar");
  const accountMenu = root.querySelector("#rq-account-menu");
  const menuName = root.querySelector("#rq-menu-name");
  const menuEmail = root.querySelector("#rq-menu-email");

  let mode = "login";
  let currentSession = null;

  const params = new URLSearchParams(window.location.search);
  const returnedFromAuth =
    params.has("code") ||
    window.location.hash.includes("access_token=");

  function setMessage(value) {
    message.textContent = value || "";
  }

  function openDialog() {
    overlay.hidden = false;
  }

  function closeDialog() {
    overlay.hidden = true;
  }

  function renderLoggedOut() {
    title.textContent = mode === "signup" ? "Create your account" : "Welcome back";
    subtitle.textContent = mode === "signup"
      ? "Create your personal REPQORA training space."
      : "Sign in to continue your training journey.";

    content.innerHTML = `
      <div class="rq-auth-tabs">
        <button type="button" class="rq-auth-tab ${mode === "login" ? "active" : ""}" data-mode="login">Log In</button>
        <button type="button" class="rq-auth-tab ${mode === "signup" ? "active" : ""}" data-mode="signup">Sign Up</button>
      </div>

      <form id="rq-auth-form">
        <label for="rq-auth-email">Email address</label>
        <input id="rq-auth-email" type="email" autocomplete="email"
          placeholder="you@example.com" required maxlength="254">

        <label for="rq-auth-password">Password</label>
        <input id="rq-auth-password" type="password"
          autocomplete="${mode === "signup" ? "new-password" : "current-password"}"
          placeholder="At least 8 characters" required minlength="8" maxlength="128">

        <button class="rq-auth-primary" type="submit" id="rq-auth-submit">
          ${mode === "signup" ? "Create Account" : "Log In"}
        </button>
      </form>

      <button class="rq-auth-link" id="rq-auth-reset" type="button">
        Forgot your password?
      </button>

      <p class="rq-auth-note">
        Your training workspace and personal information are protected by your account.
      </p>
    `;

    content.querySelectorAll("[data-mode]").forEach(button => {
      button.addEventListener("click", () => {
        mode = button.dataset.mode;
        setMessage("");
        renderLoggedOut();
      });
    });

    content.querySelector("#rq-auth-reset").addEventListener("click", async () => {
      const email = content.querySelector("#rq-auth-email").value.trim();

      if (!email) {
        setMessage("Enter your email address first.");
        return;
      }

      setMessage("Sending password reset email...");

      try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin
        });

        if (error) throw error;
        setMessage("If the address is registered, a reset email will be sent.");
      } catch (error) {
        setMessage(error?.message || "Could not send reset email.");
      }
    });

    content.querySelector("#rq-auth-form").addEventListener("submit", async event => {
      event.preventDefault();

      const email = content.querySelector("#rq-auth-email").value.trim();
      const password = content.querySelector("#rq-auth-password").value;
      const submit = content.querySelector("#rq-auth-submit");

      submit.disabled = true;
      setMessage(mode === "signup" ? "Creating your account..." : "Signing in...");

      try {
        if (mode === "signup") {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: window.location.origin
            }
          });

          if (error) throw error;

          if (data.session) {
            currentSession = data.session;
            updateSession(data.session);
            closeDialog();
            setMessage("");
          } else {
            content.innerHTML = `
              <div class="rq-auth-userbox">
                <strong>CHECK YOUR EMAIL</strong>
                <span>We sent a verification link to:</span>
                <p id="rq-auth-confirm-email"></p>
                <span>Open the email and press Verify. REPQORA will sign you in automatically when you return.</span>
              </div>
              <button class="rq-auth-primary" id="rq-auth-back" type="button">Back to Log In</button>
            `;
            content.querySelector("#rq-auth-confirm-email").textContent = email;
            content.querySelector("#rq-auth-back").addEventListener("click", () => {
              mode = "login";
              setMessage("");
              renderLoggedOut();
            });
            setMessage("Account created. Email verification is required.");
          }
        } else {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
          });

          if (error) throw error;

          currentSession = data.session;
          updateSession(data.session);
          closeDialog();
          setMessage("");
        }
      } catch (error) {
        setMessage(error?.message || "Authentication failed.");
        submit.disabled = false;
      }
    });
  }

  function renderLoggedIn(session, requestedPage = "home") {
    const user = session?.user || {};
    const meta = user.user_metadata || {};
    let activePage = requestedPage;

    title.textContent = "Account Center";
    subtitle.textContent = "Your REPQORA account and preferences.";
    root.querySelector(".rq-auth-card").classList.add("rq-account-mode");

    const safeAvatar = (value) => {
      if (typeof value !== "string") return "";
      try {
        const parsed = new URL(value);
        return parsed.protocol === "https:" ? parsed.href : "";
      } catch {
        return "";
      }
    };

    const pages = {
      home: {
        heading: "Account Center",
        description: "Manage your profile, security and preferences."
      },
      profile: {
        heading: "Edit Profile",
        description: "Your personal REPQORA identity."
      },
      manage: {
        heading: "Manage Account",
        description: "Your account information."
      },
      security: {
        heading: "Security",
        description: "Keep your account protected."
      },
      privacy: {
        heading: "Privacy",
        description: "Manage your profile privacy preferences."
      },
      preferences: {
        heading: "Preferences",
        description: "Your REPQORA experience."
      }
    };

    function renderPage() {
      const page = pages[activePage] || pages.home;
      const avatar = safeAvatar(meta.avatar_url);

      title.textContent = page.heading;
      subtitle.textContent = page.description;

      if (activePage === "home") {
        content.innerHTML = `
          <div class="rq-center-profile">
            <div class="rq-big-avatar" id="rq-home-avatar">R</div>
            <h3 id="rq-home-name"></h3>
            <p id="rq-home-email"></p>
            <span class="rq-profile-tag">REPQORA MEMBER</span>
          </div>

          <div class="rq-settings-list">
            <button type="button" class="rq-settings-item" data-page="profile">
              <span class="rq-settings-icon">◉</span>
              <span><strong>Profile</strong><small>Photo, username, birthday and notes</small></span>
              <span class="rq-settings-arrow">›</span>
            </button>
            <button type="button" class="rq-settings-item" data-page="manage">
              <span class="rq-settings-icon">⌘</span>
              <span><strong>Manage Account</strong><small>Email and account information</small></span>
              <span class="rq-settings-arrow">›</span>
            </button>
            <button type="button" class="rq-settings-item" data-page="security">
              <span class="rq-settings-icon">◇</span>
              <span><strong>Security</strong><small>Password and sign out</small></span>
              <span class="rq-settings-arrow">›</span>
            </button>
            <button type="button" class="rq-settings-item" data-page="privacy">
              <span class="rq-settings-icon">◈</span>
              <span><strong>Privacy</strong><small>Profile visibility preferences</small></span>
              <span class="rq-settings-arrow">›</span>
            </button>
            <button type="button" class="rq-settings-item" data-page="preferences">
              <span class="rq-settings-icon">⚙</span>
              <span><strong>Preferences</strong><small>Language and appearance</small></span>
              <span class="rq-settings-arrow">›</span>
            </button>
          </div>
        `;

        content.querySelector("#rq-home-name").textContent =
          meta.username || meta.display_name || "REPQORA Member";
        content.querySelector("#rq-home-email").textContent = user.email || "";

        const homeAvatar = content.querySelector("#rq-home-avatar");
        if (avatar) {
          homeAvatar.textContent = "";
          homeAvatar.style.backgroundImage = `url("${avatar}")`;
        }
      }

      if (activePage === "profile") {
        content.innerHTML = `
          <button type="button" class="rq-back-button" data-page="home">← Account Center</button>

          <div class="rq-profile-editor">
            <div class="rq-big-avatar" id="rq-edit-avatar">R</div>
            <label class="rq-upload-label" for="rq-avatar-file">Change profile picture</label>
            <input id="rq-avatar-file" type="file" accept="image/png,image/jpeg,image/webp">
            <small class="rq-field-hint">PNG, JPG or WebP · Maximum 3 MB</small>
          </div>

          <form id="rq-profile-form">
            <label for="rq-username">Username</label>
            <input id="rq-username" type="text" maxlength="24"
              placeholder="Choose a username" autocomplete="nickname">

            <label for="rq-display-name">Display name</label>
            <input id="rq-display-name" type="text" maxlength="40"
              placeholder="Your display name">

            <label for="rq-birthday">Birthday</label>
            <input id="rq-birthday" type="date">

            <label for="rq-personal-notes">Personal notes</label>
            <textarea id="rq-personal-notes" rows="4" maxlength="1000"
              placeholder="Write your personal notes..."></textarea>

            <button class="rq-auth-primary" type="submit">Save Changes</button>
          </form>
        `;

        content.querySelector("#rq-username").value = meta.username || "";
        content.querySelector("#rq-display-name").value = meta.display_name || "";
        content.querySelector("#rq-birthday").value = meta.birthday || "";
        content.querySelector("#rq-personal-notes").value = meta.personal_notes || "";

        const editAvatar = content.querySelector("#rq-edit-avatar");
        if (avatar) {
          editAvatar.textContent = "";
          editAvatar.style.backgroundImage = `url("${avatar}")`;
        }

        content.querySelector("#rq-avatar-file").addEventListener("change", async event => {
          const file = event.target.files?.[0];
          if (!file) return;

          const allowed = ["image/jpeg", "image/png", "image/webp"];
          if (!allowed.includes(file.type)) {
            setMessage("Please choose a JPG, PNG or WebP image.");
            event.target.value = "";
            return;
          }

          if (file.size > 3 * 1024 * 1024) {
            setMessage("The image must be smaller than 3 MB.");
            event.target.value = "";
            return;
          }

          try {
            setMessage("Uploading profile picture...");

            const extension = file.type === "image/png" ? "png" :
              file.type === "image/webp" ? "webp" : "jpg";
            const path = `${user.id}/avatar.${extension}`;

            const { error: uploadError } = await supabase.storage
              .from("avatars")
              .upload(path, file, {
                upsert: true,
                contentType: file.type,
                cacheControl: "3600"
              });

            if (uploadError) throw uploadError;

            const { data: publicData } = supabase.storage
              .from("avatars")
              .getPublicUrl(path);

            const avatarUrl = publicData?.publicUrl;
            if (!avatarUrl) throw new Error("Could not retrieve the uploaded image.");

            const { data, error } = await supabase.auth.updateUser({
              data: { avatar_url: avatarUrl }
            });

            if (error) throw error;

            if (data.user && currentSession) {
              currentSession = { ...currentSession, user: data.user };
              updateSession(currentSession);
            }

            setMessage("Profile picture updated.");
          } catch (error) {
            setMessage(error?.message || "Could not upload the picture. Check the avatars Storage bucket and permissions.");
          }
        });
      }

      if (activePage === "manage") {
        content.innerHTML = `
          <button type="button" class="rq-back-button" data-page="home">← Account Center</button>
          <div class="rq-settings-panel">
            <span class="rq-panel-label">EMAIL ADDRESS</span>
            <strong id="rq-manage-email"></strong>
            <small>Your sign-in email address.</small>
          </div>
          <div class="rq-settings-panel">
            <span class="rq-panel-label">ACCOUNT CREATED</span>
            <strong id="rq-created-date"></strong>
          </div>
          <div class="rq-settings-panel">
            <span class="rq-panel-label">USER ID</span>
            <strong class="rq-user-id" id="rq-user-id"></strong>
            <small>Your account identifier.</small>
          </div>
          <p class="rq-field-hint">Email changes and account deletion are not enabled in this version.</p>
        `;

        content.querySelector("#rq-manage-email").textContent = user.email || "Not available";
        content.querySelector("#rq-user-id").textContent = user.id || "";
        const created = user.created_at ? new Date(user.created_at) : null;
        content.querySelector("#rq-created-date").textContent =
          created && !Number.isNaN(created.getTime()) ? created.toLocaleDateString() : "Not available";
      }

      if (activePage === "security") {
        content.innerHTML = `
          <button type="button" class="rq-back-button" data-page="home">← Account Center</button>
          <div class="rq-settings-panel">
            <span class="rq-panel-label">PASSWORD</span>
            <strong>Change your password</strong>
            <small>Choose a new password for your REPQORA account.</small>
          </div>
          <form id="rq-password-form">
            <label for="rq-new-password">New password</label>
            <input id="rq-new-password" type="password" minlength="8"
              maxlength="128" autocomplete="new-password" placeholder="At least 8 characters" required>
            <label for="rq-confirm-password">Confirm new password</label>
            <input id="rq-confirm-password" type="password" minlength="8"
              maxlength="128" autocomplete="new-password" placeholder="Repeat new password" required>
            <button class="rq-auth-primary" type="submit">Update Password</button>
          </form>
          <div class="rq-settings-panel rq-danger-panel">
            <strong>Sign out</strong>
            <small>Sign out of your REPQORA account on this device.</small>
            <button class="rq-danger-button" id="rq-auth-logout" type="button">Log Out</button>
          </div>
        `;
      }

      if (activePage === "privacy") {
        content.innerHTML = `
          <button type="button" class="rq-back-button" data-page="home">← Account Center</button>
          <div class="rq-settings-panel">
            <strong>Profile visibility</strong>
            <small>Your preference will be saved to your account. Public profile and Discover privacy enforcement are not active yet.</small>
            <label class="rq-switch-row">
              <span>Prefer a private profile</span>
              <input id="rq-private-profile" type="checkbox">
            </label>
          </div>
          <div class="rq-settings-panel">
            <strong>Personal information</strong>
            <small>Your birthday and personal notes are account profile information. They are not published by this settings page.</small>
          </div>
        `;

        content.querySelector("#rq-private-profile").checked =
          meta.profile_private !== false;
      }

      if (activePage === "preferences") {
        content.innerHTML = `
          <button type="button" class="rq-back-button" data-page="home">← Account Center</button>
          <div class="rq-settings-panel">
            <strong>Language</strong>
            <small>Use the language selector already available in REPQORA.</small>
          </div>
          <div class="rq-settings-panel">
            <strong>Appearance</strong>
            <small>Use the existing theme settings in REPQORA to change the app appearance.</small>
          </div>
          <p class="rq-field-hint">Your existing app preferences remain unchanged.</p>
        `;
      }
    }

    content.onclick = event => {
      const button = event.target.closest("[data-page]");
      if (!button) return;
      activePage = button.dataset.page;
      setMessage("");
      renderPage();
    };

    content.onsubmit = async event => {
      event.preventDefault();

      if (event.target.id === "rq-profile-form") {
        const username = content.querySelector("#rq-username").value.trim();
        const displayName = content.querySelector("#rq-display-name").value.trim();
        const birthday = content.querySelector("#rq-birthday").value;
        const notes = content.querySelector("#rq-personal-notes").value.trim();

        if (!username || !/^[a-zA-Z0-9_.-]{3,24}$/.test(username)) {
          setMessage("Username must be 3–24 characters: letters, numbers, dots, _ or -.");
          return;
        }

        if (birthday && birthday > new Date().toISOString().slice(0, 10)) {
          setMessage("Birthday cannot be in the future.");
          return;
        }

        try {
          setMessage("Saving profile...");
          const { data, error } = await supabase.auth.updateUser({
            data: {
              username,
              display_name: displayName,
              birthday: birthday || null,
              personal_notes: notes
            }
          });

          if (error) throw error;

          if (data.user && currentSession) {
            currentSession = { ...currentSession, user: data.user };
            updateSession(currentSession);
          }

          setMessage("Profile saved successfully.");
        } catch (error) {
          setMessage(error?.message || "Could not save your profile.");
        }
      }

      if (event.target.id === "rq-password-form") {
        const password = content.querySelector("#rq-new-password").value;
        const confirm = content.querySelector("#rq-confirm-password").value;

        if (password.length < 8) {
          setMessage("Password must contain at least 8 characters.");
          return;
        }

        if (password !== confirm) {
          setMessage("The passwords do not match.");
          return;
        }

        try {
          setMessage("Updating password...");
          const { error } = await supabase.auth.updateUser({ password });
          if (error) throw error;
          renderPage();
          setMessage("Password updated successfully.");
        } catch (error) {
          setMessage(error?.message || "Could not update password.");
        }
      }
    };

    content.onchange = async event => {
      if (event.target.id !== "rq-private-profile") return;

      try {
        setMessage("Saving privacy preference...");
        const { data, error } = await supabase.auth.updateUser({
          data: { profile_private: event.target.checked }
        });
        if (error) throw error;

        if (data.user && currentSession) {
          currentSession = { ...currentSession, user: data.user };
          updateSession(currentSession);
        }
        activePage = "privacy";
        renderPage();
        setMessage("Preference saved. Public privacy enforcement is not active yet.");
      } catch (error) {
        setMessage(error?.message || "Could not save this preference.");
      }
    };

    content.addEventListener("click", async event => {
      if (event.target.closest("#rq-auth-logout")) {
        const button = content.querySelector("#rq-auth-logout");
        button.disabled = true;
        setMessage("Signing out...");

        const { error } = await supabase.auth.signOut();

        if (error) {
          setMessage(error.message);
          button.disabled = false;
        } else {
          mode = "login";
          closeDialog();
          setMessage("");
        }
      }
    });

    renderPage();
  }
  function updateSession(session) {
    currentSession = session;

    const user = session?.user || null;
    const meta = user?.user_metadata || {};
    const avatarUrl = typeof meta.avatar_url === "string" &&
      meta.avatar_url.startsWith("https://") ? meta.avatar_url : "";

    label.textContent = user?.email || "My Account";
    menuName.textContent = meta.display_name || meta.username || "REPQORA Member";
    menuEmail.textContent = user?.email || "";

    accountAvatar.textContent = avatarUrl ? "" : "R";
    accountAvatar.style.backgroundImage = avatarUrl ? `url("${avatarUrl}")` : "";
    accountAvatar.classList.toggle("rq-has-photo", Boolean(avatarUrl));
    const headerAvatar = document.querySelector(".topbar-right .avatar");
    if (headerAvatar) {
      headerAvatar.textContent = avatarUrl ? "" : "R";
      headerAvatar.style.backgroundImage = avatarUrl ? `url("${avatarUrl}")` : "";
      headerAvatar.style.backgroundSize = "cover";
      headerAvatar.style.backgroundPosition = "center";
      headerAvatar.classList.toggle("rq-has-photo", Boolean(avatarUrl));
    }

    if (!user) accountMenu.hidden = true;

    if (!overlay.hidden) {
      if (session) renderLoggedIn(session);
      else renderLoggedOut();
    }
  }

  function handleRepqoraHeaderAvatarClick(event) {
    event.stopPropagation();

    if (!currentSession) {
      accountMenu.hidden = true;
      openDialog();
      setMessage("");
      renderLoggedOut();
      return;
    }

    accountMenu.hidden = !accountMenu.hidden;
  }

  trigger.addEventListener("click", handleRepqoraHeaderAvatarClick);

  const headerAvatarButton = document.querySelector(".topbar-right .avatar");

  if (headerAvatarButton) {
    headerAvatarButton.setAttribute("role", "button");
    headerAvatarButton.setAttribute("tabindex", "0");
    headerAvatarButton.setAttribute("aria-label", "Open account menu");
    headerAvatarButton.setAttribute("aria-haspopup", "true");
    headerAvatarButton.style.cursor = "pointer";

    headerAvatarButton.addEventListener(
      "click",
      handleRepqoraHeaderAvatarClick
    );

    headerAvatarButton.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleRepqoraHeaderAvatarClick(event);
      }
    });
  }

  accountMenu.addEventListener("click", async event => {
    const item = event.target.closest("[data-account-page]");
    if (item && currentSession) {
      const page = item.dataset.accountPage;
      accountMenu.hidden = true;
      openDialog();
      setMessage("");
      renderLoggedIn(currentSession, page);
      return;
    }

    if (event.target.closest("#rq-menu-logout")) {
      accountMenu.hidden = true;
      const { error } = await supabase.auth.signOut();

      if (error) {
        setMessage(error.message);
      } else {
        mode = "login";
        closeDialog();
        setMessage("");
      }
    }
  });

  document.addEventListener("click", event => {
    if (!root.contains(event.target)) accountMenu.hidden = true;
  });
  root.querySelector("#rq-auth-close").addEventListener("click", closeDialog);

  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeDialog();
  });

  window.addEventListener("keydown", event => {
    if (event.key === "Escape" && !overlay.hidden) closeDialog();
  });

  const { data, error } = await supabase.auth.getSession();

  if (error) {
    console.error("REPQORA auth session:", error);
    setMessage("Could not check the current session.");
  }

  updateSession(data?.session || null);

  if (data?.session && returnedFromAuth) {
    closeDialog();
  }

  supabase.auth.onAuthStateChange((_event, session) => {
    updateSession(session);
  });
}