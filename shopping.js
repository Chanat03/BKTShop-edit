fetch("cloth.json")
    .then(response => response.json())
    .then(data => {
        const layer = document.getElementById("layer"); // เปลี่ยนจาก container เป็น layer

        for (let key in data) {
            const item = data[key];
            const div = document.createElement("div");
            div.className = "item";

            div.innerHTML = `
                <img src="${item.img}" alt="${item.brand}">
                <h3>${item.brand}</h3>
                <p>${item.price}</p>
            `;

            layer.appendChild(div); // append เข้า layer
        }
    });