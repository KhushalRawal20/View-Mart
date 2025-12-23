import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CircularProgress, Rating } from "@mui/material";
import { getProductById } from "../../services/productService";
import styles from "./ProductDetail.module.css";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
        setSelectedImage(data.thumbnail);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex-center" style={{ minHeight: "60vh" }}>
        <CircularProgress />
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.errorContainer}>
        <h2>Product not found</h2>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          <ArrowBackIcon /> Back to Listing
        </button>
      </div>
    );
  }

  const displayDetails = Object.entries(product).filter(
    ([key]) =>
      ![
        "id",
        "thumbnail",
        "images",
        "title",
        "description",
        "price",
        "discountPercentage",
        "rating",
        "stock",
        "brand",
        "category",
        "reviews",
        "meta",
      ].includes(key)
  );

  const renderSpecValue = (key, value) => {
    if (key === "dimensions" && typeof value === "object") {
      return `${value.width} x ${value.height} x ${value.depth} cm`;
    }
    if (key === "tags" && Array.isArray(value)) {
      return value.join(", ");
    }
    if (key === "reviews" || key === "meta") {
      return null;
    }
    if (typeof value === "boolean") {
      return value ? "Yes" : "No";
    }
    if (typeof value === "object") {
      return JSON.stringify(value);
    }
    return value.toString();
  };

  return (
    <div className={styles.productDetail}>
      <div className="container">
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          <ArrowBackIcon className={styles.btnIcon} />
          <span>Back</span>
        </button>

        <div className={styles.gridContainer}>
          {/* Left Column: Product Image */}
          <div className={styles.imageSection}>
            <div className={styles.mainImageWrapper}>
              <img
                key={selectedImage || product.thumbnail}
                src={selectedImage || product.thumbnail}
                alt={product.title}
                className={styles.mainImage}
              />
            </div>

            {product.images?.length > 0 && (
              <div className={styles.thumbnailScroll}>
                {product.images.map((img, idx) => (
                  <div
                    key={idx}
                    className={`${styles.thumbnailWrapper} ${selectedImage === img ? styles.activeThumbnail : ""
                      }`}
                    onClick={() => setSelectedImage(img)}
                  >
                    <img
                      src={img}
                      alt={`View ${idx + 1}`}
                      className={styles.thumbnail}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Details */}
          <div className={styles.infoSection}>
            <div className={styles.headerInfo}>
              <div className={styles.brandBadge}>
                <CheckCircleIcon style={{ fontSize: 14 }} /> {product.brand}
              </div>
              <h1 className={styles.title}>{product.title}</h1>

              <div className={styles.ratingRow}>
                <Rating
                  value={product.rating}
                  precision={0.1}
                  readOnly
                  size="small"
                />
                <span className={styles.ratingCount}>
                  ({product.rating} Rating)
                </span>
                <span className={styles.dotSeparator}>•</span>
                <span className={styles.stockStatus}>
                  {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            </div>

            <div className={styles.priceCard}>
              <div className={styles.priceRow}>
                <span className={styles.currency}>$</span>
                <span className={styles.price}>{product.price}</span>
                {product.discountPercentage > 0 && (
                  <>
                    <span className={styles.oldPrice}>
                      $
                      {Math.round(
                        product.price * (1 + product.discountPercentage / 100)
                      )}
                    </span>
                    <span className={styles.discountBadge}>
                      {product.discountPercentage}% OFF
                    </span>
                  </>
                )}
              </div>
              <p className={styles.taxNote}>Inclusive of all taxes</p>
            </div>

            <div className={styles.description}>
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className={styles.actionButtons}>
              <button className={`${styles.actionBtn} ${styles.cartBtn}`}>
                <ShoppingCartIcon />
                Add to Cart
              </button>
              <button className={`${styles.actionBtn} ${styles.buyBtn}`}>
                <FlashOnIcon />
                Buy Now
              </button>
            </div>

            <div className={styles.specSection}>
              <h3 className={styles.specTitle}>Product Specifications</h3>
              <div className={styles.specGrid}>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>Category</span>
                  <span className={styles.specValue}>{product.category}</span>
                </div>
                {displayDetails.map(([key, value]) => (
                  <div key={key} className={styles.specItem}>
                    <span className={styles.specLabel}>
                      {key.replace(/([A-Z])/g, " $1")}
                    </span>
                    <span className={styles.specValue}>
                      {renderSpecValue(key, value)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
