# Luxury Glasses Store Website

A premium, responsive static website for showcasing eyewear collections, optimized for GitHub Pages.

## 🚀 How to Host on GitHub Pages

1. Create a new repository on GitHub.
2. Upload all files from this folder to the repository.
3. Go to **Settings** > **Pages**.
4. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
5. Your website will be live at `https://yourusername.github.io/your-repo-name/`.

## 🛠 Admin: How to Manage Products

The website loads products automatically from the `data/products.json` file. You don't need to touch any HTML code to add or remove items.

### To add a new product:

1. **Upload the image**: Add your product image to the `assets/images/` folder.
2. **Update the JSON**: Open `data/products.json` and add a new entry like this:

```json
{
    "id": 7,
    "name": "Model Name",
    "category": "Sunglasses",
    "tags": ["Men", "Luxury"],
    "price": "$250",
    "description": "Short description of the product.",
    "image": "assets/images/your-image.jpg",
    "featured": true
}
```

### Fields Explanation:
- `id`: A unique number for each product.
- `name`: The name of the glasses model.
- `category`: Used for filtering (e.g., "Sunglasses", "Optical").
- `tags`: Additional filters (e.g., "Men", "Women", "Luxury").
- `price`: Display price (optional).
- `description`: Text shown in the product details modal.
- `image`: Path to the image file.
- `featured`: Set to `true` to show it in the "Featured Models" section.

## 📱 How to Change WhatsApp Number

1. Open `assets/js/main.js`.
2. Look for the line: `const WHATSAPP_NUMBER = "1234567890";`
3. Replace the number with your own (include country code, no plus sign or spaces).
4. Also update the links in `index.html` (search for `wa.me`).

## 🎨 Customization

- **Colors**: Change the CSS variables in `assets/css/style.css` under `:root`.
- **Logo/Text**: Edit the text directly in `index.html`.
