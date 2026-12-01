
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

document.getElementById("reviewBtn").addEventListener("click", () => {
  const prompt = document.getElementById("prompt").value.trim();
  const response = document.getElementById("response").value.trim();
  const output = document.getElementById("reviewOutput");

  if (!prompt || !response) {
    output.innerHTML =
      '<p class="result-summary">Please enter both a prompt and a response before reviewing.</p>';
    return;
  }

  const hasCommonSwahili =
    /\b(na|kwa|unaweza|ni|ya|za|katika|wewe|pesa|kuweka|jinsi|habari|asante)\b/i.test(response);

  const hasSentenceEnd = /[.!?]$/.test(response);
  const wordCount = response.split(/\s+/).filter(Boolean).length;

  const languageNote = hasCommonSwahili
    ? "Some common Swahili words detected"
    : "Language needs a human Swahili-speaker review";

  const clarityNote = wordCount >= 8
    ? "Response has some explanatory detail"
    : "Response may need more explanation";

  const completenessNote = hasSentenceEnd
    ? "Ends with sentence punctuation"
    : "Check whether the response is complete";

  output.innerHTML = `
    <div class="review-results">
      <div class="result-item">
        <b>Language signal</b>
        <span>${languageNote}</span>
      </div>
      <div class="result-item">
        <b>Clarity signal</b>
        <span>${clarityNote}</span>
      </div>
      <div class="result-item">
        <b>Completeness signal</b>
        <span>${completenessNote}</span>
      </div>
      <div class="result-item">
        <b>Response length</b>
        <span>${wordCount} words</span>
      </div>
      <p class="result-summary">
        Next human-review step: check accuracy, naturalness,
        cultural appropriateness and safety.
        These simple signals are not a quality score.
      </p>
    </div>
  `;
});
