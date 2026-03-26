import { html } from "../../utils/http.js";

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function createWorkItemsUi({ runtime }) {
  return {
    async renderHomePage() {
      const model = await runtime.getPageModel();
      const itemsMarkup =
        model.workItems.length === 0
          ? `<li class="empty">No work items yet. Use the form to seed the queue.</li>`
          : model.workItems
              .map(
                (workItem) => `
                  <li class="item">
                    <div>
                      <strong>${escapeHtml(workItem.title)}</strong>
                      <p>${workItem.status} · created ${escapeHtml(workItem.createdAt)}</p>
                    </div>
                    ${
                      workItem.status === "pending"
                        ? `<button data-id="${escapeHtml(workItem.id)}">Complete</button>`
                        : `<span class="badge">done</span>`
                    }
                  </li>
                `
              )
              .join("");

      return html(
        200,
        `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Harness Engineering Demo</title>
    <style>
      :root {
        --bg: #f7f1e8;
        --panel: rgba(255, 253, 248, 0.92);
        --ink: #1f2a1f;
        --muted: #5d685b;
        --accent: #8d5a2b;
        --accent-strong: #6f4218;
        --border: rgba(31, 42, 31, 0.12);
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        font-family: Georgia, "Times New Roman", serif;
        color: var(--ink);
        background:
          radial-gradient(circle at top left, rgba(141, 90, 43, 0.22), transparent 32%),
          linear-gradient(160deg, #efe4d3 0%, #f7f1e8 40%, #f0e9df 100%);
      }

      main {
        width: min(960px, calc(100vw - 32px));
        margin: 40px auto;
        display: grid;
        gap: 20px;
      }

      section {
        background: var(--panel);
        border: 1px solid var(--border);
        border-radius: 20px;
        padding: 24px;
        box-shadow: 0 18px 40px rgba(31, 42, 31, 0.08);
      }

      h1, h2 {
        margin: 0 0 12px;
      }

      p {
        color: var(--muted);
        line-height: 1.5;
      }

      .hero {
        display: grid;
        gap: 16px;
      }

      .summary {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
      }

      .summary-card {
        padding: 16px;
        border-radius: 14px;
        background: rgba(141, 90, 43, 0.08);
      }

      .summary-card strong {
        display: block;
        font-size: 2rem;
      }

      form {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
      }

      input, button {
        border-radius: 999px;
        border: 1px solid var(--border);
        padding: 12px 16px;
        font: inherit;
      }

      input {
        flex: 1 1 280px;
        background: #fffdf8;
      }

      button {
        background: var(--accent);
        color: white;
        cursor: pointer;
      }

      button:hover {
        background: var(--accent-strong);
      }

      ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        gap: 12px;
      }

      .item,
      .empty {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        padding: 16px;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.72);
        border: 1px solid var(--border);
      }

      .item p {
        margin: 6px 0 0;
      }

      .badge {
        color: var(--accent-strong);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }

      code {
        font-family: "SFMono-Regular", Menlo, Monaco, monospace;
      }

      @media (max-width: 700px) {
        .summary {
          grid-template-columns: 1fr;
        }

        .item,
        .empty {
          align-items: flex-start;
          flex-direction: column;
        }
      }
    </style>
  </head>
  <body>
    <main>
      <section class="hero">
        <div>
          <p>Harness Engineering Demo</p>
          <h1>Build a repository an agent can navigate, verify, and repair.</h1>
          <p>This page is backed by the same layered service and eval harness used in automated verification. Inspect <code>/health</code> and <code>/api/metrics</code> for machine-readable state.</p>
        </div>
        <div class="summary">
          <div class="summary-card">
            <span>Total</span>
            <strong>${model.summary.total}</strong>
          </div>
          <div class="summary-card">
            <span>Pending</span>
            <strong>${model.summary.pending}</strong>
          </div>
          <div class="summary-card">
            <span>Completed</span>
            <strong>${model.summary.completed}</strong>
          </div>
        </div>
      </section>

      <section>
        <h2>Seed The Queue</h2>
        <form id="create-form">
          <input id="title" name="title" maxlength="120" placeholder="Add a work item title" />
          <button type="submit">Create Work Item</button>
        </form>
      </section>

      <section>
        <h2>Current Queue</h2>
        <ul>${itemsMarkup}</ul>
      </section>
    </main>
    <script>
      const form = document.getElementById("create-form");
      const titleInput = document.getElementById("title");

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        await fetch("/api/work-items", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ title: titleInput.value })
        });
        window.location.reload();
      });

      for (const button of document.querySelectorAll("button[data-id]")) {
        button.addEventListener("click", async () => {
          await fetch("/api/work-items/" + button.dataset.id + "/complete", {
            method: "POST"
          });
          window.location.reload();
        });
      }
    </script>
  </body>
</html>`
      );
    }
  };
}
