const myButton = document.getElementById("btn-back-to-top");

window.onscroll = function () {
    myButton.classList.remove("d-none");

    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        myButton.classList.add("show");
    } else {
        myButton.classList.remove("show");
    }
};

myButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});




document.addEventListener('DOMContentLoaded', function () {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active')
                observer.unobserve(entry.target)
            }
        })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    const revealElements = document.querySelectorAll('.reveal')
    revealElements.forEach(el => observer.observe(el))
})


/*****************************************Services******************************/

document.addEventListener('DOMContentLoaded', function () {

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll, .reveal');

    animatedElements.forEach(el => observer.observe(el));
});



/************************Portoflie********************/


document.addEventListener('DOMContentLoaded', () => {

    const filterButtons = document.querySelectorAll('.btn-filter');
    const projectItems = document.querySelectorAll('.project-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filterValue === 'all' || filterValue === category) {
                    item.classList.remove('d-none');
                    setTimeout(() => item.classList.add('visible'), 50);
                } else {
                    item.classList.add('d-none');
                    item.classList.remove('visible');
                }
            });
        });
    });


    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    projectItems.forEach(item => {
        observer.observe(item);
    });
});


document.addEventListener("DOMContentLoaded", function () {
    const ctaSection = document.getElementById('ctaSection');
    const observerOptions = {
        root: null,
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (ctaSection) {
        observer.observe(ctaSection);
    }
});

/***************************************** */

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,      // في الموبايل يعرض كارت واحد
    spaceBetween: 30,      // مسافة بين الكروت
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        992: {
            slidesPerView: 2, // في اللابتوب يعرض كارتين
        },
    },
});

/* --- 2. كود حركة الظهور عند السكرول (Scroll Reveal) --- */

// بنعمل مراقب (Observer) يشوف العنصر ظهر في الشاشة ولا لأ
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // لو العنصر ظهر في الشاشة
        if (entry.isIntersecting) {
            // ضيف كلاس active اللي بيخلي الـ Opacity 1
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1 // يبدأ الحركة لما 10% من السكشن يظهر
});

// بنحدد العنصر اللي هنراقبه
const hiddenElement = document.querySelector('.reveal-element');
observer.observe(hiddenElement);


/***********TEAM****************/

document.addEventListener("DOMContentLoaded", function () {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-up');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const hiddenElements = document.querySelectorAll('.reveal-on-scroll');

    hiddenElements.forEach((el) => observer.observe(el));
});

/***********************contact***********************/
document.addEventListener('DOMContentLoaded', function () {
    const section = document.getElementById('contact-section');
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-up-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (section) {
        observer.observe(section);
    }
});

/*****************************Footer***********************/

document.addEventListener("DOMContentLoaded", function () {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    const footer = document.querySelector('.reveal-footer');
    if (footer) {
        observer.observe(footer);
    }
});
