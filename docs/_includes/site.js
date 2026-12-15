(() => {
  const bot = document.querySelector(".test-bot");
  if (bot) {
    let greetingTimer;
    function greet() {
      clearTimeout(greetingTimer);
      bot.classList.add("greeting");
      greetingTimer = setTimeout(() => bot.classList.remove("greeting"), 900);
    }
    // Touch browsers can keep :hover active after a tap.
    bot.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") bot.classList.add("watching");
    });
    bot.addEventListener("pointerleave", () => bot.classList.remove("watching"));
    bot.addEventListener("click", greet);
    bot.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat) greet();
    });
  }

  const basePath = document.documentElement.dataset.baseurl || "";
  const themeSelect = document.getElementById("theme-select");
  const colourPreference = window.matchMedia("(prefers-color-scheme: dark)");
  const themeParameter = new URLSearchParams(window.location.search).get("clawpilotTheme");
  themeSelect.value = ["light", "dark"].includes(themeParameter) ? themeParameter : "system";

  function themedUrl(href) {
    const url = new URL(href, window.location.href);
    if (url.origin === window.location.origin) {
      if (themeSelect.value === "system") url.searchParams.delete("clawpilotTheme");
      else url.searchParams.set("clawpilotTheme", themeSelect.value);
    }
    return url.href;
  }

  function setTheme() {
    const theme = themeSelect.value === "system"
      ? (colourPreference.matches ? "dark" : "light")
      : themeSelect.value;
    document.documentElement.dataset.theme = theme;
    window.history.replaceState(null, "", themedUrl(window.location.href));
    document.querySelectorAll("a[href]").forEach(link => {
      link.href = themedUrl(link.href);
    });
  }

  themeSelect.addEventListener("change", setTheme);
  colourPreference.addEventListener("change", () => {
    if (themeSelect.value === "system") setTheme();
  });

  const menuButton = document.getElementById("menu-button");
  const sidebar = document.getElementById("site-nav");
  function closeMenu() {
    sidebar.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
  menuButton.addEventListener("click", () => {
    const open = sidebar.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  sidebar.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });
  window.matchMedia("(min-width: 48.01rem)").addEventListener("change", closeMenu);

  const contents = document.getElementById("page-contents-links");
  if (contents) {
    document.querySelectorAll(".article-content h2[id], .article-content h3[id]").forEach(heading => {
      const link = document.createElement("a");
      link.href = `#${encodeURIComponent(heading.id)}`;
      link.textContent = heading.textContent;
      if (heading.tagName === "H3") link.className = "toc-subsection";
      contents.append(link);
    });
    if (!contents.childElementCount) contents.parentElement.hidden = true;
  }

  const groups = JSON.parse(document.getElementById("guide-index").textContent);
  const guides = groups.flatMap(group => group.items.map(item => ({
    ...item,
    group: group.title,
    url: `${basePath}${item.url}`,
  })));
  const input = document.getElementById("guide-search");
  const results = document.getElementById("search-results");
  const status = document.getElementById("search-status");
  const links = document.getElementById("search-links");

  function searchGuides() {
    const query = input.value.trim().toLocaleLowerCase("en-AU");
    links.replaceChildren();
    results.hidden = !query;
    if (!query) return;
    const matches = guides.filter(guide =>
      `${guide.module ? `module ${guide.module} ` : ""}${guide.title} ${guide.summary} ${guide.group}`.toLocaleLowerCase("en-AU").includes(query));
    status.textContent = matches.length
      ? `${matches.length} ${matches.length === 1 ? "guide" : "guides"} found`
      : "No matching guides. Try a topic such as skills, canvas or tokens.";
    matches.forEach(guide => {
      const link = document.createElement("a");
      link.className = "search-result";
      link.href = themedUrl(guide.url);
      const title = document.createElement("strong");
      title.textContent = guide.module ? `Module ${guide.module}: ${guide.title}` : guide.title;
      const summary = document.createElement("span");
      summary.textContent = guide.summary;
      link.append(title, summary);
      links.append(link);
    });
  }

  input.addEventListener("input", searchGuides);
  input.addEventListener("focus", searchGuides);
  document.getElementById("guide-search-form").addEventListener("submit", event => {
    event.preventDefault();
    const first = links.querySelector("a");
    if (!results.hidden && first) first.focus();
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".search-wrap")) results.hidden = true;
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (!results.hidden) {
        results.hidden = true;
        input.focus();
      }
      if (menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
      }
    }
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey
        && !event.target.closest("input, textarea, select, [contenteditable]")) {
      event.preventDefault();
      input.focus();
    }
  });
  setTheme();
})();
