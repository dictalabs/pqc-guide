// Keep these sidebar sections permanently open (they cannot be collapsed).
// All other sections stay closed and open with a click as usual.
(function () {
  var PINNED = ["Scans", "Scanner", "Results", "Administration"];

  function pinSections() {
    var items = document.querySelectorAll(
      ".md-sidebar--primary .md-nav__item--nested"
    );
    items.forEach(function (item) {
      var toggle = item.querySelector(":scope > input.md-nav__toggle");
      var link = item.querySelector(":scope > .md-nav__link");
      if (!toggle || !link) return;
      if (PINNED.indexOf(link.textContent.trim()) === -1) return;
      toggle.checked = true;
      item.classList.add("qs-nav-pinned");
      if (!toggle.dataset.qsPinned) {
        toggle.dataset.qsPinned = "1";
        toggle.addEventListener("change", function () {
          if (!toggle.checked) toggle.checked = true;
        });
      }
    });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(pinSections); // works with navigation.instant
  } else {
    document.addEventListener("DOMContentLoaded", pinSections);
  }
})();
