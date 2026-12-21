$(function () {

    gsap.registerPlugin(ScrollTrigger);

    // ==================== PAGE 01 ====================
    const tl01 = gsap.timeline();

    tl01.from("#page01 header li", {
        opacity: 0,
        y: -40,
        duration: 0.5,
        stagger: 0.1
    })
        .from("#page01 .txt1", {
            opacity: 0,
            y: 30,
            duration: 0.8
        })
        .from("#page01 .txt2", {
            opacity: 0,
            y: 30,
            duration: 0.8
        });


    // ==================== PAGE 02 ====================
    const tl02 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page02",
            start: "top 70%",
            toggleActions: "play reset play reset"
        }
    });

    tl02.from("#page02 .center-line", {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1
    })
        .from("#page02 .left", {
            opacity: 0,
            x: -100,
            duration: 0.8
        })
        .from("#page02 .right", {
            opacity: 0,
            x: 100,
            duration: 0.8
        }, "<");


    // ==================== PAGE 03 ====================
    gsap.set("#page03 .logo-bottom", {
        strokeDasharray: 300,
        strokeDashoffset: -300
    });

    gsap.set("#page03 .logo-top", {
        strokeDasharray: 600,
        strokeDashoffset: 600
    });

    const tl03 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page03",
            start: "top 70%",
            toggleActions: "play reset play reset"
        }
    });

    tl03.from("#page03 h2, #page03 .logo-bg", {
        opacity: 0,
        duration: 0.6
    })
        .to("#page03 .logo-bottom", {
            strokeDashoffset: 0,
            duration: 0.8,
            ease: "none"
        })
        .to("#page03 .logo-top", {
            strokeDashoffset: 0,
            duration: 1,
            ease: "none"
        })
        .from("#page03 .right > h3", {
            opacity: 0,
            y: 20,
            duration: 0.6
        })
        .from("#page03 .middle li", {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.15
        })
        .from("#page03 .bottom h3", {
            opacity: 0,
            duration: 0.5
        })
        .from("#page03 .gridbox li", {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.15
        });


    // ==================== PAGE 04 ====================
    const tl04 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page04",
            start: "top 70%",
            toggleActions: "play none none reset"
        }
    });

    tl04.fromTo("#page04 h2", {
        opacity: 0
    }, {
        opacity: 1,
        duration: 0.6
    })
        .fromTo("#page04 li:nth-child(1)", {
            opacity: 0
        }, {
            opacity: 1,
            duration: 0.5
        })
        .fromTo("#page04 li:nth-child(3)", {
            opacity: 0
        }, {
            opacity: 1,
            duration: 0.5
        })
        .fromTo("#page04 li:nth-child(2)", {
            opacity: 0
        }, {
            opacity: 1,
            duration: 0.5
        })
        .fromTo("#page04 li:nth-child(4)", {
            opacity: 0
        }, {
            opacity: 1,
            duration: 0.5
        });

    // ==================== PAGE 05 ====================
    const tl05 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page05",
            start: "top 70%",
            toggleActions: "play reset play reset"
        },
        onStart: function () {
            $("#page05 ul li").css("pointer-events", "none");
        },
        onComplete: function () {
            $("#page05 ul li").css("pointer-events", "auto");
        }
    });

    tl05.from("#page05 h2", {
        opacity: 0,
        y: 30,
        duration: 0.6
    })
        .fromTo("#page05 li:nth-child(1)", {
            opacity: 0,
            x: -100,
            y: -50
        }, {
            opacity: 1,
            x: 100,
            y: -50,
            duration: 0.8,
            clearProps: "transform"
        })
        .fromTo("#page05 li:nth-child(2)", {
            opacity: 0,
            x: 100,
            y: 50
        }, {
            opacity: 1,
            x: -100,
            y: 50,
            duration: 0.8,
            clearProps: "transform"
        }, "<");

    // ==================== PAGE 06 ====================
    const tl06 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page06",
            start: "top 70%",
            toggleActions: "play reset play reset"
        }
    });

    tl06.from("#page06 h2", {
        opacity: 0,
        y: 30,
        duration: 0.6
    })
        .from("#page06 ul li", {
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.2
        });


    // ==================== PAGE 07 ====================
    const tl07 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page07",
            start: "top 70%",
            toggleActions: "play reset play reset"
        }
    });

    tl07.from("#page07 h2", {
        opacity: 0,
        y: 30,
        duration: 0.6
    })
        .from("#page07 .left > li", {
            opacity: 0,
            x: -50,
            duration: 0.5,
            stagger: 0.15
        })
        .from("#page07 .right", {
            opacity: 0,
            x: 50,
            duration: 0.8
        });

    // page07 아코디언 메뉴 이벤트
    $("#page07 .left li.on .detail").show();

    $("#page07 .left li").on("click", function () {
        $("#page07 .left li").removeClass("on");
        $("#page07 .left li .detail").stop().slideUp(400);

        $(this).addClass("on");
        $(this).find(".detail").stop().slideDown(400);

        let i = $(this).index();

        $("#page07 .right li").removeClass("on").hide();
        $("#page07 .right li").eq(i).addClass("on").hide().fadeIn(400);

        $("#page07 .right .plan").hide();
        $("#page07 .right .thumbnail").show();
        $("#page07 .planning-btn").text("PLANNING");

    });

    // page07 기획내용 버튼 클릭 이벤트
    $("#page07 .planning-btn").on("click", function () {
        if ($(this).text() == "PLANNING") {

            $("#page07 .right li.on .thumbnail").hide();
            $("#page07 .right li.on .plan").fadeIn(300);

            $(this).text("PREVIEW");

        } else {

            $("#page07 .right li.on .plan").hide();
            $("#page07 .right li.on .thumbnail").fadeIn(300);

            $(this).text("PLANNING");
        }
    })

    $("#page07 .planning-btn").on("click", function (e) {
        e.stopPropagation();
    });

    // ==================== PAGE 08 ====================
    // page08 일러스트 클릭 이벤트
    $("#page08 .small li").on("click", function () {
        $("#page08 .ai .left img.on").stop().fadeOut(400);
        $("#page08 .ai .left img").removeClass("on");

        $("#page08 .ai .left img").eq($(this).index())
            .addClass("on").stop().fadeIn(400);


        $("#page08 .title-box p.on").stop().fadeOut(400);
        $("#page08 .title-box p").removeClass("on");

        $("#page08 .title-box p").eq($(this).index())
            .addClass("on").stop().fadeIn(400);
        // let i = $(this).index()

        // $("#page08 .ai .left img").stop(true, true).hide()
        // $("#page08 .ai .left img").eq(i).fadeIn()
    })

    const tl08 = gsap.timeline({
        scrollTrigger: {
            trigger: "#page08",
            start: "top 70%",
            toggleActions: "play reset play reset"
        }
    });

    tl08.from("#page08 h2", {
        opacity: 0,
        y: 30,
        duration: 0.6
    })
        .from("#page08 .ai .left", {
            opacity: 0,
            x: -50,
            duration: 0.8
        })
        .from("#page08 .ai .right", {
            opacity: 0,
            x: 50,
            duration: 0.8
        }, "<")
        .from("#page08 .small li", {
            opacity: 0,
            duration: 0.4,
            stagger: 0.1
        })
        .from("#page08 .app", {
            opacity: 0,
            y: 50,
            duration: 0.8
        });

})
