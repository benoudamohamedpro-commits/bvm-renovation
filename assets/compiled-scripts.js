
      /*** GENERATED LOCALLY ***/

      (function () {
        var __sections__ = {};

        (function () {
          var element = document.getElementById("sections-script");
          var attribute = element ? element.getAttribute("data-sections") : "";
          var sections = attribute.split(",").filter(Boolean);

          for (var i = 0; i < sections.length; i++) {
            __sections__[sections[i]] = true;
          }
        })();

        (function () {
          if (!__sections__["main-collection"] && !Shopify.designMode) return;
          try {
            /* sections/main-collection.liquid */

  const url = new URL(window.location.href);
  if (url.hash) {
    document.addEventListener(
      'DOMContentLoaded',
      () => {
        const card = document.getElementById(url.hash.slice(1));
        if (card) {
          card.scrollIntoView({ behavior: 'instant' });
        }
      },
      { once: true }
    );
  }
          } catch (e) {
            console.error(e);
          }
        })();
})();