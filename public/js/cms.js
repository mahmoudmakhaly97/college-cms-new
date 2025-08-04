// start cms (starApi)
// ###################################### admission-and-registration page ######################################
//1--banner--
fetch("http://localhost:1337/api/admission-registeration-bannet-texts")
  .then((response) => response.json())
  .then((json) => {
    const data = json.data;

    // Check that the array has at least one item
    if (data.length > 0) {
      const bannerText = data[0].bannerText; // ✅ Correct access to the "banner" field
      document.getElementById("admission-title").innerText = bannerText.trim();
    }
  })
  .catch((error) => {
    console.error("Error fetching admission data:", error);
  });
//1--description--
fetch("http://localhost:1337/api/admission-registeration-descriptions")
  .then((response) => response.json())
  .then((json) => {
    const data = json.data;

    // Check that the array has at least one item
    if (data.length > 0) {
      const desc = data[0].AdmissionRegisterationDescription; // ✅ Correct access to the "banner" field
      document.getElementById("first-resgistration-description").innerText =
        desc.trim();
    }
  })
  .catch((error) => {
    console.error("Error fetching admission data:", error);
  });
fetch("http://localhost:1337/api/admission-registeration-descriptions")
  .then((response) => response.json())
  .then((json) => {
    const data = json.data;

    // Check that the array has at least one item
    if (data.length > 0) {
      const desc = data[1].AdmissionRegisterationDescription; // ✅ Correct access to the "banner" field
      document.getElementById("second-resgistration-description").innerText =
        desc.trim();
    }
  })
  .catch((error) => {
    console.error("Error fetching admission data:", error);
  });
//2--accordion section --
fetch("http://localhost:1337/api/accordions?populate=*")
  .then((response) => response.json())
  .then((data) => {
    const accordion = document.getElementById("accordionExample");

    data.data.forEach((item, index) => {
      const title = item.title;
      const listItems = item.listIitem;
      const collapseId = `collapse${index + 1}`;
      const headingId = `heading${index + 1}`;

      const accordionItem = document.createElement("div");
      accordionItem.className = "accordion-item";

      accordionItem.innerHTML = `
        <h2 class="accordion-header" id="${headingId}">
          <button
class="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#${collapseId}"
            aria-expanded="false"
            aria-controls="${collapseId}"
          >
            <h3>${title}</h3>
          </button>
        </h2>
        <div
          id="${collapseId}"
class="accordion-collapse collapse"
          aria-labelledby="${headingId}"
          data-bs-parent="#accordionExample"
        >
          <div class="accordion-body">
            <ul>
              ${
                Array.isArray(listItems)
                  ? listItems
                      .map((li) => `<li class="mb-2">${li.text}</li>`)
                      .join("")
                  : ""
              }
            </ul>
          </div>
        </div>
      `;

      accordion.appendChild(accordionItem);
    });
  })
  .catch((error) => {
    console.error("Error loading accordion data:", error);
  });
// navbar
fetch("http://localhost:1337/api/menu-items?populate=*")
  .then((res) => res.json())
  .then((data) => {
    // Optional: filter items by a category
    const menuItems = data.data;
    console.log("menuItems,", menuItems);

    // Find the target menu
    const targetMenu = document.querySelector(
      'ul[data-menu="academic-programs"]'
    );
    if (!targetMenu) return;

    menuItems.forEach((item) => {
      const { title, url } = item;

      // Create <li><a></a></li>
      const li = document.createElement("li");
      li.className = "nav-item";

      const a = document.createElement("a");
      a.className = "nav-link";
      a.href = url;
      a.textContent = title;

      li.appendChild(a);
      const lastLi = targetMenu.lastElementChild;
      targetMenu.insertBefore(li, lastLi);
    });
  })
  .catch((err) => {
    console.error("Error loading menu items from Strapi:", err);
  });
