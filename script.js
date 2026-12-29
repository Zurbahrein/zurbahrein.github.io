const stories = [
{ icon: "icons/electrolysetiny.png", link: "stories/story1.html", label: "Electrolysis", style: "width:100px;height:100px;border:2px solid red;" },

  { icon: "icons/yogurt.png", link: "stories/story2.html", label: "Yogurt" },
  { icon: "icons/vat.png", link: "stories/story3.html", label: "VAT" },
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
  img.style.width = "100px";
  img.style.border = "2px solid red";

  link.appendChild(img);
  grid.appendChild(link);
});

document.getElementById("enter-btn").addEventListener("click", () => {
  document.getElementById("welcome-screen").style.display = "none";
  grid.classList.remove("hidden");
});
