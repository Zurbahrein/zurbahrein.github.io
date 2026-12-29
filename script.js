const stories = [
  {
    icon: "icons/electrolysetiny.png",
    link: "stories/story1.html",
    label: "Electrolysis",
    // Customisation (all optional):
    size: "140px",
    border: "2px solid red",
    radius: "50%",     // Makes it circular
    rotate: "-8deg",
    x: "15px",
    y: "-10px"
  },
  {
    icon: "icons/yogurt.png",
    link: "stories/story2.html",
    label: "Yogurt",
    size: "110px",
    border: "3px dashed #333",
    rotate: "10deg"
  },
  {
    icon: "icons/vat.png",
    link: "stories/story3.html",
    label: "VAT"
    // No custom properties needed — automatically uses the CSS defaults and nth-child scatter
  }
];

const grid = document.getElementById("grid");

stories.forEach(story => {
  const link = document.createElement("a");
  link.href = story.link;
  link.target = "_blank";
  link.rel = "noopener";
  link.title = story.label;
  link.className = "story-item";

  // Pass any custom design rules from the story object into CSS variables
  if (story.size)   link.style.setProperty("--size", story.size);
  if (story.height) link.style.setProperty("--height", story.height);
  if (story.border) link.style.setProperty("--border", story.border);
  if (story.radius) link.style.setProperty("--radius", story.radius);
  if (story.bg)     link.style.setProperty("--bg", story.bg);
  if (story.rotate) link.style.setProperty("--rotate", story.rotate);
  if (story.x)      link.style.setProperty("--x", story.x);
  if (story.y)      link.style.setProperty("--y", story.y);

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


document.getElementById("enter-btn").addEventListener("click", () => {
  document.getElementById("welcome-screen").style.display = "none";
  grid.classList.remove("hidden");
});
