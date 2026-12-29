// ===== 1. LISTE DES STORIES =====
// Pour ajouter une story : copie une ligne et modifie emoji + link + label
const stories = [
  { icon: "icons/electrolysetiny.png", link: "stories/story1.html", label: "Electrolysis" },
  { icon: "icons/yogurt.png", link: "stories/story2.html", label: "Yogurt" },
  { icon: "icons/VAT.png", link: "stories/story3.html", label: "VAT" },
  // Ajoute ici de nouvelles lignes ↓
];

// ===== 2. CONSTRUCTION DE LA GRILLE =====
const grid = document.getElementById("grid");

stories.forEach(story => {
  const link = document.createElement("a");
  link.href = story.link;
  link.target = "_blank";          // ouvre dans un nouvel onglet
  link.rel = "noopener";
  link.textContent = story.emoji;
  link.setAttribute("aria-label", story.label); // accessibilité
  link.title = story.label;
  grid.appendChild(link);
});

// ===== 3. GESTION DE L'ÉCRAN D'ACCUEIL =====
document.getElementById("enter-btn").addEventListener("click", () => {
  document.getElementById("welcome-screen").style.display = "none";
  grid.classList.remove("hidden");
});
