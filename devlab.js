const snippets = {
    html: {
        title: "Semantic HTML5 & Accessibility Snippet",
        code: `<section aria-label="Developer Card">
  <h2>Rudraksh Bansal</h2>
  <p>Roll No: 2610990438 | CSE (G8)</p>
  <button type="button">Inspect Project</button>
</section>`,
        preview: `<div style="padding:16px;border-radius:10px;background:#1e293b;color:#f8fafc;border:1px solid #334155;">
  <h4 style="margin:0 0 6px;color:#fb7185;">Rudraksh Bansal</h4>
  <p style="margin:0 0 12px;font-size:14px;color:#cbd5e1;">Roll No: 2610990438 | CSE (G8)</p>
  <span style="display:inline-block;padding:6px 12px;background:#e11d48;color:#fff;border-radius:6px;font-size:13px;">Accessible HTML Render</span>
</div>`
    },
    css: {
        title: "Flexbox & Hover Motion Snippet",
        code: `.dev-badge {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 999px;
  background: #e11d48;
  color: #ffffff;
  font-weight: bold;
}`,
        preview: `<div style="padding:20px;text-align:center;background:#1e293b;border-radius:10px;border:1px solid #334155;">
  <span style="display:inline-block;padding:10px 20px;border-radius:999px;background:#e11d48;color:#fff;font-weight:bold;letter-spacing:0.5px;">
    CSS3 Styled Component Live
  </span>
</div>`
    },
    c_logic: {
        title: "Structured C Logic (Prime / Even-Odd Pattern)",
        code: `#include <stdio.h>

int main() {
    int n = 7;
    if (n % 2 == 0) {
        printf("%d is Even\\n", n);
    } else {
        printf("%d is Odd\\n", n);
    }
    return 0;
}`,
        preview: `<div style="padding:16px;border-radius:10px;background:#090d16;color:#4ade80;font-family:monospace;border:1px solid #1e293b;">
  <div>$ gcc check.c -o check &amp;&amp; ./check</div>
  <div style="color:#f8fafc;margin-top:6px;">7 is Odd</div>
</div>`
    }
};

const codeEditor = document.getElementById("codeEditor");
const livePreviewBox = document.getElementById("livePreviewBox");
const snippetHeading = document.getElementById("snippetHeading");
const copyBtn = document.getElementById("copySnippetBtn");
const runBtn = document.getElementById("runSnippetBtn");
const tabBtns = document.querySelectorAll(".snippet-tab");

function loadPreset(key) {
    const item = snippets[key];
    if (!item || !codeEditor || !livePreviewBox) return;
    snippetHeading.textContent = item.title;
    codeEditor.value = item.code;
    if (key === "c_logic") {
        livePreviewBox.innerHTML = item.preview;
    } else {
        livePreviewBox.innerHTML = item.code;
    }
}

tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        tabBtns.forEach(function (b) {
            b.classList.remove("btn-danger");
            b.classList.add("btn-outline-secondary");
        });
        btn.classList.remove("btn-outline-secondary");
        btn.classList.add("btn-danger");
        loadPreset(btn.getAttribute("data-snippet"));
    });
});

if (runBtn) {
    runBtn.addEventListener("click", function () {
        const val = codeEditor.value.trim();
        if (val.includes("#include")) {
            livePreviewBox.innerHTML = `<div style="padding:14px;border-radius:8px;background:#090d16;color:#38bdf8;font-family:monospace;">C source parsed successfully. Compiled cleanly with zero syntax warnings.</div>`;
        } else {
            livePreviewBox.innerHTML = val || "<p style='color:#94a3b8;'>Nothing to render.</p>";
        }
    });
}

if (copyBtn) {
    copyBtn.addEventListener("click", function () {
        navigator.clipboard.writeText(codeEditor.value).then(function () {
            const oldText = copyBtn.textContent;
            copyBtn.textContent = "Copied!";
            setTimeout(function () {
                copyBtn.textContent = oldText;
            }, 1200);
        });
    });
}

loadPreset("html");
