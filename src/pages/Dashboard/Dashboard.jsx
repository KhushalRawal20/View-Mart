import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Pagination, Rating, CircularProgress } from "@mui/material";
import { getProducts } from "../../services/productService";
import styles from "./Dashboard.module.css";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 8;
  const navigate = useNavigate();

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const skip = (page - 1) * limit;
      const data = await getProducts(limit, skip);
      setProducts(data.products);
      setTotal(data.total);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  if (loading && products.length === 0) {
    return (
      <div className="flex-center" style={{ minHeight: "60vh" }}>
        <CircularProgress />
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>All Products</h1>

      <div className={styles.grid}>
        {products.map((product) => (
          <div
            key={product.id}
            className={styles.productCard}
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className={styles.productImage}
            />
            <div className={styles.productContent}>
              <div className={styles.productHeader}>
                <span className={styles.productTitle}>{product.title}</span>
                <span className={styles.category}>{product.category}</span>
              </div>

              <p className={styles.brand}>{product.brand}</p>

              <div className={styles.ratingRow}>
                <Rating
                  value={product.rating}
                  precision={0.1}
                  size="small"
                  readOnly
                />
                <span style={{ fontSize: "12px" }}>({product.rating})</span>
              </div>

              <div className={styles.priceRow}>
                <span className={styles.price}>${product.price}</span>
                <span className={styles.oldPrice}>
                  $
                  {Math.round(
                    product.price * (1 + product.discountPercentage / 100)
                  )}
                </span>
                <span className={styles.discount}>
                  {product.discountPercentage}% OFF
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.paginationContainer}>
        <Pagination
          count={Math.ceil(total / limit)}
          page={page}
          onChange={handlePageChange}
          color="primary"
          showFirstButton
          showLastButton
        />
      </div>
    </div>
  );
};

export default Dashboard;
