const links = document.querySelectorAll("nav a");
const articles = document.querySelectorAll("article");

// Search: show only the programs that match the typed words
document.getElementById("search").addEventListener("input", (event) => {
  const word = event.target.value.trim().toLowerCase();
  let found = 0;

  articles.forEach((article, i) => {
    const title = article.querySelector("h2").textContent;
    const question = article.querySelector(".question").textContent;
    const match = (title + " " + question).toLowerCase().includes(word);

    article.hidden = !match;
    links[i].parentElement.hidden = !match;
    if (match) found++;
  });

  document.getElementById("empty").hidden = found > 0;
});

// Copy button on every code box
document.querySelectorAll(".copy").forEach((button) => {
  button.addEventListener("click", async () => {
    const code = button.closest(".file").querySelector("code").textContent;
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied";
    } catch (error) {
      button.textContent = "Select the code and press Ctrl+C";
    }
    setTimeout(() => (button.textContent = "Copy code"), 2000);
  });
});

// Highlight the program you are reading in the side list
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) =>
      link.classList.toggle("active", link.hash === "#" + entry.target.id)
    );
  });
}, { rootMargin: "0px 0px -70% 0px" });

articles.forEach((article) => observer.observe(article));
