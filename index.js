const products = [
    { img: "images/image1.jpg", title: "Priora", price: 500000, category: "Автомобиль" },
    { img: "images/image2.jpg", title: "Чернитель резины Волков", price: 550, category: "Другое" },
    { img: "images/image3.jpg", title: "Наклейка 4К", price: 150, category: "Другое" },
    { img: "images/image4.jpg", title: "ВАЗ-2114", price: 120000, category: "Автомобиль" },
    { img: "images/image5.jpg", title: "Комплект стоек SS20 -50/-70 LADA SAMARA", price: 43150, category: "Запчасти" },
    { img: "images/image6.jpg", title: "Болотные штампы r14 ВАЗ", price: 2400, category: "Запчасти" }
];
const productList = document.getElementById("productList")
const c1 = document.getElementById("c1")
const c2 = document.getElementById("c2")
const c3 = document.getElementById("c3")
const ot = document.getElementById("ot")
const doo = document.getElementById("do")

renderProduct()

function renderProduct() {
    productList.innerHTML = ''
    products.forEach((x) => {
        const div = document.createElement('div');
        const image = document.createElement('img')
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
