import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../pages/Dashboard.css";
import "./AddProducts.css";

const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL"];

const emptyColor = () => ({
    name: "",
    sizes: [],
    price: "",
    discount_price: "",
    stock_quantity: "",
    attributes: "",
    uploadedImages: [],
    imageUrls: [""],
});

const emptySizeVariation = () => ({
    size: "",
    price: "",
    discount_price: "",
    stock_quantity: "",
    attributes: "",
});

function AddProduct() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [categories, setCategories] = useState([]);
    const [categoryLoading, setCategoryLoading] = useState(true);
    const [categoryError, setCategoryError] = useState("");
    const [colorOptions, setColorOptions] = useState([]);
    const [attributeLoading, setAttributeLoading] = useState(true);
    const [attributeError, setAttributeError] = useState("");

    const [product, setProduct] = useState({
        name: "",
        slug: "",
        category_id: "",
        status: "active",
        description: "",
        price: "",
        discount_price: "",
        stock_quantity: "",
        product_images: [],
        product_image_urls: [""],
        attributes: "",
        has_variants: false,
        variation_type: "color",
        is_featured: false,
    });

    const [sizeVariations, setSizeVariations] = useState([emptySizeVariation()]);
    const [colors, setColors] = useState([emptyColor()]);
    const [mainImagePreviews, setMainImagePreviews] = useState([]);
    const [colorPreviews, setColorPreviews] = useState({});
    const [comboDetails, setComboDetails] = useState({});

    const getComboKey = (colorName, size) => `${colorName}__${size}`;
    const updateComboDetail = (colorName, size, field, value) => {
        const key = getComboKey(colorName, size);
        setComboDetails((prev) => ({ ...prev, [key]: { ...(prev[key] || { price: "", discount_price: "", stock_quantity: "", attributes: "" }), [field]: value } }));
    };

    useEffect(() => {
        const fetchAttributes = async () => {
            try {
                const token = localStorage.getItem("adminToken");
                const response = await fetch("http://localhost:5001/api/admin/getattributes", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                });

                const data = await response.json();
                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch attributes");
                }

                const colorAttribute = (data.attributes || []).find(
                    (attribute) => attribute.name?.trim().toLowerCase() === "color"
                );

                setColorOptions(colorAttribute?.values || []);
            } catch (error) {
                setAttributeError(error.message || "Unable to load color options");
            } finally {
                setAttributeLoading(false);
            }
        };

        fetchAttributes();
    }, []);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const token = localStorage.getItem("adminToken");
                const response = await fetch("http://localhost:5001/api/admin/getcategory", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                });
                const data = await response.json();
                if (!response.ok) throw new Error(data.message || "Failed to fetch categories");
                if (data.success) setCategories(data.categories || []);
            } catch (error) {
                setCategoryError(error.message);
            } finally {
                setCategoryLoading(false);
            }
        };
        fetchCategories();
    }, []);

    const closeSidebar = () => setSidebarOpen(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const nextValue = type === "checkbox" ? checked : value;
        setProduct((prev) => ({ ...prev, [name]: nextValue }));

        if (name === "has_variants" && !checked) {
            setSizeVariations([emptySizeVariation()]);
            setColors([emptyColor()]);
            setColorPreviews({});
        }
    };

    const handleMainImages = (files) => {
        const selected = Array.from(files || []);
        if (!selected.length) return;
        setProduct((prev) => ({ ...prev, product_images: [...prev.product_images, ...selected] }));
        setMainImagePreviews((prev) => [...prev, ...selected.map((file) => URL.createObjectURL(file))]);
    };

    const removeMainImage = (index) => {
        setProduct((prev) => ({ ...prev, product_images: prev.product_images.filter((_, i) => i !== index) }));
        setMainImagePreviews((prev) => {
            if (prev[index]) URL.revokeObjectURL(prev[index]);
            return prev.filter((_, i) => i !== index);
        });
    };

    const updateProductImageUrl = (index, value) => {
        setProduct((prev) => ({
            ...prev,
            product_image_urls: prev.product_image_urls.map((url, i) => i === index ? value : url),
        }));
    };

    const addProductImageUrl = () => setProduct((prev) => ({ ...prev, product_image_urls: [...prev.product_image_urls, ""] }));
    const removeProductImageUrl = (index) => setProduct((prev) => ({
        ...prev,
        product_image_urls: prev.product_image_urls.filter((_, i) => i !== index),
    }));

    const updateSizeVariation = (index, field, value) => {
        setSizeVariations((prev) => prev.map((item, i) => i === index ? { ...item, [field]: value } : item));
    };
    const addSizeVariation = () => setSizeVariations((prev) => [...prev, emptySizeVariation()]);
    const removeSizeVariation = (index) => setSizeVariations((prev) => prev.filter((_, i) => i !== index));

    const updateColor = (index, field, value) => {
        setColors((prev) => prev.map((item, i) => i === index ? { ...item, [field]: value } : item));
    };
    const addColor = () => setColors((prev) => [...prev, emptyColor()]);
    const removeColor = (index) => {
        setColors((prev) => prev.filter((_, i) => i !== index));
        setColorPreviews((prev) => {
            (prev[index] || []).forEach((url) => URL.revokeObjectURL(url));
            const next = {};
            Object.keys(prev).forEach((key) => {
                if (Number(key) < index) next[key] = prev[key];
                if (Number(key) > index) next[Number(key) - 1] = prev[key];
            });
            return next;
        });
    };

    const toggleColorSize = (colorIndex, size) => {
        setColors((prev) => prev.map((color, i) => {
            if (i !== colorIndex) return color;
            const selected = color.sizes.includes(size);
            return { ...color, sizes: selected ? color.sizes.filter((s) => s !== size) : [...color.sizes, size] };
        }));
    };

    const handleColorImages = (index, files) => {
        const selected = Array.from(files || []);
        if (!selected.length) return;
        setColors((prev) => prev.map((color, i) => i === index
            ? { ...color, uploadedImages: [...color.uploadedImages, ...selected] }
            : color));
        setColorPreviews((prev) => ({
            ...prev,
            [index]: [...(prev[index] || []), ...selected.map((file) => URL.createObjectURL(file))],
        }));
    };

    const removeColorImage = (colorIndex, imageIndex) => {
        setColors((prev) => prev.map((color, i) => i === colorIndex
            ? { ...color, uploadedImages: color.uploadedImages.filter((_, j) => j !== imageIndex) }
            : color));
        setColorPreviews((prev) => {
            const list = [...(prev[colorIndex] || [])];
            if (list[imageIndex]) URL.revokeObjectURL(list[imageIndex]);
            list.splice(imageIndex, 1);
            return { ...prev, [colorIndex]: list };
        });
    };

    const updateColorImageUrl = (colorIndex, urlIndex, value) => {
        setColors((prev) => prev.map((color, i) => i === colorIndex
            ? { ...color, imageUrls: color.imageUrls.map((url, j) => j === urlIndex ? value : url) }
            : color));
    };
    const addColorImageUrl = (colorIndex) => setColors((prev) => prev.map((color, i) => i === colorIndex
        ? { ...color, imageUrls: [...color.imageUrls, ""] }
        : color));
    const removeColorImageUrl = (colorIndex, urlIndex) => setColors((prev) => prev.map((color, i) => i === colorIndex
        ? { ...color, imageUrls: color.imageUrls.filter((_, j) => j !== urlIndex) }
        : color));

    const parseAttributes = (value, label) => {
        if (!value.trim()) return null;
        try {
            return JSON.parse(value);
        } catch {
            alert(`${label} must be valid JSON.`);
            return undefined;
        }
    };

    
const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.name.trim()) {
        return alert("Please enter product name");
    }

    if (!product.category_id) {
        return alert("Please select product category");
    }

    // Product-level combined JSON for ALL product types
    const productAttributes = parseAttributes(
        product.attributes,
        "Product Attributes"
    );

    if (productAttributes === undefined) return;

    const formattedVariations = [];

    if (product.has_variants) {
        if (product.variation_type === "size") {
            if (!sizeVariations.length) {
                return alert("Please add at least one size variation");
            }

            for (const item of sizeVariations) {
                if (
                    !item.size ||
                    item.price === "" ||
                    item.stock_quantity === ""
                ) {
                    return alert(
                        "Every size variation needs Size, Price and Stock Quantity."
                    );
                }

                const attributes = parseAttributes(
                    item.attributes,
                    `Attributes for size ${item.size}`
                );

                if (attributes === undefined) return;

                formattedVariations.push({
                    type: "size",
                    size: item.size,
                    color: null,
                    price: Number(item.price),
                    discount_price:
                        item.discount_price === ""
                            ? null
                            : Number(item.discount_price),
                    stock_quantity: Number(item.stock_quantity),
                    attributes,
                    imageUrls: [],
                    image_group_index: null,
                });
            }
        } else {
            if (!colors.length) {
                return alert("Please add at least one color");
            }

            for (let colorIndex = 0; colorIndex < colors.length; colorIndex++) {
                const color = colors[colorIndex];

                if (!color.name.trim()) {
                    return alert("Please select every color");
                }

                const colorUrls = color.imageUrls
                    .map(url => url.trim())
                    .filter(Boolean);

                if (
                    !color.uploadedImages.length &&
                    !colorUrls.length
                ) {
                    return alert(`Add at least one image for ${color.name}`);
                }

                if (product.variation_type === "color") {
                    if (
                        color.price === "" ||
                        color.stock_quantity === ""
                    ) {
                        return alert(
                            `Enter price and stock for ${color.name}`
                        );
                    }

                    const attributes = parseAttributes(
                        color.attributes,
                        `Attributes for ${color.name}`
                    );

                    if (attributes === undefined) return;

                    formattedVariations.push({
                        type: "color",
                        size: null,
                        color: color.name.trim(),
                        price: Number(color.price),
                        discount_price:
                            color.discount_price === ""
                                ? null
                                : Number(color.discount_price),
                        stock_quantity: Number(color.stock_quantity),
                        attributes,
                        imageUrls: colorUrls,
                        image_group_index: colorIndex,
                    });
                } else {
                    if (!color.sizes.length) {
                        return alert(
                            `Select at least one size for ${color.name}`
                        );
                    }

                    for (const size of color.sizes) {
                        const key = getComboKey(color.name, size);
                        const details = comboDetails[key] || {};

                        const finalPrice = details.price ?? color.price;
                        const finalDiscount =
                            details.discount_price ?? color.discount_price;
                        const finalStock =
                            details.stock_quantity ?? color.stock_quantity;

                        if (finalPrice === "" || finalStock === "") {
                            return alert(
                                `Enter price and stock for ${color.name} / ${size}`
                            );
                        }

                        const attributes = parseAttributes(
                            details.attributes ?? color.attributes,
                            `Attributes for ${color.name} / ${size}`
                        );

                        if (attributes === undefined) return;

                        formattedVariations.push({
                            type: "color_size",
                            size,
                            color: color.name.trim(),
                            price: Number(finalPrice),
                            discount_price:
                                finalDiscount === ""
                                    ? null
                                    : Number(finalDiscount),
                            stock_quantity: Number(finalStock),
                            attributes,
                            imageUrls: colorUrls,
                            image_group_index: colorIndex,
                        });
                    }
                }
            }
        }
    }

    const generatedSlug =
        product.slug.trim() ||
        product.name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

    const formData = new FormData();

    formData.append("name", product.name.trim());
    formData.append("slug", generatedSlug);
    formData.append("category_id", product.category_id);
    formData.append("description", product.description || "");
    formData.append("status", product.status);
    formData.append("is_featured", String(product.is_featured));
    formData.append("has_variants", String(product.has_variants));
    formData.append("variation_type", product.variation_type);

    // Send combined product JSON for simple AND variable products
    formData.append("attributes", JSON.stringify(productAttributes));

    const parentPrice = product.has_variants
        ? Number(formattedVariations[0]?.price || 0)
        : Number(product.price || 0);

    formData.append("price", parentPrice);

    if (!product.has_variants) {
        formData.append(
            "discount_price",
            product.discount_price === "" ? "" : Number(product.discount_price)
        );

        formData.append(
            "stock_quantity",
            Number(product.stock_quantity || 0)
        );

        formData.append(
            "product_image_urls",
            JSON.stringify(
                product.product_image_urls
                    .map(url => url.trim())
                    .filter(Boolean)
            )
        );

        product.product_images.forEach(file => {
            formData.append("product_images", file);
        });
    } else {
        formData.append("discount_price", "");
        formData.append("stock_quantity", "0");

        // Append variations only ONCE
        formData.append(
            "variations",
            JSON.stringify(formattedVariations)
        );

        if (product.variation_type !== "size") {
            colors.forEach((color, index) => {
                color.uploadedImages.forEach(file => {
                    formData.append(`color_images_${index}`, file);
                });
            });
        }
    }

    try {
        setIsSubmitting(true);

        const token = localStorage.getItem("adminToken");

        const response = await fetch(
            "http://localhost:5001/api/admin/addproduct",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            console.error("Backend Error:", data);

            throw new Error(
                data.error || data.message || "Failed to add product"
            );
        }

        alert("Product added successfully!");

        console.log("Saved Product:", data);

    } catch (error) {
        console.error("Add Product Error:", error);
        alert(error.message || "Something went wrong");
    } finally {
        setIsSubmitting(false);
    }
};


    const renderPriceStockFields = (item, onUpdate, prefix = "") => (
        <div className="add-form-grid">
            <div className="add-form-group">
                <label>{prefix}Regular Price *</label>
                <input type="number" min="0" step="0.01" value={item.price} onChange={(e) => onUpdate("price", e.target.value)} placeholder="0.00" />
            </div>
            <div className="add-form-group">
                <label>{prefix}Discount Price</label>
                <input type="number" min="0" step="0.01" value={item.discount_price} onChange={(e) => onUpdate("discount_price", e.target.value)} placeholder="0.00" />
            </div>
            <div className="add-form-group">
                <label>{prefix}Stock Quantity *</label>
                <input type="number" min="0" value={item.stock_quantity} onChange={(e) => onUpdate("stock_quantity", e.target.value)} placeholder="Enter quantity" />
            </div>
            <div className="add-form-group full-width">
                <label>{prefix}Attributes JSON</label>
                <textarea rows="3" value={item.attributes} onChange={(e) => onUpdate("attributes", e.target.value)} placeholder={'{"Material":"Cotton","Brand":"Demo"}'} />
            </div>
        </div>
    );

    return (
        <div className="dashboard-layout">
            <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
            <main className="dashboard-main">
                <header className="dashboard-topbar">
                    <button type="button" className="mobile-menu-button" onClick={() => setSidebarOpen((prev) => !prev)} aria-label="Toggle sidebar" aria-expanded={sidebarOpen}>☰</button>
                    <div><h2>Add Product</h2><p>Add a new product to your store.</p></div>
                    <div className="topbar-actions"><Link to="/admin/products" className="view-all-button">Back to Products</Link></div>
                </header>

                <section className="dashboard-content">
                    <form onSubmit={handleSubmit}>
                        <div className="dashboard-card add-product-card">
                            <div className="card-heading"><div><h3>Basic Information</h3><p>Enter product details</p></div></div>
                            <div className="add-form-grid">
                                <div className="add-form-group"><label>Product Name *</label><input name="name" value={product.name} onChange={handleChange} placeholder="Enter product name" required /></div>
                                <div className="add-form-group"><label>Product Slug</label><input name="slug" value={product.slug} onChange={handleChange} placeholder="product-slug" /></div>
                                <div className="add-form-group"><label>Category *</label>
                                    <select name="category_id" value={product.category_id} onChange={handleChange} disabled={categoryLoading} required>
                                        <option value="">{categoryLoading ? "Loading categories..." : "Select Category"}</option>
                                        {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                                    </select>
                                    {categoryError && <small style={{ color: "red" }}>{categoryError}</small>}
                                </div>
                                <div className="add-form-group"><label>Status</label><select name="status" value={product.status} onChange={handleChange}><option value="active">Active</option><option value="inactive">Inactive</option><option value="draft">Draft</option></select></div>
                                <div className="add-form-group full-width"><label>Description</label><textarea name="description" value={product.description} onChange={handleChange} placeholder="Enter product description" rows="5" /></div>
                            </div>
                        </div>

                        <div className="dashboard-card add-product-card">
                            <div className="card-heading"><div><h3>Product Variations</h3><p>Enable this if product has different colors or sizes.</p></div></div>
                            <div className="add-form-group variation-toggle">
                                <label className="checkbox-label"><input type="checkbox" name="has_variants" checked={product.has_variants} onChange={handleChange} /> This product has multiple variations</label>
                            </div>
                            {product.has_variants && <div className="add-form-group">
                                <label>Variation Type *</label>
                                <select name="variation_type" value={product.variation_type} onChange={handleChange}>
                                    <option value="color">Color Only</option><option value="size">Size Only</option><option value="color_size">Color + Size</option>
                                </select>
                                <p className="form-help">Size only uses the main product image. Color and Color + Size use multiple images per color.</p>
                            </div>}
                        </div>

                        {!product.has_variants && <>
                            <div className="dashboard-card add-product-card">
                                <div className="card-heading"><div><h3>Price & Inventory</h3><p>Product price and stock information</p></div></div>
                                <div className="add-form-grid">
                                    <div className="add-form-group"><label>Regular Price *</label><input type="number" name="price" value={product.price} onChange={handleChange} min="0" step="0.01" placeholder="0.00" required /></div>
                                    <div className="add-form-group"><label>Discount Price</label><input type="number" name="discount_price" value={product.discount_price} onChange={handleChange} min="0" step="0.01" placeholder="0.00" /></div>
                                    <div className="add-form-group"><label>Stock Quantity</label><input type="number" name="stock_quantity" value={product.stock_quantity} onChange={handleChange} min="0" placeholder="Enter quantity" /></div>
                                </div>
                            </div>
                            <div className="dashboard-card add-product-card">
                                <div className="card-heading"><div><h3>Product Images</h3><p>Add multiple images by upload or image URL.</p></div></div>
                                <div className="add-form-group"><label>Upload Images From Device</label><input type="file" accept="image/*" multiple onChange={(e) => { handleMainImages(e.target.files); e.target.value = ""; }} />
                                    {mainImagePreviews.length > 0 && <div className="variation-image-preview">{mainImagePreviews.map((src, i) => <div className="variation-image-item" key={i}><img src={src} alt={`Product image ${i + 1}`} /><button type="button" onClick={() => removeMainImage(i)}>Remove</button></div>)}</div>}
                                </div>
                                <div className="add-form-group"><label>Image URLs</label>{product.product_image_urls.map((url, i) => <div className="variation-url-row" key={i}><input type="url" value={url} placeholder="https://example.com/image.jpg" onChange={(e) => updateProductImageUrl(i, e.target.value)} />{product.product_image_urls.length > 1 && <button type="button" onClick={() => removeProductImageUrl(i)}>Remove</button>}</div>)}<button type="button" className="add-variation-button" onClick={addProductImageUrl}>+ Add Image URL</button></div>
                            </div>
                            <div className="dashboard-card add-product-card"><div className="card-heading"><div><h3>Product Attributes</h3><p>Additional product information in JSON format</p></div></div><div className="add-form-group"><label>Attributes JSON</label><textarea name="attributes" value={product.attributes} onChange={handleChange} placeholder={'{"Material":"Cotton","Brand":"Demo"}'} rows="4" /></div></div>
                        </>}

                        {product.has_variants && product.variation_type === "size" && <div className="dashboard-card add-product-card">
                            <div className="card-heading"><div><h3>Size Variations</h3><p>Main product image will be used for every size.</p></div></div>
                            <div className="variations-container">{sizeVariations.map((item, index) => <div className="variation-box" key={index}>
                                <div className="variation-header"><h4>Size Variation {index + 1}</h4><button type="button" className="remove-variation-button" onClick={() => removeSizeVariation(index)}>Remove</button></div>
                                <div className="add-form-group"><label>Size *</label><select value={item.size} onChange={(e) => updateSizeVariation(index, "size", e.target.value)}><option value="">Select Size</option>{SIZE_OPTIONS.map((size) => <option key={size} value={size}>{size}</option>)}</select></div>
                                {renderPriceStockFields(item, (field, value) => updateSizeVariation(index, field, value))}
                            </div>)}<button type="button" className="add-variation-button" onClick={addSizeVariation}>+ Add Size Variation</button></div>
                        </div>}

                        {product.has_variants && (product.variation_type === "color" || product.variation_type === "color_size") && <div className="dashboard-card add-product-card">
                            <div className="card-heading"><div><h3>{product.variation_type === "color" ? "Color Variations" : "Color Groups & Sizes"}</h3><p>Each color can have multiple images. In Color + Size, select only the sizes available for each color.</p></div></div>
                            <div className="variations-container">{colors.map((color, index) => <div className="variation-box" key={index}>
                                <div className="variation-header"><h4>Color Group {index + 1}</h4><button type="button" className="remove-variation-button" onClick={() => removeColor(index)}>Remove Color</button></div>
                                <div className="add-form-group">
                                    <label>Color Name *</label>
                                    <select
                                        value={color.name}
                                        onChange={(e) => updateColor(index, "name", e.target.value)}
                                        required
                                        disabled={attributeLoading || colorOptions.length === 0}
                                    >
                                        <option value="">
                                            {attributeLoading ? "Loading colors..." : "Select Color"}
                                        </option>
                                        {colorOptions.map((colorOption) => (
                                            <option key={colorOption.id} value={colorOption.value}>
                                                {colorOption.value}
                                            </option>
                                        ))}
                                    </select>
                                    {attributeError && <small className="form-error">{attributeError}</small>}
                                    {!attributeLoading && !attributeError && colorOptions.length === 0 && (
                                        <small className="form-error">No active Color values found in database.</small>
                                    )}
                                </div>
                                <div className="add-form-group full-width"><label>Color Images *</label><p>Upload multiple images and/or add image URLs. These images are shared by this color's variations.</p><input type="file" accept="image/*" multiple onChange={(e) => { handleColorImages(index, e.target.files); e.target.value = ""; }} />
                                    {colorPreviews[index]?.length > 0 && <div className="variation-image-preview">{colorPreviews[index].map((src, imageIndex) => <div className="variation-image-item" key={imageIndex}><img src={src} alt={`${color.name || "Color"} image ${imageIndex + 1}`} /><button type="button" onClick={() => removeColorImage(index, imageIndex)}>Remove</button></div>)}</div>}
                                    <label>Image URLs</label>{color.imageUrls.map((url, urlIndex) => <div className="variation-url-row" key={urlIndex}><input type="url" value={url} placeholder="https://example.com/color-image.jpg" onChange={(e) => updateColorImageUrl(index, urlIndex, e.target.value)} />{color.imageUrls.length > 1 && <button type="button" onClick={() => removeColorImageUrl(index, urlIndex)}>Remove</button>}</div>)}<button type="button" className="add-variation-button" onClick={() => addColorImageUrl(index)}>+ Add Image URL</button>
                                    {color.imageUrls.some((url) => url.trim()) && <div className="variation-image-preview">{color.imageUrls.map((url, urlIndex) => url.trim() && <div className="variation-image-item" key={urlIndex}><img src={url} alt={`Color URL image ${urlIndex + 1}`} onError={(e) => e.currentTarget.style.opacity = "0.3"} /><span>URL Image {urlIndex + 1}</span></div>)}</div>}
                                </div>
                                {product.variation_type === "color" && renderPriceStockFields(color, (field, value) => updateColor(index, field, value))}
                                {product.variation_type === "color_size" && <>
                                    <div className="add-form-group"><label>Available Sizes for {color.name || "this color"} *</label><div className="size-checkbox-list">{SIZE_OPTIONS.map((size) => <label className="checkbox-label" key={size}><input type="checkbox" checked={color.sizes.includes(size)} onChange={() => toggleColorSize(index, size)} />{size}</label>)}</div><p className="form-help">Only checked sizes will create variations for this color.</p></div>
                                    <div className="add-form-group"><label>Default Price / Stock (optional initial values)</label><div className="add-form-grid"><div className="add-form-group"><label>Regular Price</label><input type="number" min="0" step="0.01" value={color.price} onChange={(e) => updateColor(index, "price", e.target.value)} /></div><div className="add-form-group"><label>Discount Price</label><input type="number" min="0" step="0.01" value={color.discount_price} onChange={(e) => updateColor(index, "discount_price", e.target.value)} /></div><div className="add-form-group"><label>Stock Quantity</label><input type="number" min="0" value={color.stock_quantity} onChange={(e) => updateColor(index, "stock_quantity", e.target.value)} /></div></div></div>
                                </>}
                            </div>)}<button type="button" className="add-variation-button" onClick={addColor}>+ Add Another Color</button></div>
                        </div>}

                        {product.has_variants && product.variation_type === "color_size" && <div className="dashboard-card add-product-card">
                            <div className="card-heading"><div><h3>Generated Color + Size Variations</h3><p>Each generated combination has its own price, discount, stock and attributes. Color images are shared within that color.</p></div></div>
                            {colors.flatMap((color, colorIndex) => color.sizes.map((size) => ({ color, colorIndex, size }))).length === 0 ? <p>Select color and sizes above to generate variation rows.</p> : colors.flatMap((color, colorIndex) => color.sizes.map((size) => ({ color, colorIndex, size }))).map(({ color, colorIndex, size }) => <div className="variation-box" key={`${colorIndex}-${size}`}><div className="variation-header"><h4>{color.name} / {size}</h4><span>Images inherited from {color.name}</span></div><div className="add-form-grid"><div className="add-form-group"><label>Regular Price *</label><input type="number" min="0" step="0.01" value={comboDetails[getComboKey(color.name, size)]?.price ?? color.price} onChange={(e) => updateComboDetail(color.name, size, "price", e.target.value)} required /></div><div className="add-form-group"><label>Discount Price</label><input type="number" min="0" step="0.01" value={comboDetails[getComboKey(color.name, size)]?.discount_price ?? color.discount_price} onChange={(e) => updateComboDetail(color.name, size, "discount_price", e.target.value)} /></div><div className="add-form-group"><label>Stock Quantity *</label><input type="number" min="0" value={comboDetails[getComboKey(color.name, size)]?.stock_quantity ?? color.stock_quantity} onChange={(e) => updateComboDetail(color.name, size, "stock_quantity", e.target.value)} required /></div><div className="add-form-group full-width"><label>Attributes JSON for {color.name} / {size}</label><textarea rows="3" value={comboDetails[getComboKey(color.name, size)]?.attributes ?? color.attributes} onChange={(e) => updateComboDetail(color.name, size, "attributes", e.target.value)} placeholder={'{"Material":"Cotton"}'} /></div></div></div>)}
                        </div>}

                        <div className="dashboard-card add-product-card"><div className="add-form-group"><label className="checkbox-label"><input type="checkbox" name="is_featured" checked={product.is_featured} onChange={handleChange} /> Mark as Featured Product</label></div></div>
                        <div className="add-product-actions"><Link to="/admin/products" className="cancel-button">Cancel</Link><button type="submit" className="submit-product-button" disabled={isSubmitting}>{isSubmitting ? "Saving Product..." : "Save Product"}</button></div>
                    </form>
                </section>
            </main>
        </div>
    );
}

export default AddProduct;
