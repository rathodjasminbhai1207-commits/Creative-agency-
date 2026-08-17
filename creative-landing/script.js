/* =========================================================
   NOVA — PREMIUM EDITORIAL STUDIO
   STEP 3 — SCRIPT.JS
========================================================= */


/* =========================================================
   01. ELEMENTS
========================================================= */

const body = document.body;

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const fullscreenMenu = document.getElementById("fullscreenMenu");

const menuLinks = document.querySelectorAll(".menu-links a");

const heroArt = document.querySelector(".hero-art");
const heroObject = document.querySelector(".hero-object");

const projects = document.querySelectorAll(".project");

const backTop = document.querySelector(".back-top");


/* =========================================================
   02. CUSTOM CURSOR
========================================================= */

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let ringX = mouseX;
let ringY = mouseY;


if (
    window.matchMedia("(pointer: fine)").matches &&
    cursorDot &&
    cursorRing
) {

    window.addEventListener("mousemove", (event) => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;

    });


    function animateCursor() {

        ringX += (mouseX - ringX) * 0.14;
        ringY += (mouseY - ringY) * 0.14;

        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();


    /* Interactive elements */

    const cursorTargets = document.querySelectorAll(
        "a, button, .project, .capability"
    );


    cursorTargets.forEach((element) => {

        element.addEventListener("mouseenter", () => {

            cursorRing.classList.add("hover");

        });


        element.addEventListener("mouseleave", () => {

            cursorRing.classList.remove("hover");

        });

    });

}


/* =========================================================
   03. MENU
========================================================= */

function openMenu() {

    fullscreenMenu.classList.add("active");

    body.classList.add("menu-open");

    cursorRing?.classList.remove("hover");

    menuToggle.setAttribute(
        "aria-expanded",
        "true"
    );

}


function closeMenu() {

    fullscreenMenu.classList.remove("active");

    body.classList.remove("menu-open");

    cursorRing?.classList.remove("hover");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

}


if (menuToggle) {

    menuToggle.addEventListener(
        "click",
        openMenu
    );

}


if (menuClose) {

    menuClose.addEventListener(
        "click",
        closeMenu
    );

}


menuLinks.forEach((link) => {

    link.addEventListener(
        "click",
        closeMenu
    );

});


/* ESC key */

document.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Escape") {

            closeMenu();

        }

    }
);


/* =========================================================
   04. HERO MOUSE PARALLAX
========================================================= */

if (
    heroArt &&
    heroObject &&
    window.matchMedia("(pointer: fine)").matches
) {

    window.addEventListener(
        "mousemove",
        (event) => {

            const x =
                (event.clientX / window.innerWidth - 0.5);

            const y =
                (event.clientY / window.innerHeight - 0.5);


            const rotateY = x * 18;

            const rotateX = y * -14;


            heroObject.style.transform = `
                translate(-50%, -50%)
                rotateX(${rotateX - 12}deg)
                rotateY(${rotateY - 25}deg)
                rotateZ(10deg)
            `;


            heroArt.style.transform = `
                translate(
                    ${x * 18}px,
                    ${y * 18}px
                )
            `;

        }
    );

}


/* =========================================================
   05. PROJECT TILT
========================================================= */

projects.forEach((project) => {

    const visual =
        project.querySelector(".project-visual");


    if (!visual) return;


    if (
        window.matchMedia("(pointer: fine)").matches
    ) {

        visual.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    visual.getBoundingClientRect();


                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;


                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;


                const rotateX =
                    (y - centerY) / centerY * -2;


                const rotateY =
                    (x - centerX) / centerX * 2;


                visual.style.transform = `
                    perspective(1200px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                `;

            }
        );


        visual.addEventListener(
            "mouseleave",
            () => {

                visual.style.transform = `
                    perspective(1200px)
                    rotateX(0deg)
                    rotateY(0deg)
                `;

            }
        );

    }

});


/* =========================================================
   06. SCROLL REVEAL
========================================================= */

const revealElements = [

    ".intro-content",

    ".work-header",

    ".project",

    ".capabilities-title",

    ".capability",

    ".statement",

    ".contact-grid",

    ".footer"

];


revealElements.forEach((selector) => {

    document
        .querySelectorAll(selector)
        .forEach((element) => {

            element.classList.add("reveal");

        });

});


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12,

            rootMargin:
                "0px 0px -60px 0px"
        }
    );


document
    .querySelectorAll(".reveal")
    .forEach((element) => {

        revealObserver.observe(element);

    });


/* =========================================================
   07. CAPABILITY STAGGER
========================================================= */

const capabilities =
    document.querySelectorAll(".capability");


const capabilityObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (
                    entry.isIntersecting
                ) {

                    const rows =
                        Array.from(
                            capabilities
                        );


                    const index =
                        rows.indexOf(
                            entry.target
                        );


                    entry.target.style.transitionDelay =
                        `${index * 0.08}s`;


                    entry.target.classList.add(
                        "visible"
                    );


                    capabilityObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


capabilities.forEach((item) => {

    item.classList.add("reveal");

    capabilityObserver.observe(item);

});


/* =========================================================
   08. SCROLL PARALLAX
========================================================= */

const floatingText =
    document.querySelectorAll(
        ".floating-text"
    );


let ticking = false;


function updateParallax() {

    const scrollY =
        window.scrollY;


    if (heroArt) {

        const heroOffset =
            Math.min(
                scrollY * 0.12,
                90
            );


        heroArt.style.marginTop =
            `${heroOffset}px`;

    }


    floatingText.forEach(
        (element, index) => {

            const speed =
                index === 0
                    ? 0.08
                    : -0.06;


            element.style.transform =
                `translateY(${scrollY * speed}px)`;

        }
    );


    ticking = false;

}


window.addEventListener(
    "scroll",
    () => {

        if (!ticking) {

            window.requestAnimationFrame(
                updateParallax
            );

            ticking = true;

        }

    },
    {
        passive: true
    }
);


/* =========================================================
   09. MAGNETIC LINKS
========================================================= */

const magneticElements =
    document.querySelectorAll(
        ".email-link, .line-link, .back-top"
    );


if (
    window.matchMedia("(pointer: fine)").matches
) {

    magneticElements.forEach(
        (element) => {

            element.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        element.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left -
                        rect.width / 2;


                    const y =
                        event.clientY -
                        rect.top -
                        rect.height / 2;


                    element.style.transform =
                        `translate(
                            ${x * 0.12}px,
                            ${y * 0.12}px
                        )`;

                }
            );


            element.addEventListener(
                "mouseleave",
                () => {

                    element.style.transform =
                        "translate(0, 0)";

                }
            );

        }
    );

}


/* =========================================================
   10. BACK TO TOP
========================================================= */

if (backTop) {

    backTop.addEventListener(
        "click",
        (event) => {

            event.preventDefault();


            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================================
   11. SMOOTH ANCHOR SCROLL
========================================================= */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach((link) => {

        link.addEventListener(
            "click",
            (event) => {

                const targetId =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !targetId ||
                    targetId === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) {

                    return;

                }


                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    });


/* =========================================================
   12. KEYBOARD ACCESS
========================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Tab"
        ) {

            body.classList.add(
                "keyboard-user"
            );

        }

    }
);


/* =========================================================
   13. WINDOW RESIZE
========================================================= */

let resizeTimer;


window.addEventListener(
    "resize",
    () => {

        clearTimeout(resizeTimer);


        resizeTimer =
            setTimeout(() => {

                if (
                    window.innerWidth <= 800 &&
                    fullscreenMenu.classList.contains(
                        "active"
                    )
                ) {

                    closeMenu();

                }

            }, 150);

    }
);


/* =========================================================
   14. PAGE LOAD
========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "page-loaded"
        );


        /*
         * Small initial hero entrance
         */

        if (heroArt) {

            heroArt.style.opacity = "0";


            requestAnimationFrame(
                () => {

                    heroArt.style.transition =
                        "opacity 1.2s ease";

                    heroArt.style.opacity = "1";

                }
            );

        }

    }
);


/* =========================================================
   15. IMAGE LAZY LOADING SUPPORT
========================================================= */

document
    .querySelectorAll("img")
    .forEach((image) => {

        image.loading = "lazy";

    });


/* =========================================================
   16. DEBUG
========================================================= */

console.log(
    "%c NOVA STUDIO ",
    "background:#111;color:#d8ff00;padding:8px 12px;font-weight:bold;"
);

console.log(
    "Creative experience initialized."
);