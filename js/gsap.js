gsap.registerPlugin(ScrollTrigger);
/*#con1*/
gsap
  .timeline()
  .from("#con1 h3", {
    y: 100,
    opacity: 0,
    duration: 1,
  })
  .from("#con1 .left p", {
    y: 200,
    opacity: 0,
    duration: 1,
  })
  .from("#con1 img", {
    clipPath: "inset(100% 0 0 0)",
    duration: 2,
  });
gsap
  .timeline()
  .from(
    "#con1 .topLine",
    {
      scaleX: 0,
      duration: 0.5,
      ease: "none",
    },
    2,
  )
  .from("#con1 .rightLine", {
    scaleY: 0,
    duration: 0.5,
    ease: "none",
  })
  .from("#con1 .bottomLine", {
    scaleX: 0,
    duration: 0.5,
    ease: "none",
  })
  .from("#con1 .leftLine", {
    scaleY: 0,
    duration: 0.5,
    ease: "none",
  });
gsap.timeline().from(
  "#con1 .info li",
  {
    y: 100,
    opacity: 0,
    stagger: 0.15,
  },
  4,
);
/*#con2 */
gsap.timeline().from("#con2 .black", {
  clipPath: "inset(0 100% 0 0)",
  ease: "none",
  scrollTrigger: {
    trigger: "#con2",
    start: "top 80%",
    end: "top 30%",
    scrub: 1,
  },
});
gsap.from("#con2 .txt > ul > li", {
  y: 200,
  opacity: 0,
  stagger: 3,
  duration: 1,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#con2 .up",
    start: "top 80%",
    end: "top 30%",
    scrub: 1,
    duration: 1,
  },
});
gsap.fromTo(
  "#con2 .vertical",
  {
    y: 80,
  },
  {
    y: -80,
    ease: "none",
    scrollTrigger: {
      trigger: "#con2",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
  },
);
/*#con3*/
let logo = gsap.timeline({
  scrollTrigger: {
    trigger: "#con3",
    start: "top 90%",
    end: "bottom 50%",
    scrub: 3,
  },
});
logo.from(
  "#con3 .right1 img:first-child",
  {
    x: -1050,
    y: 80,
    duration: 3,
    scale: 2,
  },
  3,
);
logo.from(
  "#con3 .right1 img:nth-of-type(2)",
  {
    x: -1050,
    y: 200,
    duration: 3,
    stagger: 1,
    scale: 2,
  },
  3,
);
logo.from(
  "#con3 .right1 img:nth-of-type(3)",
  {
    x: -50,
    y: 800,
    duration: 3,
    stagger: 1,
    scale: 2,
  },
  3,
);
logo.from("#con3 .purple", {
  y: 200,
  opacity: 0,
  duration: 2,
  stagger: 1,
});
logo.from("#con3 .navy", {
  y: 400,
  opacity: 0,
  duration: 2,
  stagger: 1,
});
/*#con5 */
gsap.fromTo(
  "#con5 li:first-child",
  {
    y: 300,
  },
  {
    y: -700,
    ease: "none",
    duration: 1,
    scrollTrigger: {
      trigger: "#con5",
      start: "top 60% ",
      end: "bottom top",
      scrub: 3,
    },
  },
);
gsap.fromTo(
  "#con5 li:last-child",
  {
    y: -200,
  },
  {
    y: 500,
    ease: "none",
    duration: 1,
    scrollTrigger: {
      trigger: "#con5",
      start: "top 60% ",
      end: "bottom top",
      scrub: 3,
    },
  },
);
