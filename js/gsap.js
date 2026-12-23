gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.create({
  start: 0,
  end: "max",
  onUpdate: function (self) {
    if (self.direction === 1) {
      gsap.to("header", {
        yPercent: -100,
        duration: 0.4,
        overwrite: true,
      });
    } else {
      gsap.to("header", {
        yPercent: 0,
        duration: 0.4,
        overwrite: true,
      });
    }
  },
});
/*#con1*/
gsap
  .timeline()
  .from("#con1 h3", {
    y: 100,
    opacity: 0,
    duration: 1,
  })
  .from("#con1 img", {
    clipPath: "inset(100% 0 0 0)",
    duration: 2,
  })
  .from("#con1 .left p", {
    y: 200,
    opacity: 0,
    duration: 1,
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
    start: "top 90%",
    end: "top 60%",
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
    start: "top 90%",
    end: "top 70%",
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
      start: "top 70%;",
      end: "bottom top;",
      scrub: 1,
      duration: 1,
    },
  },
);
/*#con3*/
let logo = gsap.timeline({
  scrollTrigger: {
    trigger: "#con3",
    start: "top 90%",
    end: "top 60%",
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
  duration: 1,
  // stagger: 1,
});
logo.from("#con3 .navy", {
  y: 400,
  opacity: 0,
  duration: 1,
  // stagger: 1,
});
/*#con5 */
gsap.fromTo(
  "#con5 li:first-child",
  {
    y: 300,
  },
  {
    y: -200,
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
      end: "bottom 40%",
      scrub: 3,
    },
  },
);
gsap.from("#con5 h2", {
  opacity: 0,
  scrollTrigger: {
    trigger: "#con5",
    start: "top 80% ",
    end: "bottom top",
    scrub: 3,
  },
});
/*con6 */
gsap
  .timeline({
    scrollTrigger: {
      trigger: "#con6",
      start: "top 100% ",
      end: "top 60%",
      scrub: 3,
    },
  })
  .from("#con6 h2", {
    opacity: 0,
    y: 30,
    duration: 1,
  })
  .from("#con6 .black4", {
    x: 1000,
    duration: 6,
    ease: "power3.out",
  })
  .from("#con6 .black4 ul li", {
    opacity: 0,
    y: 30,
    stagger: 0.3,
    duration: 2,
  });
/*con7 */
let team = gsap.timeline({
  scrollTrigger: {
    trigger: "#con7",
    start: "top 100%",
    end: "top 60%",
    scrub: 3,
  },
});
team
  .from("#con7 .vertical2", {
    clipPath: "inset(0 0 100% 0)",
    duration: 1,
  })
  .from("#con7 .con7_img1", {
    clipPath: "inset(0 100% 0 0)",
    duration: 1,
  })
  .from("#con7 .con7_img2", {
    clipPath: "inset(100% 0 0 0)",
    duration: 1,
  })
  .from("#con7 h2", {
    x: 40,
    opacity: 0,
    stagger: 0.2,
  })
  .from("#con7 .txt1 h3", {
    x: 40,
    opacity: 0,
    stagger: 0.4,
    duration: 1,
  })
  .from("#con7 .txt1 p", {
    x: 40,
    opacity: 0,
    stagger: 0.6,
  })
  .from("#con7 .proposal1 a", {
    x: 40,
    opacity: 0,
    stagger: 0.8,
  });
/*#con8 */
gsap
  .timeline({
    scrollTrigger: {
      trigger: "#con8",
      start: "top 40%",
      toggleActions: "play none none reverse",
    },
  })
  .from("#con8 .left3 h2", {
    y: 50,
    opacity: 0,
    duration: 0.8,
  })
  .from(
    "#con8 .black5",
    {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.2,
      ease: "power3.inOut",
    },
    "-=0.4",
  )
  .from(
    "#con8 img",
    {
      x: (i) => (i % 2 === 0 ? -200 : 200),
      rotation: (i) => (i % 2 === 0 ? -10 : 10),
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: "power3.out",
    },
    "-=0.5",
  )
  .from(
    "#con8 .left3 li",
    {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
    },
    "-=0.8",
  )
  .from(
    "#con8 .right3 li",
    {
      x: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
    },
    "<",
  );
/*con9 */
gsap
  .timeline({
    scrollTrigger: {
      trigger: "#con9",
      start: "top 90%",
      end: "top 60%",
      toggleActions: "play none none reverse",
    },
  })
  .from("#con9 .app li:first-child", {
    clipPath: "inset(0 100% 0 0)",
    duration: 1.5,
    ease: "power3.inOut",
  })
  .from(
    "#con9 .app li:last-child",
    {
      clipPath: "inset(0 0 100% 0)",
      duration: 1.5,
      ease: "power3.inOut",
    },
    "-=1",
  )
  .from(
    "#con9 .black6",
    {
      scaleX: 0,
      transformOrigin: "center",
      duration: 1.2,
      ease: "power3.inOut",
    },
    "-=0.7",
  )
  .from("#con9 .app h3", {
    y: 50,
    opacity: 0,
    duration: 0.8,
  })
  .from(
    "#con9 .app p",
    {
      y: 50,
      opacity: 0,
      duration: 0.8,
    },
    "<",
  )
  .from(
    "#con9 h2",
    {
      y: 80,
      opacity: 0,
      duration: 1,
      clipPath: "inset(0 0 100% 0)",
    },
    "-=0.5",
  )
  .from("#con9 .wrap4 img", {
    opacity: 0,
    duration: 1,
  });

/*#con10 */
gsap.fromTo(
  "#con10",
  {
    backgroundColor: "#ffffff",
    color: "#222222",
  },
  {
    backgroundColor: "#303030",
    color: "#ffffff",
    ease: "none",
    scrollTrigger: {
      trigger: "#con10",
      start: "top 90%",
      end: "top 60%",
      scrub: 1,
    },
  },
);
gsap.fromTo(
  "#con10 .black7",
  {
    backgroundColor: "#000000",
  },
  {
    backgroundColor: "#ffffff",

    ease: "none",
    scrollTrigger: {
      trigger: "#con10",
      start: "top 70%",
      end: "top 30%",
      scrub: 3,
    },
  },
);
let end = gsap.timeline({
  scrollTrigger: {
    trigger: "#con10",
    start: "top 90%",
    end: "top 70%;",
    scrub: 1,
  },
});

end
  .from("#con10 .wrap5 img", {
    x: -80,
    opacity: 0,
    duration: 1,
  })
  .from(
    "#con10 > img",
    {
      x: 200,
      opacity: 0,
      duration: 1,
    },
    "<",
  )
  .from(
    "#con10 h2",
    {
      y: 200,
      opacity: 0,
      duration: 0.8,
    },
    "-=0.3",
  )
  .from("#con10 p", {
    y: 50,
    opacity: 0,
    stagger: 0.15,
  });
