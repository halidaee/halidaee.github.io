(function($) {
  "use strict"; // Start of use strict

  // Use native anchor navigation. CSS supplies the fixed-navbar offset.
  // This also preserves browser history and keyboard navigation.

  // Closes responsive menu when a scroll trigger link is clicked
  $('.js-scroll-trigger').click(function() {
    $('.navbar-collapse').collapse('hide');
  });

  // Activate scrollspy to add active class to navbar items on scroll
  $('body').scrollspy({
    target: '#sideNav',
    offset: 100
  });

})(jQuery); // End of use strict
