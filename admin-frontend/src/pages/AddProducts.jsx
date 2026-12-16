import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import "../pages/Dashboard.css";
import "./AddProducts.css";

function AddProduct() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [ categories, setCategories ] = useState([]);
    const [ categoryLoading, setCategoryLoading ] = useState(true);
    const [ categoryError, setCategoryError ] = useState("");
    const [ attributes, setAttributes ] = useState([]);
    const [ attributesLoading, setAttributesLoading ] = useState(true);


    useEffect(() => {

    const fetchData = async () => {
        const token = localStorage.getItem("adminToken");

        // FETCH CATEGORIES
        try {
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

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to fetch categories");
            }

            setCategories(data.categories);

        } catch (error) {
            setCategoryError(error.message);
        } finally {
            setCategoryLoading(false);
        }

        // FETCH ATTRIBUTES
        try {
            const response = await fetch(
                "http://localhost:5001/api/admin/getattributes",
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to fetch attributes");
            }

            setAttributes(data.attributes);

        } catch (error) {
            console.error("Attributes Error:", error);
        } finally {
            setAttributesLoading(false);
        }
    };

    fetchData();

}, []);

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

    const [variationType, setVariationType] = useState("none");
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedColors, setSelectedColors] = useState([]);
    const [variations, setVariations] = useState([]);
    const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL"];
    const colorOptions = [
        "Black",
        "Red",
        "Blue",
        "Green",
        "White"
    ];

    const [preview, setPreview] = useState("");
    const [variationPreviews, setVariationPreviews] = useState({});

    const closeSidebar = () => setSidebarOpen(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setProduct((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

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

    const addVariation = () => {
        setVariations((prev) => [
            ...prev,
            {
                size: "",
                color: "",
                quantity: "",
                images: [],
                attributes: ""
            }
        ]);
    };

    const removeVariation = (index) => {
        setVariations((prev) =>
            prev.filter((_, i) => i !== index)
        );

        setVariationPreviews((prev) => {
            const updated = { ...prev };
            delete updated[index];
            return updated;
        });
    };

    const handleVariationChange = (index, field, value) => {
        setVariations((prev) =>
            prev.map((variation, i) =>
                i === index
                    ? { ...variation, [field]: value }
                    : variation
            )
        );
    };

    const handleVariationImages = (index, files) => {
        const selectedFiles = Array.from(files);

        setVariations((prev) =>
            prev.map((variation, i) =>
                i === index
                    ? {
                        ...variation,
                        images: selectedFiles
                    }
                    : variation
            )
        );

        setVariationPreviews((prev) => ({
            ...prev,
            [index]: selectedFiles.map((file) =>
                URL.createObjectURL(file)
            )
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!product.name.trim()) {
            alert("Please enter product name");
            return;
        }

        if (!product.price) {
            alert("Please enter product price");
            return;
        }

        if (product.has_variants && variations.length === 0) {
            alert("Please add at least one variation");
            return;
        }

        const formData = {
            ...product,
            variations: product.has_variants ? variations : []
        };

        console.log("Product Data:", formData);

        alert("Product details are ready. Check console for submitted data.");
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
                        <Link to="/admin/products" className="view-all-button">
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
                                            {categoryLoading ? "Loading categories..." : "Select Category"}
                                        </option>

                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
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

                        {/* MAIN IMAGE */}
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
                                        <img src={preview} alt="Product preview" />
                                    </div>
                                )}
                            </div>

                        </div>

                        {/* ATTRIBUTES */}
                        <div className="dashboard-card add-product-card">

                            <div className="card-heading">
                                <div>
                                    <h3>Product Attributes</h3>
                                    <p>Additional product information in JSON format</p>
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

                        {/* VARIATIONS */}
                        <div className="dashboard-card add-product-card">

                            <div className="card-heading">
                                <div>
                                    <h3>Product Variations</h3>
                                    <p>Add size, color, quantity and multiple images</p>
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
                                        <div className="variation-box" key={index}>

                                            <div className="variation-header">
                                                <h4>Variation {index + 1}</h4>

                                                <button
                                                    type="button"
                                                    className="remove-variation-button"
                                                    onClick={() => removeVariation(index)}
                                                >
                                                    Remove
                                                </button>
                                            </div>

                                            <div className="add-form-grid">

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
                                                        <option value="">Select Size</option>
                                                        <option value="XS">XS</option>
                                                        <option value="S">S</option>
                                                        <option value="M">M</option>
                                                        <option value="L">L</option>
                                                        <option value="XL">XL</option>
                                                        <option value="XXL">XXL</option>
                                                    </select>
                                                </div>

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

                                                <div className="add-form-group full-width">
                                                    <label>Multiple Variation Images</label>

                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        multiple
                                                        onChange={(e) =>
                                                            handleVariationImages(
                                                                index,
                                                                e.target.files
                                                            )
                                                        }
                                                    />

                                                    {variationPreviews[index]?.length > 0 && (
                                                        <div className="variation-image-preview">
                                                            {variationPreviews[index].map(
                                                                (src, imageIndex) => (
                                                                    <img
                                                                        key={imageIndex}
                                                                        src={src}
                                                                        alt={`Variation ${index + 1} image ${imageIndex + 1}`}
                                                                    />
                                                                )
                                                            )}
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="add-form-group full-width">
                                                    <label>Variation Attributes JSON</label>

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
                            >
                                Save Product
                            </button>

                        </div>

                    </form>

                </section>
            </main>
        </div>
    );
}

export default AddProduct;
