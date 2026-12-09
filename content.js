(() => {
  const ncodeMatch = window.location.pathname.match(/\/ncode\/(\d+)/);
  if (!ncodeMatch) return;
  const ncode = ncodeMatch[1];

  const comments = document.querySelectorAll(".c-postedtext");

  comments.forEach((comment) => {
    const reportLink = comment.querySelector('a[href*="kanrino="]');
    const infoBox = comment.querySelector(":scope > .c-postedtext__info");
    if (!reportLink || !infoBox) return;

    let kanrino = null;
    try {
      kanrino = new URL(reportLink.href).searchParams.get("kanrino");
    } catch {
      const match = reportLink.href.match(/[?&]kanrino=(\d+)/);
      kanrino = match ? match[1] : null;
    }
    if (!kanrino) return;

    const permalink = `https://novelcom.syosetu.com/impression/view/ncode/${ncode}/kanrino/${kanrino}`;

    const bar = document.createElement("div");
    bar.className = "kanrino-bar notranslate";
    bar.setAttribute("translate", "no");

    const label = document.createElement("span");
    label.className = "kanrino-label";
    label.textContent = `ID: ${kanrino}`;

    const link = document.createElement("a");
    link.className = "kanrino-link";
    link.href = permalink;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = permalink;

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "kanrino-copy-btn";
    copyBtn.textContent = "Copy URL";

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(permalink);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = permalink;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }

      copyBtn.textContent = "Copied!";
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.textContent = "Copy URL";
        copyBtn.classList.remove("copied");
      }, 1500);
    });

    bar.append(label, link, copyBtn);
    infoBox.insertAdjacentElement("afterend", bar);
  });
})();