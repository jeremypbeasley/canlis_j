$(document).ready(function() {

  console.log("Main.js initialized")

  // Drone video on home page

  $("#bgvid").fadeTo( 600, 1 );

  // Jose/Pepe SK8R Feature

  function sk8r() {
    $('.sk8r').addClass( "sk8r_starting" );
    $('.sk8r_movement').addClass( "moving" );
    setTimeout(function(){
      $('.sk8r').removeClass( "sk8r_starting" );
      $('.sk8r_movement').removeClass( "moving" );
    }, 2500);
  }

  $('.wineStaff:last-of-type').click(function() {
    sk8r();
  });

  // Mobile Nav

  $('.GlobalNav.ShowMobile').hide();

  var navOpen = false;
  $('.NavHamburger').click(function() {
    if (!navOpen) {
      $('.GlobalNav').show();
      $('.GlobalNav').addClass("Open");
      $(this).addClass("Open");
      navOpen = true;
    } else {
      $('.GlobalNav').removeClass("Open");
      $(this).removeClass("Open");
      setTimeout(function(){
        $('.GlobalNav').hide();
        navOpen = false;
      }, 400);
    }
  });

  // Announcement

  // Only show Announcement on the home page
  if (document.body.classList.contains('home')) {
    console.log("Announcement: On");
    $('.Announcement').show();
    $('.Announcement').addClass('active');
  }

  // Closes the popup and set the cookie
  $(document.body).on('click', '.Announcement .CloseButton, .AnnouncementOverlay, .AnnouncementLink', function(){
    $('.Announcement').hide();
    $('.Announcement').removeClass('active');
    console.log("Announcement: Off");
  });

  // Long descriptions on /familymeal



  // Popup

  // $(document.body).on('click', '.OrderLink', function(){
  //   var order_link = $(this).attr('data-link');
  //   var order_type = $(this).attr('data-order-type');
  //   var order_msg = $(this).attr('data-order-msg');
  //   console.log(order_link);
  //   console.log("ORDER TYPE: " + order_type);
  //   console.log("ORDER MSG: " + order_msg);
  //   $('.Popup').show();
  //   $('.Popup').addClass('active');
  //   $('#PopupButtonLink').attr('href', order_link);
  //   $('#PopupBody').html(order_msg);
  // });
  //
  // // Closes the popup
  // $(document.body).on('click', '.Popup .CloseButton, .PopupOverlay', function(){
  //   $('.Popup').hide();
  //   $('.Popup').removeClass('active');
  //   console.log("Popup: Off");
  // });

});

/* CAROUSELS */

$(document).ready(function() {

  $('.Carousel').not('.slick-initialized').each(function() {

    var carousel = $(this);
    var reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    carousel.slick({
      infinite: true,
      autoplay: !reducedMotion,
      autoplaySpeed: 0,
      speed: reducedMotion ? 0 : Number(carousel.data('speed')) || 6000,
      cssEase: 'linear',
      slidesToShow: 1,
      slidesToScroll: 1,
      variableWidth: true,
      adaptiveHeight: false,
      arrows: false,
      dots: false,
      swipe: true,
      swipeToSlide: true,
      draggable: true,
      touchMove: true,
      touchThreshold: 10,
      pauseOnHover: false,
      pauseOnFocus: false,
      accessibility: true,
      rows: 0
    });

    carousel.find('img').on('load', function() {
      carousel.slick('setPosition');
    });

  });

});
