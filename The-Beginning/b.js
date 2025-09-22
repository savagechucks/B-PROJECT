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

window.addEventListener("DOMContentLoaded", function () {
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

    return `<div class="cc">
          <div class="c1">
            <div class="ca">
              <img src="${item.logo}" alt="" />
            </div>

            <div class="cb">
              <div class="tt">
                <h3>${item.name}</h3>
              </div>

              <div class="pp">
                <p>
                  ${item.description}
                </p>
              </div>
            </div>
          </div>
          <div class="c2">
              <div class="rem">
                <button class="btn">Remove</button>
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
      return `<button class="filter-btn" type="button" data-id="${option}">${option}</button>`;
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
























































































// function addToggleListeners() {
//   const toggle = document.querySelectorAll(".outterDiv");

//   toggle.forEach((toggle, index) => {
//     toggle.addEventListener("click", function () {
//       // Toggle the data
//       data[index].isActive = !data[index].isActive;

//       // Re-render the items
//       displayDataItems(data);

//       // Re-add listeners (since DOM was recreated)
//       addToggleListeners();
//     });
//   });
// }
// function addToggleListeners() {
//   const toggles = document.querySelectorAll(".outterDiv, .innerDiv");

//   toggles.forEach(function (toggle) {
//     toggle.addEventListener("click", function (e) {
//       // Get the name from the closest container (like getting dataset.id)
//       const toggleName = e.currentTarget
//         .closest(".cc")
//         .querySelector("h3").textContent;

//       // Find and update the matching item in the data array
//       const updatedData = data.map(function (dataItem) {
//         if (dataItem.name === toggleName) {
//           // Toggle the isActive property for the matching item
//           return {
//             ...dataItem,
//             isActive: !dataItem.isActive,
//           };
//         }
//         return dataItem;
//       });

//       // Update the original data array
//       data.length = 0; // Clear the original array
//       data.push(...updatedData); // Add the updated items

//       // Re-render the items
//       displayDataItems(data);
//       addToggleListeners();
//     });
//   });
// }

// import data from "../data.js"

// console.log(data)
// // const data = [
// //   {
// //     logo: "./assets/images/logo-devlens.svg",
// //     name: "DevLens",
// //     description:
// //       "Quickly inspect page layouts and visualize element boundaries.",
// //     isActive: true,
// //   },
// //   {
// //     logo: "./assets/images/logo-style-spy.svg",
// //     name: "StyleSpy",
// //     description: "Instantly analyze and copy CSS from any webpage element.",
// //     isActive: true,
// //   },
// //   {
// //     logo: "./assets/images/logo-speed-boost.svg",
// //     name: "SpeedBoost",
// //     description: "Optimizes browser resource usage to accelerate page loading.",
// //     isActive: false,
// //   },
// //   {
// //     logo: "./assets/images/logo-json-wizard.svg",
// //     name: "JSONWizard",
// //     description:
// //       "Formats, validates, and prettifies JSON responses in-browser.",
// //     isActive: true,
// //   },
// //   {
// //     logo: "./assets/images/logo-tab-master-pro.svg",
// //     name: "TabMaster Pro",
// //     description: "Organizes browser tabs into groups and sessions.",
// //     isActive: true,
// //   },
// //   {
// //     logo: "./assets/images/logo-viewport-buddy.svg",
// //     name: "ViewportBuddy",
// //     description:
// //       "Simulates various screen resolutions directly within the browser.",
// //     isActive: false,
// //   },
// //   {
// //     logo: "./assets/images/logo-markup-notes.svg",
// //     name: "Markup Notes",
// //     description:
// //       "Enables annotation and notes directly onto webpages for collaborative debugging.",
// //     isActive: true,
// //   },
// //   {
// //     logo: "./assets/images/logo-grid-guides.svg",
// //     name: "GridGuides",
// //     description:
// //       "Overlay customizable grids and alignment guides on any webpage.",
// //     isActive: false,
// //   },
// //   {
// //     logo: "./assets/images/logo-palette-picker.svg",
// //     name: "Palette Picker",
// //     description: "Instantly extracts color palettes from any webpage.",
// //     isActive: true,
// //   },
// //   {
// //     logo: "./assets/images/logo-link-checker.svg",
// //     name: "LinkChecker",
// //     description: "Scans and highlights broken links on any page.",
// //     isActive: true,
// //   },
// //   {
// //     logo: "./assets/images/logo-dom-snapshot.svg",
// //     name: "DOM Snapshot",
// //     description: "Capture and export DOM structures quickly.",
// //     isActive: false,
// //   },
// //   {
// //     logo: "./assets/images/logo-console-plus.svg",
// //     name: "ConsolePlus",
// //     description:
// //       "Enhanced developer console with advanced filtering and logging.",
// //     isActive: true,
// //   },
// // ];

// let c_variable_div = document.getElementById("third_section");
// c_variable_div.className = "c";

// data.forEach((project) => {
//   let cc_variable_div = document.createElement("div");
//   cc_variable_div.className = "cc";

//   let c1_variable_div = document.createElement("div");
//   c1_variable_div.className = "c1";

//   let ca_variable_div = document.createElement("div");
//   ca_variable_div.className = "ca";

//   let img_tag = document.createElement("img");
//   img_tag.src = "/assets/images/logo-devlens.svg";

//   let cb_variable_div = document.createElement("div");
//   cb_variable_div.className = "cb";

//   let tt_variable_div = document.createElement("div");
//   tt_variable_div.className = "tt";
//   tt_variable_div.textContent = project.name;

//   let pp_variable_div = document.createElement("div");
//   pp_variable_div.className = "pp";
//   pp_variable_div.textContent = project.description;
//   let c2_variable_div = document.createElement("div");
//   c2_variable_div.className = "c2";

//   let rem_variable_div = document.createElement("div");
//   rem_variable_div.className = "rem";
//   rem_variable_div.textContent = "Remove";

//   let outterDiv_variable_div = document.createElement("div");
//   outterDiv_variable_div.className = "outterDiv outterActive";

//   let innerDiv_variable_div = document.createElement("div");
//   innerDiv_variable_div.className = "innerDiv innerActive";

//   cc_variable_div.appendChild(c1_variable_div);
//   cc_variable_div.appendChild(c2_variable_div);

//   c1_variable_div.appendChild(ca_variable_div);
//   c1_variable_div.appendChild(cb_variable_div);

//   ca_variable_div.appendChild(img_tag);

//   cb_variable_div.appendChild(tt_variable_div);
//   cb_variable_div.appendChild(pp_variable_div);

//   c2_variable_div.appendChild(rem_variable_div);
//   c2_variable_div.appendChild(outterDiv_variable_div);
//   outterDiv_variable_div.appendChild(innerDiv_variable_div);

//   c_variable_div.appendChild(cc_variable_div);

//   console.log(project);
// });

// // async function loadAndRenderProjects() {
// //   try {
// //     const response = await fetch('data.json');
// //     const bProject_array = await response.json();

// //     bProject_array.forEach((project) => {
// //     let cc_variable_div = document.createElement("div");
// //     cc_variable_div.className = "cc";

// //     let c1_variable_div = document.createElement("div");
// //     c1_variable_div.className = "c1";

// //     let ca_variable_div = document.createElement("div");
// //     ca_variable_div.className = "ca";

// //     let img_tag = document.createElement("img");
// //     img_tag.src = "/assets/images/logo-devlens.svg";

// //     let cb_variable_div = document.createElement("div");
// //     cb_variable_div.className = "cb";

// //     let tt_variable_div = document.createElement("div");
// //     tt_variable_div.className = "tt";
// //     tt_variable_div.textContent = project.name;

// //     let pp_variable_div = document.createElement("div");
// //     pp_variable_div.className = "pp";
// //     pp_variable_div.textContent =
// //         project.description;
// //     let c2_variable_div = document.createElement("div");
// //     c2_variable_div.className = "c2";

// //     let rem_variable_div = document.createElement("div");
// //     rem_variable_div.className = "rem";
// //     rem_variable_div.textContent = "Remove";

// //     let outterDiv_variable_div = document.createElement("div");
// //     outterDiv_variable_div.className = "outterDiv";

// //     cc_variable_div.appendChild(c1_variable_div);
// //     cc_variable_div.appendChild(c2_variable_div);

// //     c1_variable_div.appendChild(ca_variable_div);
// //     c1_variable_div.appendChild(cb_variable_div);

// //     ca_variable_div.appendChild(img_tag);

// //     cb_variable_div.appendChild(tt_variable_div);
// //     cb_variable_div.appendChild(pp_variable_div);

// //     c2_variable_div.appendChild(rem_variable_div);
// //     c2_variable_div.appendChild(outterDiv_variable_div);

// //     c_variable_div.appendChild(cc_variable_div);

// //     console.log(project);
// // });

// //   } catch (error) {
// //     console.error("Failed to load project", error);
// //   }
// // };

// // document.addEventListener("DOMContentLoaded", loadAndRenderProjects);

// // c_variable_div.appendChild(c2_variable_div);

// // console.log(bProject_array);

// // let c_section = document.getElementById("third_section");

// // let first_box = document.createElement("div");

// // let text_first_box = document.createElement("p");
// // text_first_box.textContent = "This is the first box in the third section.";
// // first_box.appendChild(text_first_box);

// // c_section.appendChild(first_box);
