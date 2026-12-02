// Desktop only: keep these sidebar sections permanently open.
// On phones and tablets each section is its own screen in the menu, so
// the theme's normal behaviour (including Back) must be left alone.
(function () {
  var PINNED = ["Scans", "Scanner", "Results", "Administration"];
  var desktop = window.matchMedia("(min-width: 76.25em)"); // same breakpoint as the theme

  function updateSections() {
    var items = document.querySelectorAll(
      ".md-sidebar--primary .md-nav__item--nested"
    );
    items.forEach(function (item) {
      var toggle = item.querySelector(":scope > input.md-nav__toggle");
      var link = item.querySelector(":scope > .md-nav__link");
      if (!toggle || !link) return;
      if (PINNED.indexOf(link.textContent.trim()) === -1) return;

      if (desktop.matches) {
        toggle.checked = true;
        item.classList.add("qs-nav-pinned");
      } else if (item.classList.contains("qs-nav-pinned")) {
        // Changed from desktop to a smaller screen: restore the page's own state.
        toggle.checked = toggle.defaultChecked;
        item.classList.remove("qs-nav-pinned");
      }

      if (!toggle.dataset.qsPinned) {
        toggle.dataset.qsPinned = "1";
        toggle.addEventListener("change", function () {
          if (desktop.matches && !toggle.checked) toggle.checked = true;
        });
      }
    });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(updateSections); // works with navigation.instant
  } else {
    document.addEventListener("DOMContentLoaded", updateSections);
  }
  desktop.addEventListener("change", updateSections);
})();
