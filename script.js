const stories = [
  { icon: "icons/vat.png", link: "stories/story1.html", label: "VAT" },
  { icon: "icons/yogurt.png", link: "stories/story2.html", label: "Yogurt" },
  { icon: "icons/electrolyse.png", link: "stories/story3.html", label: "Electrolysis" },
];

const grid = document.getElementById("grid");

stories.forEach(story => {
  const link = document.createElement("a");
  link.href = story.link;
  link.target = "_blank";
  link.rel = "noopener";
  link.title = story.label;

  const img = document.createElement("img");
  img.src = story.icon;
  img.alt = story.label;

  link.appendChild(img);
  grid.appendChild(link);
});

document.getElementById("enter-btn").addEventListener("click", () => {
  document.getElementById("welcome-screen").style.display = "none";
  grid.classList.remove("hidden");
});
