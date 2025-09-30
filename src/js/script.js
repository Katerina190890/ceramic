import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import JustValidate from 'just-validate';


import "purecss/build/grids-min.css";
import "purecss/build/grids-responsive-min.css";
import "../sass/style.scss";

const burger = document.querySelector(".burger"),
    close = document.querySelector(".header__menu-close"),
    menu = document.querySelector(".header__menu");

burger.addEventListener("click", () => {
    menu.classList.add("header__menu_active");
    document.body.style.overflow = "hidden";
});

close.addEventListener("click", () => {
    menu.classList.remove("header__menu_active");
    document.body.style.overflow = "";
});

try {
    new Swiper('.works__slider', {
        slidesPerView: 1,
        loop: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: '.icon-right-open',
            prevEl: '.icon-left-open',
        },
        breakpoints: {
            // when window width is >= 1220px
            1200: {
                slidesPerView: 3,
                spaceBetween: 5
            },
            1920: {
                spaceBetween: 35
            },
        },
        modules: [Navigation, Pagination],

    });
}
catch (e) { }

try {
    const tabs = document.querySelectorAll(".catalog__tab");
    const contents = document.querySelectorAll(".catalog__content-item");

    tabs.forEach((tab, index) => {
        tab.addEventListener("click", () => {
            // Удаляем активный класс у всех табов и контента
            tabs.forEach((t) => t.classList.remove("catalog__tab_active"));
            contents.forEach((c) => (c.style.display = "none"));

            // Добавляем активный класс к нажатому табу и показываем соответствующий контент
            tab.classList.add("catalog__tab_active");
            contents[index].style.display = "flex";
        });
    });

    // Показываем первый контент при загрузке
    contents.forEach((c, i) => (c.style.display = i === 0 ? "flex" : "none"));
} catch (e) { }

try {
    const validator = new JustValidate('.touch__form');

    validator.addField('#name', [
        {
            rule: 'required',
        },
        {
            rule: 'minLength',
            value: 3,
            errorMessage: 'Message should be more than 3 letters.',
        },
    ])
        .addField('#email', [
            {
                rule: 'required',
            },
            {
                rule: 'email',
                value: 3,
                errorMessage: 'email should exist @',
            },
        ])
        .addField('#question', [
            {
                rule: 'required',
            },
            {
                rule: 'minLength',
                value: 5,
            },

        ], {
            errorsContainer: document
                .querySelector("#question")
                .parentElement.querySelector(".error-message")
        })
        .addField('#checkbox', [
            {
                rule: 'required',
            },
            {
                rule: 'minLength',
                value: 5,
            },
        ], {
            errorsContainer: document
                .querySelector("#checkbox")
                .parentElement.parentElement.querySelector(".checkbox-error-message")
        }
        )
        .onSuccess((event) => {
            const form = event.currentTarget;
            const formData = new FormData(form);

            fetch("https://jsonplaceholder.typicode.com/posts", {
                method: "POST",
                body: formData,
            }).then(res => res.json()).then(data => {
                console.log("success", data);
                form.reset();
            })
        });



} catch (e) {

}

try {
    const validator2 = new JustValidate(".footer__form")

    validator2.addField("#footer__email", [
        {
            rule: 'required',
        },
        {
            rule: 'email',
            value: 3,
            errorMessage: 'email should exist @',
        },
    ],
        {
            errorsContainer: document
                .querySelector("#footer__email")
                .parentElement.querySelector(".email-error-message"),
        }
    )
    validator2.addField('.footer__checkbox', [
        {
            rule: 'required',
        },

    ],
        {
            errorsContainer: document
                .querySelector("#footer__checkbox")
                .parentElement.querySelector(".checkbox-error-message"),
        }
    )
} catch (e) {

}



let userName = John;
let userNumber = 25;
userNumber =24;

const storeButic = beauty;
const storeDescription = {
    open : true,
    budget : 1000,
    employees : ["mark", "koka", "ivan"],
    products : {
        salo : 20,
        meat : 30
    },
};