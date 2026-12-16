const products = [
    { img: "images/image1.jpg", title: "Priora", price: 500000, category: "Автомобиль" },
    { img: "images/image2.jpg", title: "Чернитель резины Волков", price: 550, category: "Другое" },
    { img: "images/image3.jpg", title: "Наклейка 4К", price: 150, category: "Другое" },
    { img: "images/image4.jpg", title: "ВАЗ-2114", price: 120000, category: "Автомобиль" },
    { img: "images/image5.jpg", title: "Комплект стоек SS20 -50/-70 LADA SAMARA", price: 43150, category: "Запчасти" },
    { img: "images/image6.jpg", title: "Болотные штампы r14 ВАЗ", price: 2400, category: "Запчасти" },
    { img: "images/image7.jpg", title: "Газелька", price: 279000, category: "Автомобиль" }
];
const productList = document.getElementById("productList")
const c1 = document.getElementById("c1")
const c2 = document.getElementById("c2")
const c3 = document.getElementById("c3")
const ot = document.getElementById("ot")
const doo = document.getElementById("do")
const search = document.getElementById("search")

const add_obj = document.getElementById("add_obj")
const addProduct = document.getElementById("addProduct")
const close_btn = document.getElementById("close_btn")
const add = document.getElementById("add")
const err = document.getElementById("err")

const add_title = document.getElementById("add_title")
const add_price = document.getElementById("add_price")
const add_img = document.getElementById("add_img")
const add_category = document.getElementById("add_category")

renderProduct()

function renderProduct() {
    productList.innerHTML = ''
    let total_products = []
    if (c1.checked) {
        total_products = products.filter((x) => {
            return x.category == "Автомобиль"
        });
    }
    else if (c2.checked) {
        total_products = products.filter((x) => {
            return x.category == "Запчасти"
        });
    }
    else if (c3.checked) {
        total_products = products.filter((x) => {
            return x.category == "Другое"
        });
    }
    else {
        total_products = products
    };
    if (doo.value > 0) {
        total_products = total_products.filter((x) => {
            return x.price >= ot.value && x.price <= doo.value
        })
    };
    if (search.value.trim() !== '') {
        const srch = search.value.trim().toLowerCase();
        total_products = total_products.filter((x) => {
            return x.title.toLowerCase().includes(srch)
        });
    }
    total_products.forEach((x) => {
        const div = document.createElement('div');
        const image = document.createElement('img')
        image.style.height = "250px"
        image.style.width = "250px"
        image.src = x.img
        const p1 = document.createElement('p')
        p1.textContent = x.title
        const p2 = document.createElement('p')
        p2.textContent = `${x.price} руб.`
        div.append(image)
        div.append(p1)
        div.append(p2)
        productList.append(div)
    });
};

c1.addEventListener('change', () => {
    if (c1.checked) {
        c2.checked = ""
        c3.checked = ""
    }
    renderProduct()
});
c2.addEventListener('change', () => {
    if (c2.checked) {
        c1.checked = ""
        c3.checked = ""
    }
    renderProduct()

});
c3.addEventListener('change', () => {
    if (c3.checked) {
        c1.checked = ""
        c2.checked = ""
    }
    renderProduct()
});
ot.addEventListener('change', () => {
    if (ot.value < 0) {
        ot.value = 0
    };
    renderProduct()
});
doo.addEventListener('change', () => {
    if (doo.value < ot.value) {
        doo.value = ot.value
    };
    renderProduct()
});
search.addEventListener('change', () => {
    renderProduct()
});
add_obj.addEventListener('click', () => {
    addProduct.showModal();
});
close_btn.addEventListener('click', () => {
    addProduct.close();
});
add.addEventListener('click', () => {
    if (add_title.value.trim() == "" || add_price.value.trim() == "" || add_img.value.trim() == "" || add_category.value.trim() == "") {
        err.textContent = "Введите всю информацию"
    }
    else {
        const new_obj = { img: "", title: "", price: 0, category: "" }
        new_obj.title = add_title.value
        new_obj.price = add_price.value
        new_obj.img = add_img.value
        new_obj.category = add_category.value
        products.push(new_obj)
        err.textContent = "Товар добавлен"
        add_title.value = ""
        add_price.value = ""
        add_img.value = ""
        add_category.value = ""
        renderProduct()
    };
});

