$(function () {
  /*header */
  $(".gnb li").on("mouseover", function () {
    $(this).addClass("on");
    $(this).children(".lnb").addClass("on");
  });
  $(".gnb li").on("mouseout", function () {
    $(this).removeClass("on");
    $(this).children(".lnb").removeClass("on");
  });
  $(".lnb li").on("mouseover", function () {
    $(this).addClass("on");
  });
  $(".lnb li").on("mouseout", function () {
    $(this).removeClass("on");
  });
  /*con4 */
  var swiper = new Swiper("#con4 .mySwiper", {
    grabCursor: true,
    loop: true,
    speed: 1000,
    slidesPerView: 1,
    slidesPerGroup: 1,

    effect: "creative",
    creativeEffect: {
      prev: {
        shadow: true,
        translate: [0, 0, -400],
      },
      next: {
        translate: ["100%", 0, 0],
      },
    },

    on: {
      init: function () {
        $(".black2 li").removeClass("on").eq(this.realIndex).addClass("on");
      },

      slideChange: function () {
        console.log("activeIndex:", this.activeIndex);
        console.log("realIndex:", this.realIndex);

        $(".black2 li").removeClass("on").eq(this.realIndex).addClass("on");
      },
    },
  });
  $("#con4 .black2 li").on("mouseenter", function () {
    let i = $(this).index();

    swiper.slideToLoop(i, 2000);
  });

  /*con6 */
  var swiper2 = new Swiper("#con6 .mySwiper", {
    grabCursor: true,
    loop: true,
    speed: 1000,
    effect: "fade",
    fadeEffect: {
      crossFade: true,
    },

    on: {
      init: function () {
        $("#con6 .black4 li")
          .removeClass("on")
          .eq(this.realIndex)
          .addClass("on");
      },

      realIndexChange: function () {
        $("#con6 .black4 li")
          .removeClass("on")
          .eq(this.realIndex)
          .addClass("on");
      },
    },
  });

  $("#con6 .black4 li").on("mouseenter", function () {
    let i = $(this).index();

    swiper2.slideToLoop(i);
  });
  /*con8 */
  $("#con8 .left3 li").on("click", function (e) {
    e.preventDefault();
    i = $(this).index();
    console.log(i);
    $(".bg").show();
    $(".bg .modal ul li").hide();
    $(".bg .modal ul li").eq(i).show();
  });
  $("#con8 .modal").on("click", function (e) {
    e.preventDefault();
    $(".bg").hide();
  });
});
