$(function () {
    // page07 아코디언 메뉴 이벤트
    $("#page07 .left li.on .detail").show();

    $("#page07 .left li").on("click", function () {
        $("#page07 .left li").removeClass("on");
        $("#page07 .left li .detail").stop().slideUp(400);

        $(this).addClass("on");
        $(this).find(".detail").stop().slideDown(400);

        let i = $(this).index();

        $("#page07 .right li").removeClass("on");
        $("#page07 .right li").eq(i).addClass("on");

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


})