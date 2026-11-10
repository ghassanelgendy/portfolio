// Scroll-reveal for any element marked with data-reveal. A MutationObserver picks up
// elements rendered later (async data, route changes), so pages only need the attribute.

let baseDelay = 0;

// Lets the page wipe hold reveals back until the cover has moved out of the way.
export function setRevealBaseDelay(ms: number) {
    baseDelay = ms;
}

export function initReveal(): () => void {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return () => {};
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

    const root = document.documentElement;
    root.classList.add("reveal-on");

    const io = new IntersectionObserver(
        (entries) => {
            let order = 0;
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const el = entry.target as HTMLElement;
                // Stagger elements that enter in the same frame
                el.style.transitionDelay = `${baseDelay + Math.min(order, 8) * 70}ms`;
                el.classList.add("is-in");
                el.addEventListener("transitionend", () => { el.style.transitionDelay = ""; }, { once: true });
                io.unobserve(el);
                order++;
            }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.01 }
    );

    const watch = (node: Element) => {
        if (node.matches("[data-reveal]:not(.is-in)")) io.observe(node);
        node.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    };

    watch(document.body);
    const mo = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            mutation.addedNodes.forEach((node) => {
                if (node instanceof Element) watch(node);
            });
        }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
        io.disconnect();
        mo.disconnect();
        root.classList.remove("reveal-on");
    };
}
