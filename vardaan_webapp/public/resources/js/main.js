

(function($) {
  "use strict";

  // Mobile Navigation
  if ($('.main-nav').length) {
    var $mobile_nav = $('.main-nav').clone().prop({
      class: 'mobile-nav d-lg-none'
    });
    $('body').append($mobile_nav);
    $('body').prepend('<button type="button" class="mobile-nav-toggle d-lg-none"><i class="fa fa-bars"></i></button>');
    $('body').append('<div class="mobile-nav-overly"></div>');

    $(document).on('click', '.mobile-nav-toggle', function(e) {
      $('body').toggleClass('mobile-nav-active');
      $('.mobile-nav-toggle i').toggleClass('fa-times fa-bars');
      $('.mobile-nav-overly').toggle();
    });

    $(document).on('click', '.mobile-nav .drop-down > a', function(e) {
      e.preventDefault();
      $(this).next().slideToggle(300);
      $(this).parent().toggleClass('active');
    });

    $(document).click(function(e) {
      var container = $(".mobile-nav, .mobile-nav-toggle");
      if (!container.is(e.target) && container.has(e.target).length === 0) {
        if ($('body').hasClass('mobile-nav-active')) {
          $('body').removeClass('mobile-nav-active');
          $('.mobile-nav-toggle i').toggleClass('fa-times fa-bars');
          $('.mobile-nav-overly').fadeOut();
        }
      }
    });
  } else if ($(".mobile-nav, .mobile-nav-toggle").length) {
    $(".mobile-nav, .mobile-nav-toggle").hide();
  }

//Slider
var carousel = $('#slider-1').owlCarousel({
                  animateOut: 'fadeOut',
                  animateIn: 'fadeIn',
                  autoplay: true,
                  loop:true,
                  margin:0,
                  nav: true,
                  dots: true,
                  autoplayTimeout: 3000,
                  autoHeight: false,
                  mouseDrag: false,
               autoplayHoverPause:true,
                  items: 1,
                  navText: [
                     "<i class=' owl-direction'></i>",
                     "<i class='owl-direction'></i>"
                  ]
});



//slider-2
var carousel = $('#slider-2').owlCarousel({
                  animateOut: 'fadeOut',
                  animateIn: 'fadeIn',
                  autoplay: true,
                  autoplayTimeout: 5000,
                  items: 1,
                  smartSpeed: 10000,
                  loop: true,
                 
});


  // Init AOS
  function aos_init() {
    AOS.init({
      duration: 1000,
      once: true
    });
  }
  $(window).on('load', function() {
    aos_init();
  });

})(jQuery);