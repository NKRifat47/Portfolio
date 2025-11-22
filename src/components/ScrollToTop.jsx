// src/components/ScrollToTop.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // If URL contains a hash like #about
        if (hash) {
            const id = hash.replace("#", "");

            setTimeout(() => {
                const el = document.getElementById(id);
                if (el) {
                    el.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }, 80);

            return;
        }

        // Default: scroll to top on normal page change
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });
    }, [pathname, hash]);

    return null;
}
