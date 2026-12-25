const revealItems = document.querySelectorAll(
    "header, footer, " +
    "main > :is(h2, h3, p, img, ul, table, form, audio, video), " +
    ".home-section > :is(h2, p, ul, img, video), " +
    "[class$='-hero'] > *"
);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window && Element.prototype.animate) {
  
    const show = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting || target.style.opacity !== "0") return;


            let start = { opacity: 0, translate: "0 48px" };
            let end = { opacity: 1, translate: "0 0" };

            if (target.matches("img:not([class$='-hero'] > img)")) {
                start = { opacity: 0, scale: "0.88" };
                end = { opacity: 1, scale: "1" };
            }

            target.style.opacity = "";
            target.animate(
                [start, end],
                { duration: 600, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)" }
            );
        });
    }, { rootMargin: "0px 0px -32px 0px" });

   
    const reset = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) target.style.opacity = "0";
        });
    }, { rootMargin: "100px 0px" });

    revealItems.forEach((element) => {
        element.style.opacity = "0";
        show.observe(element);
        reset.observe(element);
    });
}
const herePath = location.pathname.replace(/\/$/, "/index.html");

document.querySelectorAll("nav a").forEach((link) => {
    if (link.pathname === herePath) link.setAttribute("aria-current", "page");
});