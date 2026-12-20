$(function () {
  const $headerMobile = $("#headerMobile");

  const updateHeader = () =>
    $headerMobile.toggleClass("is-scrolled", $(window).scrollTop() > 0);

  if ($headerMobile.length) {
    $(window).on("scroll", updateHeader);
    updateHeader();
  }

  const $mobileSectionLinks = $(".mobile-bar-sections a");

  const syncMobileActive = () => {
    const activeHref = $("#secondaryNav a.active").attr("href");
    $mobileSectionLinks.each(function () {
      $(this).toggleClass(
        "active",
        !!activeHref && $(this).attr("href") === activeHref,
      );
    });
  };

  document.body.addEventListener("activate.bs.scrollspy", syncMobileActive);
  syncMobileActive();

  const $sectionsToggle = $("#mobileSectionsToggle");
  const $sectionsPanel = $("#mobileSectionsPanel");
  const $sectionsClose = $("#mobileSectionsClose");
  const $contactToggle = $("#mobileContactToggle");
  const $contactPanel = $("#mobileContactPanel");

  const setOpen = ($button, $panel, open) => {
    $panel.prop("hidden", !open);
    $button.attr("aria-expanded", String(open));
  };

  const closeAll = () => {
    setOpen($sectionsToggle, $sectionsPanel, false);
    setOpen($contactToggle, $contactPanel, false);
  };

  const togglePanel = ($button, $panel) => {
    const willOpen = $panel.prop("hidden");
    closeAll();
    setOpen($button, $panel, willOpen);
  };

  $sectionsToggle.on("click", () =>
    togglePanel($sectionsToggle, $sectionsPanel),
  );
  $contactToggle.on("click", () => togglePanel($contactToggle, $contactPanel));
  $sectionsClose.on("click", closeAll);
  $sectionsPanel.on("click", "a", closeAll);
});
