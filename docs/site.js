if (navigator.clipboard) {
  document.querySelectorAll(".terminal").forEach((terminal) => {
    const title = terminal.querySelector(".terminal-head");
    const command = terminal.querySelector("code");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy " + title.textContent + " commands");
    let reset;
    button.addEventListener("click", async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(command.textContent);
        button.textContent = "Copied";
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(command);
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = "Selected";
      }
      reset = setTimeout(() => { button.textContent = "Copy"; }, 2000);
    });
    title.append(button);
  });
}
