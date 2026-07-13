var width = $(window).width();

$(document).ready(function () {


    $('[data-toggle="tooltip"]').tooltip();


    $(function () {
        $("ul.dropdown-menu [data-toggle='dropdown']").on("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            $(this).siblings().toggleClass("show");


            if (!$(this).next().hasClass('show')) {
                $(this).parents('.dropdown-menu').first().find('.show').removeClass("show");
            }
            $(this).parents('li.nav-item.dropdown.show').on('hidden.bs.dropdown', function (e) {
                $('.dropdown-submenu .show').removeClass("show");
            });

        });
    });

    $(document).on("click", function (event) {
        if ($(this).width() <= 991) {
            var $trigger = $(".navbar");
            if ($trigger !== event.target && !$trigger.has(event.target).length) {
                $("#navbarContent").removeClass('show');
                $('.navbar-toggler').addClass("collapsed");
            }
        }
    });

    $('.search_box_popup .search_input').focus(function(){
        $('.search_box_popup .search_btn').css({
            'visibility':'visible',
            'opacity':'1'
        })
        $(this).css('margin-bottom','20px');
    })


    var scrollButton = $(".scroll_top");
    $(window).scroll(function () {
        if ($('body').css('direction') == 'ltr') {
            if ($(this).scrollTop() > 500) {
                scrollButton.css({
                    'opacity': '1',
                    'visibility': 'visible',
                    'left': '15px'
                })
            }
            else {
                scrollButton.css({
                    'opacity': '0',
                    'visibility': 'hidden',
                    'left': '0px'
                })
            }
        }
        else {
            if ($(this).scrollTop() > 500) {
                scrollButton.css({
                    'opacity': '1',
                    'visibility': 'visible',
                    'right': '15px'
                })
            }
            else {
                scrollButton.css({
                    'opacity': '0',
                    'visibility': 'hidden',
                    'right': '0px'
                })
            }
        }

    });

    scrollButton.click(function () {
        $("html,body").animate({ scrollTop: 0 }, 1000);
    });   



    $(window).scroll(function () {
        if ($(this).width() > 991) {
            var sc = $(this).scrollTop();
            if (sc > 10) {
                $('.headSection').css({'display': 'none'});
                $('.navbar').css({
                    'top': '0',
                    'box-shadow':'0px 3px 10px #0000001a'
                });
            }    
            else {
                $('.headSection').css({'display': 'block'});
                $('.navbar').css({
                    'top': '48px',
                    'box-shadow':'0px 3px 10px #0000001a'
                });
            }
        }
    });


    $(window).resize(function () {
        if ($(this).width() != width) {
            if ($(window).width() <= 991) {
                $('.headSection').css({'display': 'none'});
                $('.navbar').css({'top': '0'});
            } 
            else {
                $('.headSection').css({'display': 'block'});
                $('.navbar').css({'top': '48px'});
            }
            width = $(window).width();
        }
    });


    $(document).ready(function() {
        $('select').niceSelect();
    });


});


const second = 1000,
      minute = second * 60,
      hour = minute * 60,
      day = hour * 24;

let countDown = new Date('Dec 5, 2024 00:00:00').getTime(),
    x = setInterval(function() {

      let now = new Date().getTime(),
          distance = countDown - now;

      document.getElementById('days').innerText = Math.floor(distance / (day)),
        document.getElementById('hours').innerText = Math.floor((distance % (day)) / (hour)),
        document.getElementById('minutes').innerText = Math.floor((distance % (hour)) / (minute)),
        document.getElementById('seconds').innerText = Math.floor((distance % (minute)) / second);

}, second)












var current_fs, next_fs, previous_fs;
var left, opacity, scale;
var animating;
$(".next").click(function () {
  if (animating) return false;
  animating = true;

  current_fs = $(this).parent();
  next_fs = $(this).parent().next();
  $("#progressbar li").eq($("fieldset").index(next_fs)).addClass("active");
  next_fs.show();
  current_fs.animate(
    { opacity: 0 },
    {
      step: function (now, mx) {
        scale = 1 - (1 - now) * 0.2;
        left = now * 50 + "%";
        opacity = 1 - now;
        current_fs.css({
          transform: "scale(" + scale + ")",
        //   position: "absolute"
        });
        next_fs.css({ left: left, opacity: opacity });
      },
      duration: 800,
      complete: function () {
        current_fs.hide();
        animating = false;
      },
      easing: "easeInOutBack"
    }
  );
});

$(".previous").click(function () {
  if (animating) return false;
  animating = true;

  current_fs = $(this).parent();
  previous_fs = $(this).parent().prev();
  $("#progressbar li")
    .eq($("fieldset").index(current_fs))
    .removeClass("active");

  previous_fs.show();
  current_fs.animate(
    { opacity: 0 },
    {
      step: function (now, mx) {
        scale = 0.8 + (1 - now) * 0.2;
        left = (1 - now) * 50 + "%";
        opacity = 1 - now;
        current_fs.css({ left: left });
        previous_fs.css({
          transform: "scale(" + scale + ")",
          opacity: opacity
        });
      },
      duration: 800,
      complete: function () {
        current_fs.hide();
        animating = false;
      },
      easing: "easeInOutBack"
    }
  );
});

$(".submit").click(function () {
  return false;
});

