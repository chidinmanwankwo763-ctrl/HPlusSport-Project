const apiUrl = 'https://localhost:44377/api/products';

// GET: Load products from API
async function loadData() {
    const list = document.getElementById('itemList');
    try {
        const response = await fetch(apiUrl);
        const products = await response.json();

        list.innerHTML = products.map(p => `
            <li style="margin-bottom: 15px; list-style: none; border-bottom: 1px solid #eee; padding-bottom: 10px;">
                <strong>${p.name}</strong> - $${p.price} <br>
                <small>SKU: ${p.sku}</small>
                <button onclick="deleteProduct(${p.id})" style="background-color: #ff4444; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px; margin-top: 5px;">Delete</button>
            </li>
        `).join('');
    } catch (err) {
        console.error("Fetch error:", err);
    }
}

// POST: Save new product
async function saveData() {
    const nameInput = document.getElementById('nameInput');
    if (!nameInput.value) return alert("Please enter a name");

    const newProduct = {
        name: nameInput.value,
        description: "Standard  product description",
        price: 9.99,
        sku: "DEMO-SKU",
        categoryId: 1,
        isAvailable: true
    };

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newProduct)
        });

        if (response.ok) {
            nameInput.value = ""; // Clear input box
            loadData(); // Refresh list
        }
    } catch (error) {
        console.error("Save failed:", error);
    }
}

// DELETE: Remove product
async function deleteProduct(id) {
    if (!confirm("Delete this product?")) return;

    try {
        const response = await fetch(`${apiUrl}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadData();
        }
    } catch (err) {
        console.error("Delete failed:", err);
    }
}

// Initial load when page opens
loadData();