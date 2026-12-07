const chinese = document.documentElement.lang === "zh-CN";
const themeButton = document.querySelector("#theme");
const root = document.documentElement;
const systemTheme = matchMedia("(prefers-color-scheme: light)");

function currentTheme() {
  return root.dataset.theme || (systemTheme.matches ? "light" : "dark");
}

function updateThemeButton() {
  const light = currentTheme() === "light";
  themeButton.textContent = chinese ? (light ? "深色模式" : "浅色模式") : (light ? "Dark mode" : "Light mode");
}

themeButton.addEventListener("click", () => {
  const theme = currentTheme() === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("bridge-theme", theme);
  } catch {
    // Theme selection still works for the current page.
  }
  updateThemeButton();
});
systemTheme.addEventListener("change", updateThemeButton);
updateThemeButton();
themeButton.hidden = false;

if (navigator.clipboard) {
  document.querySelectorAll(".terminal").forEach((terminal) => {
    const title = terminal.querySelector(".terminal-head");
    const command = terminal.querySelector("code");
    const button = document.createElement("button");
    const copy = chinese ? "复制" : "Copy";
    button.type = "button";
    button.textContent = copy;
    button.setAttribute("aria-label", chinese ? "复制 " + title.textContent + " 命令" : "Copy " + title.textContent + " commands");
    let reset;
    button.addEventListener("click", async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(command.textContent);
        button.textContent = chinese ? "已复制" : "Copied";
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(command);
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = chinese ? "已选中" : "Selected";
      }
      reset = setTimeout(() => { button.textContent = copy; }, 2000);
    });
    title.append(button);
  });
}
