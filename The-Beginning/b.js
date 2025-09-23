const data = [
  {
    logo: "./assets/images/logo-devlens.svg",
    name: "DevLens",
    description:
      "Quickly inspect page layouts and visualize element boundaries.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-style-spy.svg",
    name: "StyleSpy",
    description: "Instantly analyze and copy CSS from any webpage element.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-speed-boost.svg",
    name: "SpeedBoost",
    description: "Optimizes browser resource usage to accelerate page loading.",
    isActive: false,
  },
  {
    logo: "./assets/images/logo-json-wizard.svg",
    name: "JSONWizard",
    description:
      "Formats, validates, and prettifies JSON responses in-browser.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-tab-master-pro.svg",
    name: "TabMaster Pro",
    description: "Organizes browser tabs into groups and sessions.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-viewport-buddy.svg",
    name: "ViewportBuddy",
    description:
      "Simulates various screen resolutions directly within the browser.",
    isActive: false,
  },
  {
    logo: "./assets/images/logo-markup-notes.svg",
    name: "Markup Notes",
    description:
      "Enables annotation and notes directly onto webpages for collaborative debugging.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-grid-guides.svg",
    name: "GridGuides",
    description:
      "Overlay customizable grids and alignment guides on any webpage.",
    isActive: false,
  },
  {
    logo: "./assets/images/logo-palette-picker.svg",
    name: "Palette Picker",
    description: "Instantly extracts color palettes from any webpage.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-link-checker.svg",
    name: "LinkChecker",
    description: "Scans and highlights broken links on any page.",
    isActive: true,
  },
  {
    logo: "./assets/images/logo-dom-snapshot.svg",
    name: "DOM Snapshot",
    description: "Capture and export DOM structures quickly.",
    isActive: false,
  },
  {
    logo: "./assets/images/logo-console-plus.svg",
    name: "ConsolePlus",
    description:
      "Enhanced developer console with advanced filtering and logging.",
    isActive: true,
  },
];

const btnContainer = document.querySelector(".btn-container");
const thirdSection = document.querySelector(".section-center");
// Dark mode Light mode

const body = document.body;
const darkLight = document.querySelector(".moon-sun");
const iconImage = document.getElementById("icon");
const sectionA = document.getElementById("section-a");
const Hex = document.getElementById("hEx");

window.addEventListener("DOMContentLoaded", function () {
  displayDataItems(data, !mood);
  displayFilterButtons();
});


let mood = true;
darkLight.addEventListener("click", function (e) {
  mood = !mood;
  const darkIconPath = mood
    ? "/The-Beginning/assets/images/icon-moon.svg"
    : "/The-Beginning/assets/images/icon-sun.svg";
  iconImage.src = darkIconPath;

  body.classList.toggle("body-dark-mode");

  sectionA.classList.toggle("a-dark-mode");
  Hex.classList.toggle("text-dark-mode");
  darkLight.classList.toggle('moon-sun-dark-mode')

  displayDataItems(data);
  displayFilterButtons();

});

// this is for the third section.
function displayDataItems(dataItems) {
  let displayData = dataItems.map(function (item) {
    let outterClass, innerClass;

    if (item.isActive) {
      outterClass = "outterActive";
      innerClass = "innerActive";
    } else {
      outterClass = "outterInactive";
      innerClass = "innerInactive";
    }

    return `<div class="cc ${!mood ? "cc-dark-mode" : ""}" >
          <div class="c1">
            <div class="ca">
              <img src="${item.logo}" alt="" />
            </div>

            <div class="cb">
              <div class="tt ${!mood ? "tt-dark-mode" : ""}" >
                <h3>${item.name}</h3>
              </div>

              <div class="pp ${!mood ? "pp-dark-mode" : ""}" >
                <p>
                  ${item.description}
                </p>
              </div>
            </div>
          </div>
          <div class="c2">
              <div class="rem">
                <button class="btn ${
                  !mood ? "btn-dark-mode" : ""
                }" >Remove</button>
              </div>
              
              <div class="outterDiv ${outterClass}">
                <div class="innerDiv ${innerClass}">
                </div>
              </div>
            </div>
        </div>`;
  });
  displayData = displayData.join("");
  thirdSection.innerHTML = displayData;
}

// filter btn
function displayFilterButtons() {
  // Create the filter options based on isActive status
  const filterOptions = ["all", "active", "inactive"];

  const categoryBtns = filterOptions
    .map(function (option) {
      return `<button id="filterbtns"  class="filter-btn ${!mood ? 'filter-btn-dark-mode' : ''}" type="button" data-id="${option}">${option}</button>`;
    })
    .join("");

  btnContainer.innerHTML = categoryBtns;

  const filterBtns = document.querySelectorAll(".filter-btn");

  // Add event listeners to filter buttons
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      const filter = e.currentTarget.dataset.id;

      let filteredData;

      if (filter === "all") {
        filteredData = data;
      } else if (filter === "active") {
        filteredData = data.filter(function (item) {
          return item.isActive === true;
        });
      } else if (filter === "inactive") {
        filteredData = data.filter(function (item) {
          return item.isActive === false;
        });
      }

      displayDataItems(filteredData);
    });
  });
}
