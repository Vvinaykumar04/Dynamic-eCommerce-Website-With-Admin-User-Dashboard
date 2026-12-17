
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import "../pages/Dashboard.css";
import "./AddProducts.css";

function AddProduct() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [categories, setCategories] = useState([]);
    const [categoryLoading, setCategoryLoading] = useState(true);
    const [categoryError, setCategoryError] = useState("");

    const [product, setProduct] = useState({
        name: "",
        slug: "",
        category_id: "",
        status: "active",
        description: "",
        price: "",
        discount_price: "",
        stock_quantity: "",
        main_image: null,
        attributes: "",
        has_variants: false,
        is_featured: false
    });

    const createEmptyVariation = () => ({
        size: "",
        color: "",
        quantity: "",
        uploadedImages: [],
        imageUrls: [""],
        attributes: ""
    });

    const [variations, setVariations] = useState([
        createEmptyVariation()
    ]);

    const [preview, setPreview] = useState("");
    const [variationPreviews, setVariationPreviews] = useState({});

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const token = localStorage.getItem("adminToken");

                const response = await fetch(
                    "http://localhost:5001/api/admin/getcategory",
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json"
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to fetch categories"
                    );
                }

                if (data.success) {
                    setCategories(data.categories);
                }
            } catch (error) {
                setCategoryError(error.message);
            } finally {
                setCategoryLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const closeSidebar = () => setSidebarOpen(false);

    // PRODUCT FORM CHANGE
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setProduct((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));

        // Variations disable karne par variation data reset
        if (name === "has_variants" && !checked) {
            setVariations([createEmptyVariation()]);
            setVariationPreviews({});
        }
    };

    // MAIN PRODUCT IMAGE - SINGLE LOCAL IMAGE
    const handleMainImage = (e) => {
        const file = e.target.files[0];

        if (file) {
            setProduct((prev) => ({
                ...prev,
                main_image: file
            }));

            setPreview(URL.createObjectURL(file));
        }
    };

    // ADD VARIATION
    const addVariation = () => {
        setVariations((prev) => [
            ...prev,
            createEmptyVariation()
        ]);
    };

    // REMOVE VARIATION
    const removeVariation = (index) => {
        setVariations((prev) =>
            prev.filter((_, i) => i !== index)
        );

        setVariationPreviews((prev) => {
            const updated = { ...prev };

            (updated[index] || []).forEach((url) => {
                URL.revokeObjectURL(url);
            });

            delete updated[index];

            return updated;
        });
    };

    // CHANGE VARIATION FIELD
    const handleVariationChange = (index, field, value) => {
        setVariations((prev) =>
            prev.map((variation, i) =>
                i === index
                    ? { ...variation, [field]: value }
                    : variation
            )
        );
    };

    // ADD MULTIPLE LOCAL IMAGES TO A VARIATION
    const handleVariationImages = (index, files) => {
        const selectedFiles = Array.from(files);

        if (!selectedFiles.length) return;

        const newPreviews = selectedFiles.map((file) =>
            URL.createObjectURL(file)
        );

        // Existing images ko replace nahi karna, append karna hai
        setVariations((prev) =>
            prev.map((variation, i) =>
                i === index
                    ? {
                        ...variation,
                        uploadedImages: [
                            ...variation.uploadedImages,
                            ...selectedFiles
                        ]
                    }
                    : variation
            )
        );

        setVariationPreviews((prev) => ({
            ...prev,
            [index]: [
                ...(prev[index] || []),
                ...newPreviews
            ]
        }));
    };

    // REMOVE LOCAL IMAGE FROM VARIATION
    const removeVariationImage = (variationIndex, imageIndex) => {
        setVariations((prev) =>
            prev.map((variation, i) =>
                i === variationIndex
                    ? {
                        ...variation,
                        uploadedImages: variation.uploadedImages.filter(
                            (_, j) => j !== imageIndex
                        )
                    }
                    : variation
            )
        );

        setVariationPreviews((prev) => {
            const updatedPreviews = [...(prev[variationIndex] || [])];

            if (updatedPreviews[imageIndex]) {
                URL.revokeObjectURL(updatedPreviews[imageIndex]);
            }

            updatedPreviews.splice(imageIndex, 1);

            return {
                ...prev,
                [variationIndex]: updatedPreviews
            };
        });
    };

    // CHANGE VARIATION IMAGE URL
    const handleVariationImageUrl = (
        variationIndex,
        urlIndex,
        value
    ) => {
        setVariations((prev) =>
            prev.map((variation, i) =>
                i === variationIndex
                    ? {
                        ...variation,
                        imageUrls: variation.imageUrls.map(
                            (url, j) => j === urlIndex ? value : url
                        )
                    }
                    : variation
            )
        );
    };

    // ADD ANOTHER IMAGE URL
    const addVariationImageUrl = (variationIndex) => {
        setVariations((prev) =>
            prev.map((variation, i) =>
                i === variationIndex
                    ? {
                        ...variation,
                        imageUrls: [
                            ...variation.imageUrls,
                            ""
                        ]
                    }
                    : variation
            )
        );
    };

    // REMOVE IMAGE URL
    const removeVariationImageUrl = (
        variationIndex,
        urlIndex
    ) => {
        setVariations((prev) =>
            prev.map((variation, i) =>
                i === variationIndex
                    ? {
                        ...variation,
                        imageUrls: variation.imageUrls.filter(
                            (_, j) => j !== urlIndex
                        )
                    }
                    : variation
            )
        );
    };

    // SUBMIT FORM TO NODE API
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!product.name.trim()) {
            alert("Please enter product name");
            return;
        }

        if (!product.category_id) {
            alert("Please select product category");
            return;
        }

        if (!product.price || Number(product.price) < 0) {
            alert("Please enter a valid product price");
            return;
        }

        if (product.has_variants && variations.length === 0) {
            alert("Please add at least one variation");
            return;
        }

        if (product.has_variants) {
            const incomplete = variations.some(
                (variation) =>
                    !variation.size ||
                    !variation.color ||
                    variation.quantity === ""
            );

            if (incomplete) {
                alert("Please select size, color and quantity for every variation.");
                return;
            }
        }

        // Product attributes JSON validation
        let productAttributes = null;

        try {
            productAttributes = product.attributes.trim()
                ? JSON.parse(product.attributes)
                : null;
        } catch {
            alert("Product Attributes must contain valid JSON.");
            return;
        }

        // Prepare variation JSON. Local files are appended separately to FormData.
        const formattedVariations = [];

        if (product.has_variants) {
            for (const variation of variations) {
                let variationAttributes = null;

                try {
                    variationAttributes = variation.attributes.trim()
                        ? JSON.parse(variation.attributes)
                        : null;
                } catch {
                    alert("Please enter valid JSON in variation attributes.");
                    return;
                }

                const validImageUrls = variation.imageUrls
                    .map((url) => url.trim())
                    .filter((url) => url !== "");

                formattedVariations.push({
                    size: variation.size,
                    color: variation.color,
                    quantity: Number(variation.quantity || 0),
                    imageUrls: validImageUrls,
                    attributes: variationAttributes
                });
            }
        }

        // Create multipart FormData for Multer
        const formData = new FormData();

        const generatedSlug = product.slug.trim()
            ? product.slug.trim()
            : product.name
                .trim()
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");

        formData.append("name", product.name.trim());
        formData.append("slug", generatedSlug);
        formData.append("category_id", product.category_id);
        formData.append("description", product.description || "");
        formData.append("price", Number(product.price || 0));
        formData.append("variations", JSON.stringify(formattedVariations));

        // Main image: field name must match Multer/controller
        if (product.main_image) {
            formData.append("main_image", product.main_image);
        }

        // Variation local images: variation_images_0, variation_images_1...
        variations.forEach((variation, index) => {
            variation.uploadedImages.forEach((file) => {
                formData.append(`variation_images_${index}`, file);
            });
        });

        try {
            setIsSubmitting(true);

            const token = localStorage.getItem("adminToken");

            const response = await fetch(
                "http://localhost:5001/api/admin/addproduct",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to add product");
            }

            alert("Product added successfully!");
            console.log("Saved Product:", data);

        } catch (error) {
            console.error("Add Product Error:", error);
            alert(error.message || "Something went wrong while adding product");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="dashboard-layout">

            {/* SIDEBAR */}
            <Sidebar
                isOpen={sidebarOpen}
                onClose={closeSidebar}
            />

            {/* MAIN */}
            <main className="dashboard-main">

                {/* TOPBAR */}
                <header className="dashboard-topbar">

                    <button
                        type="button"
                        className="mobile-menu-button"
                        onClick={() => setSidebarOpen((prev) => !prev)}
                        aria-label="Toggle sidebar"
                        aria-expanded={sidebarOpen}
                    >
                        ☰
                    </button>

                    <div>
                        <h2>Add Product</h2>
                        <p>Add a new product to your store.</p>
                    </div>

                    <div className="topbar-actions">
                        <Link
                            to="/admin/products"
                            className="view-all-button"
                        >
                            Back to Products
                        </Link>
                    </div>

                </header>

                {/* CONTENT */}
                <section className="dashboard-content">

                    <form onSubmit={handleSubmit}>

                        {/* BASIC INFORMATION */}
                        <div className="dashboard-card add-product-card">

                            <div className="card-heading">
                                <div>
                                    <h3>Basic Information</h3>
                                    <p>Enter product details</p>
                                </div>
                            </div>

                            <div className="add-form-grid">

                                <div className="add-form-group">
                                    <label>Product Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={product.name}
                                        onChange={handleChange}
                                        placeholder="Enter product name"
                                        required
                                    />
                                </div>

                                <div className="add-form-group">
                                    <label>Product Slug</label>
                                    <input
                                        type="text"
                                        name="slug"
                                        value={product.slug}
                                        onChange={handleChange}
                                        placeholder="product-slug"
                                    />
                                </div>

                                <div className="add-form-group">
                                    <label>Category *</label>

                                    <select
                                        name="category_id"
                                        value={product.category_id}
                                        onChange={handleChange}
                                        disabled={categoryLoading}
                                        required
                                    >
                                        <option value="">
                                            {categoryLoading
                                                ? "Loading categories..."
                                                : "Select Category"}
                                        </option>

                                        {categories.map((category) => (
                                            <option
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>

                                    {categoryError && (
                                        <small style={{ color: "red" }}>
                                            {categoryError}
                                        </small>
                                    )}
                                </div>

                                <div className="add-form-group">
                                    <label>Status</label>
                                    <select
                                        name="status"
                                        value={product.status}
                                        onChange={handleChange}
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="draft">Draft</option>
                                    </select>
                                </div>

                                <div className="add-form-group full-width">
                                    <label>Description</label>
                                    <textarea
                                        name="description"
                                        value={product.description}
                                        onChange={handleChange}
                                        placeholder="Enter product description"
                                        rows="5"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* PRICE AND STOCK */}
                        <div className="dashboard-card add-product-card">

                            <div className="card-heading">
                                <div>
                                    <h3>Price & Inventory</h3>
                                    <p>Product price and stock information</p>
                                </div>
                            </div>

                            <div className="add-form-grid">

                                <div className="add-form-group">
                                    <label>Regular Price *</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={product.price}
                                        onChange={handleChange}
                                        placeholder="0.00"
                                        min="0"
                                        step="0.01"
                                        required
                                    />
                                </div>

                                <div className="add-form-group">
                                    <label>Discount Price</label>
                                    <input
                                        type="number"
                                        name="discount_price"
                                        value={product.discount_price}
                                        onChange={handleChange}
                                        placeholder="0.00"
                                        min="0"
                                        step="0.01"
                                    />
                                </div>

                                <div className="add-form-group">
                                    <label>Stock Quantity</label>
                                    <input
                                        type="number"
                                        name="stock_quantity"
                                        value={product.stock_quantity}
                                        onChange={handleChange}
                                        placeholder="Enter quantity"
                                        min="0"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* MAIN PRODUCT IMAGE */}
                        <div className="dashboard-card add-product-card">

                            <div className="card-heading">
                                <div>
                                    <h3>Product Image</h3>
                                    <p>Upload main product image</p>
                                </div>
                            </div>

                            <div className="add-form-group">
                                <label>Main Product Image</label>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleMainImage}
                                />

                                {preview && (
                                    <div className="image-preview">
                                        <img
                                            src={preview}
                                            alt="Product preview"
                                        />
                                    </div>
                                )}
                            </div>

                        </div>

                        {/* PRODUCT ATTRIBUTES */}
                        <div className="dashboard-card add-product-card">

                            <div className="card-heading">
                                <div>
                                    <h3>Product Attributes</h3>
                                    <p>
                                        Additional product information in JSON format
                                    </p>
                                </div>
                            </div>

                            <div className="add-form-group">
                                <label>Attributes JSON</label>
                                <textarea
                                    name="attributes"
                                    value={product.attributes}
                                    onChange={handleChange}
                                    placeholder={'{"Material":"Cotton","Brand":"Demo"}'}
                                    rows="4"
                                />
                            </div>

                        </div>

                        {/* PRODUCT VARIATIONS */}
                        <div className="dashboard-card add-product-card">

                            <div className="card-heading">
                                <div>
                                    <h3>Product Variations</h3>
                                    <p>
                                        Add size, color, quantity and multiple images
                                    </p>
                                </div>
                            </div>

                            <div className="add-form-group variation-toggle">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        name="has_variants"
                                        checked={product.has_variants}
                                        onChange={handleChange}
                                    />
                                    This product has multiple variations
                                </label>
                            </div>

                            {product.has_variants && (
                                <div className="variations-container">

                                    {variations.map((variation, index) => (
                                        <div
                                            className="variation-box"
                                            key={index}
                                        >

                                            <div className="variation-header">
                                                <h4>
                                                    Variation {index + 1}
                                                </h4>

                                                <button
                                                    type="button"
                                                    className="remove-variation-button"
                                                    onClick={() =>
                                                        removeVariation(index)
                                                    }
                                                >
                                                    Remove
                                                </button>
                                            </div>

                                            <div className="add-form-grid">

                                                {/* SIZE */}
                                                <div className="add-form-group">
                                                    <label>Size</label>

                                                    <select
                                                        value={variation.size}
                                                        onChange={(e) =>
                                                            handleVariationChange(
                                                                index,
                                                                "size",
                                                                e.target.value
                                                            )
                                                        }
                                                    >
                                                        <option value="">
                                                            Select Size
                                                        </option>
                                                        <option value="XS">XS</option>
                                                        <option value="S">S</option>
                                                        <option value="M">M</option>
                                                        <option value="L">L</option>
                                                        <option value="XL">XL</option>
                                                        <option value="XXL">XXL</option>
                                                    </select>
                                                </div>

                                                {/* COLOR */}
                                                <div className="add-form-group">
                                                    <label>Color</label>

                                                    <input
                                                        type="text"
                                                        value={variation.color}
                                                        onChange={(e) =>
                                                            handleVariationChange(
                                                                index,
                                                                "color",
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder="Enter color"
                                                    />
                                                </div>

                                                {/* QUANTITY */}
                                                <div className="add-form-group">
                                                    <label>Quantity</label>

                                                    <input
                                                        type="number"
                                                        min="0"
                                                        value={variation.quantity}
                                                        onChange={(e) =>
                                                            handleVariationChange(
                                                                index,
                                                                "quantity",
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder="Enter quantity"
                                                    />
                                                </div>

                                                {/* VARIATION IMAGES */}
                                                <div className="add-form-group full-width">

                                                    <label>
                                                        Variation Images
                                                    </label>

                                                    <p>
                                                        You can upload multiple
                                                        images and also add
                                                        image URLs for this
                                                        variation.
                                                    </p>

                                                    {/* LOCAL IMAGE UPLOAD */}
                                                    <div className="variation-image-section">

                                                        <label>
                                                            Upload Images From Device
                                                        </label>

                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            multiple
                                                            onChange={(e) => {
                                                                handleVariationImages(
                                                                    index,
                                                                    e.target.files
                                                                );

                                                                // Same file ko dobara select karne dene ke liye
                                                                e.target.value = "";
                                                            }}
                                                        />

                                                        {/* LOCAL IMAGE PREVIEWS */}
                                                        {variationPreviews[index]?.length > 0 && (
                                                            <div className="variation-image-preview">

                                                                {variationPreviews[index].map(
                                                                    (src, imageIndex) => (
                                                                        <div
                                                                            className="variation-image-item"
                                                                            key={imageIndex}
                                                                        >
                                                                            <img
                                                                                src={src}
                                                                                alt={`Variation ${index + 1} image ${imageIndex + 1}`}
                                                                            />

                                                                            <button
                                                                                type="button"
                                                                                onClick={() =>
                                                                                    removeVariationImage(
                                                                                        index,
                                                                                        imageIndex
                                                                                    )
                                                                                }
                                                                            >
                                                                                Remove
                                                                            </button>
                                                                        </div>
                                                                    )
                                                                )}

                                                            </div>
                                                        )}

                                                    </div>

                                                    {/* IMAGE URLS */}
                                                    <div className="variation-url-section">

                                                        <label>
                                                            Add Image URLs
                                                        </label>

                                                        {variation.imageUrls.map(
                                                            (url, urlIndex) => (
                                                                <div
                                                                    className="variation-url-row"
                                                                    key={urlIndex}
                                                                >

                                                                    <input
                                                                        type="url"
                                                                        value={url}
                                                                        placeholder="https://example.com/image.jpg"
                                                                        onChange={(e) =>
                                                                            handleVariationImageUrl(
                                                                                index,
                                                                                urlIndex,
                                                                                e.target.value
                                                                            )
                                                                        }
                                                                    />

                                                                    {variation.imageUrls.length > 1 && (
                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                removeVariationImageUrl(
                                                                                    index,
                                                                                    urlIndex
                                                                                )
                                                                            }
                                                                        >
                                                                            Remove
                                                                        </button>
                                                                    )}

                                                                </div>
                                                            )
                                                        )}

                                                        <button
                                                            type="button"
                                                            className="add-variation-button"
                                                            onClick={() =>
                                                                addVariationImageUrl(index)
                                                            }
                                                        >
                                                            + Add Another Image URL
                                                        </button>

                                                    </div>

                                                    {/* URL IMAGE PREVIEWS */}
                                                    {variation.imageUrls.some(
                                                        (url) => url.trim() !== ""
                                                    ) && (
                                                        <div className="variation-image-preview">

                                                            {variation.imageUrls.map(
                                                                (url, urlIndex) =>
                                                                    url.trim() !== "" && (
                                                                        <div
                                                                            className="variation-image-item"
                                                                            key={urlIndex}
                                                                        >
                                                                            <img
                                                                                src={url}
                                                                                alt={`Variation ${index + 1} URL image ${urlIndex + 1}`}
                                                                                onError={(e) => {
                                                                                    e.currentTarget.style.opacity = "0.3";
                                                                                }}
                                                                                onLoad={(e) => {
                                                                                    e.currentTarget.style.opacity = "1";
                                                                                }}
                                                                            />

                                                                            <span>
                                                                                Image URL {urlIndex + 1}
                                                                            </span>
                                                                        </div>
                                                                    )
                                                            )}

                                                        </div>
                                                    )}

                                                </div>

                                                {/* VARIATION ATTRIBUTES */}
                                                <div className="add-form-group full-width">

                                                    <label>
                                                        Variation Attributes JSON
                                                    </label>

                                                    <textarea
                                                        value={variation.attributes}
                                                        onChange={(e) =>
                                                            handleVariationChange(
                                                                index,
                                                                "attributes",
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder={'{"Material":"Cotton"}'}
                                                        rows="3"
                                                    />

                                                </div>

                                            </div>
                                        </div>
                                    ))}

                                    <button
                                        type="button"
                                        className="add-variation-button"
                                        onClick={addVariation}
                                    >
                                        + Add Another Variation
                                    </button>

                                </div>
                            )}

                        </div>

                        {/* FEATURED */}
                        <div className="dashboard-card add-product-card">

                            <div className="add-form-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        name="is_featured"
                                        checked={product.is_featured}
                                        onChange={handleChange}
                                    />
                                    Mark as Featured Product
                                </label>
                            </div>

                        </div>

                        {/* BUTTONS */}
                        <div className="add-product-actions">

                            <Link
                                to="/admin/products"
                                className="cancel-button"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                className="submit-product-button"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Saving Product..." : "Save Product"}
                            </button>

                        </div>

                    </form>

                </section>
            </main>
        </div>
    );
}

export default AddProduct;
