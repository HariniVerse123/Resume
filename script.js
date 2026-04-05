const texts = ["9.2 CGPA Student", "MHT-CET 91%", "Researcher", "Future Engineer"];
let i = 0, j = 0, deleting = false;

function type() {
    let current = texts[i];
    document.getElementById("typing").textContent = current.substring(0, j);

    if (!deleting && j++ === current.length) {
        deleting = true;
        setTimeout(type, 1000);
        return;
    }

    if (deleting && j-- === 0) {
        deleting = false;
        i = (i + 1) % texts.length;
    }

    setTimeout(type, deleting ? 50 : 100);
}
type();

tsParticles.load("particles-js", {
    particles: {
        number: { value: 40 },
        move: { enable: true },
        links: { enable: true }
    }
});