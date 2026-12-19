const projects = [
    {
        city: "Rostov-on-Don",
        district: "LCD admiral",
        area: "81 m2",
        time: "3.5 months",
        cost: "Upon request",
        image: "assets/images/admiral.png",
        alt: "Living room in Rostov-on-Don, Admiral"
    },
    {
        city: "Sochi",
        district: "Thieves",
        area: "105 m2",
        time: "4 months",
        cost: "Upon request",
        image: "assets/images/sochi.png",
        alt: "Living room in Sochi, Thieves"
    },
    {
        city: "Rostov-on-Don",
        district: "Patriotic",
        area: "93 m2",
        time: "3 months",
        cost: "Upon request",
        image: "assets/images/patriotic.png",
        alt: "Living room in Rostov-on-Don, Patriotic"
    }
];

const slider = document.querySelector(".projects");
const links = [...slider.querySelectorAll(".projects__link")];
const dots = [...slider.querySelectorAll(".projects__dot")];
const image = document.getElementById("project-image");

const fields = Object.fromEntries(
    ["city", "district", "area", "time", "cost"].map(name => [
        name, document.getElementById(name)
    ])
);

let currentSlide = 0;

function updateControls(items, activeClass) {
    items.forEach((item, index) => {
        const isCurrent = index === currentSlide;
        item.classList.toggle(activeClass, isCurrent);

        if (isCurrent) {
            item.setAttribute("aria-current", "true");
        } else {
            item.removeAttribute("aria-current");
        }
    });
}

function showSlide(index) {
    currentSlide = (index + projects.length) % projects.length;
    const project = projects[currentSlide];

    for (const [name, field] of Object.entries(fields)) {
        field.textContent = project[name];
    }

    image.src = project.image;
    image.alt = project.alt;

    updateControls(links, "projects__link--active");
    updateControls(dots, "projects__dot--active");
}

document.getElementById("previous").addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

document.getElementById("next").addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

[...links, ...dots].forEach(control => {
    control.addEventListener("click", event => {
        event.preventDefault();
        showSlide(Number(control.dataset.slide));
    });
});

slider.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        showSlide(currentSlide + (event.key === "ArrowRight" ? 1 : -1));
    }
});

projects.forEach(project => {
    const preloadedImage = new Image();
    preloadedImage.src = project.image;
});

showSlide(0);
