


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.text;

        // Mark task completed
        span.onclick = function() {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            displayTasks();
        };

        
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();
        };

        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}


function addTask() {

    const input = document.getElementById("taskInput");

    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    displayTasks();

    input.value = "";
}


document.getElementById("taskInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


displayTasks();





const products = [

    {
        name: "Wireless Headphones",
        category: "electronics",
        price: 1500,
        rating: 4.5,
        image: "🎧"
    },

    {
        name: "Smart Watch",
        category: "electronics",
        price: 2500,
        rating: 4.8,
        image: "⌚"
    },

    {
        name: "Casual T-Shirt",
        category: "fashion",
        price: 499,
        rating: 4.2,
        image: "👕"
    },

    {
        name: "Stylish Sneakers",
        category: "fashion",
        price: 1800,
        rating: 4.6,
        image: "👟"
    },

    {
        name: "Handbag",
        category: "accessories",
        price: 999,
        rating: 4.3,
        image: "👜"
    },

    {
        name: "Sunglasses",
        category: "accessories",
        price: 599,
        rating: 4.1,
        image: "🕶️"
    }

];


function displayProducts(productArray) {

    const container = document.getElementById("productContainer");

    container.innerHTML = "";

    if (productArray.length === 0) {

        container.innerHTML =
            "<p id='noProducts'>No products found!</p>";

        return;
    }

    productArray.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">${product.image}</div>

            <h3>${product.name}</h3>

            <p>Category: ${product.category}</p>

            <p class="price">₹${product.price}</p>

            <p class="rating">⭐ ${product.rating}</p>

            <button onclick="buyProduct('${product.name}')">
                Buy Now
            </button>
        `;

        container.appendChild(card);
    });
}


function filterProducts() {

    const category =
        document.getElementById("categoryFilter").value;

    const maxPrice =
        document.getElementById("priceFilter").value;

    const sort =
        document.getElementById("sortFilter").value;

    let filteredProducts = products.filter(function(product) {

        const categoryMatch =
            category === "all" ||
            product.category === category;

        const priceMatch =
            maxPrice === "" ||
            product.price <= Number(maxPrice);

        return categoryMatch && priceMatch;
    });

    
    if (sort === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    
    if (sort === "rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }

    displayProducts(filteredProducts);
}


function buyProduct(productName) {

    alert("You selected: " + productName);
}


displayProducts(products);




function sendMessage(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been received.");

    event.target.reset();
}
