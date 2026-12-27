import "./styles.css";

const icons = {
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></svg>',
  folder: '<svg viewBox="0 0 24 24"><path d="M3.5 7.5h6l2-2h9v13h-17z"/></svg>',
  terminal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M12 15h5"/></svg>',
  branch: '<svg viewBox="0 0 24 24"><circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 7v10M8 12h4a6 6 0 0 0 6-1"/></svg>',
  settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.5-2.4 1a8 8 0 0 0-1.7-1L14.5 3h-5l-.3 3a8 8 0 0 0-1.7 1L5 6 3 9.5 5 11a7 7 0 0 0 0 2l-2 1.5 2 3.5 2.5-1a8 8 0 0 0 1.7 1l.3 3h5l.3-3a8 8 0 0 0 1.7-1l2.5 1 2-3.5-2-1.5a7 7 0 0 0 .1-1z"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="m4 4 16 8-16 8 3-8zM7 12h13"/></svg>',
  paperclip: '<svg viewBox="0 0 24 24"><path d="M8 12.5l7-7a4 4 0 0 1 5.7 5.7l-9 9a6 6 0 0 1-8.5-8.5l8-8"/></svg>',
  more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>',
  chevron: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg>',
};

const app = document.querySelector("#app");

const state = {
  activeView: "missions",
  model: "Claude Sonnet",
  sessions: [
    { id: 1, title: "Refactor checkout state", project: "Northstar", time: "Now", status: "running", excerpt: "Tracing the payment retry path…" },
    { id: 2, title: "Add keyboard navigation", project: "Northstar", time: "18m", status: "done", excerpt: "4 files updated and tested" },
    { id: 3, title: "Prepare release notes", project: "Atlas docs", time: "1h", status: "done", excerpt: "Summarized 12 merged changes" },
  ],
  activeSession: 1,
  composer: "",
};

app.innerHTML = `
  <div class="shell">
    <aside class="rail">
      <button class="brand" aria-label="UltimateHarness home">
        <span class="brand-mark"><i></i><i></i><i></i></span>
        <span>Ultimate<span>Harness</span></span>
      </button>

      <nav class="primary-nav" aria-label="Primary">
        <button class="nav-item active" data-view="missions">${icons.grid}<span>Missions</span><b>3</b></button>
        <button class="nav-item" data-view="history">${icons.clock}<span>History</span></button>
      </nav>

      <div class="workspace-head">
        <span>WORKSPACES</span>
        <button aria-label="Add workspace">${icons.plus}</button>
      </div>
      <div class="workspace-list">
        <button class="workspace active"><span class="workspace-dot coral"></span><span><strong>Northstar</strong><small>web / monorepo</small></span></button>
        <button class="workspace"><span class="workspace-dot blue"></span><span><strong>Atlas docs</strong><small>documentation</small></span></button>
      </div>

      <div class="rail-footer">
        <button class="user-chip"><span>AP</span><strong>Alex P.</strong>${icons.more}</button>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <div>
          <span class="eyebrow">NORTHSTAR / MISSIONS</span>
          <h1>Mission control</h1>
        </div>
        <div class="top-actions">
          <button class="icon-button" aria-label="Search">${icons.search}</button>
          <button class="new-mission">${icons.plus}<span>New mission</span></button>
        </div>
      </header>

      <section class="content">
        <div class="mission-list">
          <div class="section-title">
            <span>ACTIVE MISSIONS</span>
            <button>${icons.settings}</button>
          </div>
          <div id="session-list"></div>
        </div>

        <article class="conversation">
          <header class="conversation-head">
            <div>
              <span class="status-line"><i></i> Working</span>
              <h2>Refactor checkout state</h2>
            </div>
            <button class="icon-button" aria-label="More">${icons.more}</button>
          </header>

          <div class="timeline" id="timeline">
            <div class="turn user-turn">
              <div class="avatar">AP</div>
              <div class="message">
                <div class="message-meta"><strong>You</strong><span>Just now</span></div>
                <p>Refactor the checkout flow so payment retries preserve the selected shipping method and recover cleanly after a network error.</p>
              </div>
            </div>

            <div class="turn assistant-turn">
              <div class="assistant-mark"><span></span></div>
              <div class="message">
                <div class="message-meta"><strong>Ultimate</strong><span>Working 42s</span></div>
                <div class="work-step">
                  <button class="step-toggle" aria-expanded="true">
                    <span class="step-icon">${icons.terminal}</span>
                    <span><strong>Inspecting checkout modules</strong><small>6 related files scanned</small></span>
                    ${icons.chevron}
                  </button>
                  <div class="step-detail">
                    <code>rg "retry|shippingMethod|payment" src checkout tests</code>
                    <div class="step-result"><span class="ok">${icons.check}</span> Found the retry state in <b>checkout/store.ts</b></div>
                  </div>
                </div>
                <div class="work-step compact">
                  <button class="step-toggle" aria-expanded="true">
                    <span class="step-icon branch">${icons.branch}</span>
                    <span><strong>Changed 3 files</strong><small>State machine and network fallback</small></span>
                    ${icons.chevron}
                  </button>
                  <div class="change-list">
                    <span><i class="modified"></i>checkout/store.ts<em>+38 −12</em></span>
                    <span><i class="added"></i>checkout/recovery.ts<em>+64</em></span>
                    <span><i class="modified"></i>checkout/store.test.ts<em>+29 −4</em></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <footer class="composer-wrap">
            <div class="composer">
              <textarea id="composer" rows="1" placeholder="Describe the next move…"></textarea>
              <div class="composer-tools">
                <div>
                  <button class="tool-button" aria-label="Attach">${icons.paperclip}</button>
                  <button class="model-button" id="model-button"><span class="model-spark"></span><b id="model-name">Claude Sonnet</b>${icons.chevron}</button>
                </div>
                <button class="send-button" id="send-button" aria-label="Send">${icons.send}</button>
              </div>
            </div>
            <div class="composer-hint"><kbd>Enter</kbd> send <kbd>Shift Enter</kbd> new line</div>
          </footer>
        </article>

        <aside class="inspector">
          <div class="inspector-tabs">
            <button class="active" data-panel="context">Context</button>
            <button data-panel="changes">Changes <b>3</b></button>
          </div>
          <div class="panel-context" id="panel-content">
            <div class="panel-section">
              <span>REPOSITORY</span>
              <div class="repo-card">
                <span class="repo-icon">${icons.folder}</span>
                <div><strong>northstar</strong><small>github.com/acme/northstar</small></div>
                ${icons.chevron}
              </div>
            </div>
            <div class="panel-section">
              <span>BRANCH</span>
              <div class="branch-card">${icons.branch}<strong>feat/checkout-recovery</strong><small>Clean</small></div>
            </div>
            <div class="panel-section">
              <span>TASK FLOW</span>
              <div class="task-flow">
                <div class="done"><i>${icons.check}</i><span><strong>Explore</strong><small>6 files</small></span></div>
                <div class="active"><i></i><span><strong>Implement</strong><small>In progress</small></span></div>
                <div><i></i><span><strong>Verify</strong><small>Waiting</small></span></div>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  </div>
`;

function renderSessions() {
  const list = document.querySelector("#session-list");
  list.innerHTML = state.sessions.map((session) => `
    <button class="session-card ${session.id === state.activeSession ? "active" : ""}" data-id="${session.id}">
      <span class="session-status ${session.status}"></span>
      <span class="session-copy">
        <strong>${session.title}</strong>
        <small>${session.excerpt}</small>
        <em>${session.project} · ${session.time}</em>
      </span>
      ${icons.chevron}
    </button>
  `).join("");
  list.querySelectorAll(".session-card").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeSession = Number(button.dataset.id);
      renderSessions();
    });
  });
}

renderSessions();

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelectorAll(".workspace").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".workspace").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelectorAll(".step-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("collapsed");
    const detail = button.nextElementSibling;
    detail?.classList.toggle("hidden");
  });
});

const composer = document.querySelector("#composer");
const sendButton = document.querySelector("#send-button");

composer.addEventListener("input", () => {
  composer.style.height = "auto";
  composer.style.height = `${Math.min(composer.scrollHeight, 150)}px`;
});

composer.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

sendButton.addEventListener("click", sendMessage);

function sendMessage() {
  const text = composer.value.trim();
  if (!text) return;
  const timeline = document.querySelector("#timeline");
  const turn = document.createElement("div");
  turn.className = "turn user-turn fresh";
  turn.innerHTML = `
    <div class="avatar">AP</div>
    <div class="message">
      <div class="message-meta"><strong>You</strong><span>Now</span></div>
      <p>${escapeHtml(text)}</p>
    </div>
  `;
  timeline.appendChild(turn);
  composer.value = "";
  composer.style.height = "auto";
  timeline.scrollTop = timeline.scrollHeight;

  sendButton.classList.add("sending");
  setTimeout(() => {
    sendButton.classList.remove("sending");
    const reply = document.createElement("div");
    reply.className = "turn assistant-turn fresh";
    reply.innerHTML = `
      <div class="assistant-mark"><span></span></div>
      <div class="message">
        <div class="message-meta"><strong>Ultimate</strong><span>Just now</span></div>
        <p>I’ve added that to the mission queue. I’ll inspect the relevant code, make the smallest focused change, and verify it with the existing tests.</p>
      </div>
    `;
    timeline.appendChild(reply);
    timeline.scrollTop = timeline.scrollHeight;
  }, 700);
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

document.querySelectorAll(".inspector-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".inspector-tabs button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const panel = document.querySelector("#panel-content");
    if (button.dataset.panel === "changes") {
      panel.innerHTML = `
        <div class="panel-section">
          <span>MODIFIED FILES · 3</span>
          <div class="file-change"><i class="modified"></i><strong>checkout/store.ts</strong><em>+38 −12</em></div>
          <div class="file-change"><i class="added"></i><strong>checkout/recovery.ts</strong><em>+64</em></div>
          <div class="file-change"><i class="modified"></i><strong>checkout/store.test.ts</strong><em>+29 −4</em></div>
        </div>
        <div class="diff-preview">
          <div><b>−</b>  shippingMethod: current.shippingMethod</div>
          <div><b>+</b>  shippingMethod: state.shippingMethod</div>
        </div>
      `;
    } else {
      panel.innerHTML = `
        <div class="panel-section">
          <span>REPOSITORY</span>
          <div class="repo-card">
            <span class="repo-icon">${icons.folder}</span>
            <div><strong>northstar</strong><small>github.com/acme/northstar</small></div>
            ${icons.chevron}
          </div>
        </div>
        <div class="panel-section">
          <span>BRANCH</span>
          <div class="branch-card">${icons.branch}<strong>feat/checkout-recovery</strong><small>Clean</small></div>
        </div>
        <div class="panel-section">
          <span>TASK FLOW</span>
          <div class="task-flow">
            <div class="done"><i>${icons.check}</i><span><strong>Explore</strong><small>6 files</small></span></div>
            <div class="active"><i></i><span><strong>Implement</strong><small>In progress</small></span></div>
            <div><i></i><span><strong>Verify</strong><small>Waiting</small></span></div>
          </div>
        </div>
      `;
    }
  });
});
