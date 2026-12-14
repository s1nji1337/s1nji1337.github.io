"use strict";

(function () {
    var slides = document.querySelectorAll(".slide-item");
    var track = document.getElementById("sliderTrack");
    var prevBtn = document.getElementById("prevBtn");
    var nextBtn = document.getElementById("nextBtn");
    var pager = document.getElementById("pager");
    var pageInfo = document.getElementById("pageInfo");
    var totalSlides = slides.length;
    var currentPage = 0;
    var itemsPerPage = 3;
    var totalPages = 1;

    function getItemsPerPage() {
        if (window.innerWidth <= 767) {
            return 1;
        }
        return 3;
    }

    function updateDots() {
        var i;
        var dots = pager.querySelectorAll(".dot");
        for (i = 0; i < dots.length; i += 1) {
            if (i === currentPage) {
                dots[i].className = "dot active";
            } else {
                dots[i].className = "dot";
            }
        }
        pageInfo.textContent = (currentPage + 1) + " / " + totalPages;
    }

    function renderPager() {
        var i;
        var dot;
        var dots = pager.querySelectorAll(".dot");

        for (i = 0; i < dots.length; i += 1) {
            pager.removeChild(dots[i]);
        }

        for (i = 0; i < totalPages; i += 1) {
            dot = document.createElement("button");
            dot.type = "button";
            dot.className = "dot" + (i === currentPage ? " active" : "");
            dot.setAttribute("aria-label", "Страница " + (i + 1));
            dot.setAttribute("data-page", i);
            dot.addEventListener("click", function () {
                var pageIndex = parseInt(this.getAttribute("data-page"), 10);
                goToPage(pageIndex);
            });
            pager.insertBefore(dot, pageInfo);
        }
        pageInfo.textContent = (currentPage + 1) + " / " + totalPages;
    }

    function updateSlider() {
        var offset = -(currentPage * 100);
        track.style.transform = "translateX(" + offset + "%)";
        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = currentPage === totalPages - 1;
        updateDots();
    }

    function goToPage(page) {
        if (page < 0) {
            currentPage = 0;
        } else if (page >= totalPages) {
            currentPage = totalPages - 1;
        } else {
            currentPage = page;
        }
        updateSlider();
    }

    function initSlider() {
        itemsPerPage = getItemsPerPage();
        totalPages = Math.ceil(totalSlides / itemsPerPage);
        if (currentPage >= totalPages) {
            currentPage = totalPages - 1;
        }
        renderPager();
        updateSlider();
    }

    prevBtn.addEventListener("click", function () {
        goToPage(currentPage - 1);
    });

    nextBtn.addEventListener("click", function () {
        goToPage(currentPage + 1);
    });

    window.addEventListener("resize", initSlider);

    initSlider();
}());
