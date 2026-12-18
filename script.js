// Footer year + scroll-aware navigation using jQuery
$(function () {
  $('#year').text(new Date().getFullYear());

  const $links = $('.nav div a[href^="#"]');
  const sections = $links.map(function () {
    return { link: $(this), section: $($(this).attr('href')) };
  }).get().filter(item => item.section.length);

  function setActiveNavigation() {
    const headerHeight = $('header').outerHeight() || 0;
    const marker = headerHeight + 110;
    let active = sections[0];

    sections.forEach(function (item) {
      if (item.section.offset().top <= $(window).scrollTop() + marker) active = item;
    });

    if ($(window).scrollTop() + $(window).height() >= $(document).height() - 5) {
      active = sections[sections.length - 1];
    }

    sections.forEach(function (item) {
      const selected = item === active;
      item.link.toggleClass('active', selected);
      if (selected) item.link.attr('aria-current', 'location');
      else item.link.removeAttr('aria-current');
    });
  }

  $links.on('click', function () {
    const clicked = this;
    setTimeout(function () {
      $links.removeClass('active').removeAttr('aria-current');
      $(clicked).addClass('active').attr('aria-current', 'location');
    }, 80);
  });

  let ticking = false;
  $(window).on('scroll resize load', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      setActiveNavigation();
      ticking = false;
    });
  });

  setActiveNavigation();
});
