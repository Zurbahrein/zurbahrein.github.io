const stories = [
  {
    icon: "icons/electrolysetiny.png",
    link: "stories/story1.html",
    label: "Electrolysis",
    // Optional personalisation for this specific icon:
    border: "2px solid red",
    radius: "8px",
    x: "10px", // Horizontal position inside its 160px cell (0px to 60px)
    y: "45px"  // Vertical position inside its 160px cell (0px to 60px)
  },
  {
    icon: "icons/yogurt.png",
    link: "stories/story2.html",
    label: "Yogurt",
    border: "2px solid #222",
    radius: "50%" // Makes this specific icon circular
    // No x or y set -> automatically uses the CSS :nth-child position
  },
  {
    icon: "icons/vat.png",
    link: "stories/story3.html",
    label: "VAT"
    // No custom styles set -> uses all CSS defaults
  }
];

const grid = document.getElementById("grid");

stories.forEach(story => {
  // 1. Create the fixed cell wrapper
  const cell = document.createElement("div");
  cell.className = "story-cell";

  // Apply any custom overrides from the story object to this cell
  if (story.x)      cell.style.setProperty("--x", story.x);
  if (story.y)      cell.style.setProperty("--y", story.y);
  if (story.border) cell.style.setProperty("--border", story.border);
  if (story.radius) cell.style.setProperty("--radius", story.radius);
  if (story.bg)     cell.style.setProperty("--bg", story.bg);

  // 2. Create the clickable icon frame inside the cell
  const link = document.createElement("a");
  link.href = story.link;
  link.target = "_blank";
  link.rel = "noopener";
  link.title = story.label;
  link.className = "story-item";

  // 3. Create the image inside the icon frame
  const img = document.createElement("img");
  img.src = story.icon;
  img.alt = story.label;

  link.appendChild(img);
  cell.appendChild(link);
  grid.appendChild(cell);
});

document.getElementById("enter-btn").addEventListener("click", () => {
  document.getElementById("welcome-screen").style.display = "none";
  grid.classList.remove("hidden");
});

