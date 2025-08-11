import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isEdit = location.state?.isEdit || false;

  const [form, setForm] = useState({
    productTitle: "",
    productDescription: "",
    price: "",
    avatar: "",
  });

  // Fetch single product
  const fetchProduct = async () => {
    try {
      const response = await axios.get(
        `https://68919b96447ff4f11fbd0fc0.mockapi.io/product-eCommerce/${id}`
      );

      console.log("API Response:", response.data); 

      setForm({
        productTitle: response.data.productTitle || "",
        productDescription: response.data.productDescription || "",
        price: response.data.price || "",
        avatar:
          response.data.avatar || 
          response.data.image || 
          "https://via.placeholder.com/150", 
      });
    } catch (error) {
      toast.error("Failed to load product");
    }
  };

  useEffect(() => {
    if (isEdit) {
      fetchProduct();
    } else {
      fetchProduct();
    }
  }, [id, isEdit]);

  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await axios.put(
          `https://68919b96447ff4f11fbd0fc0.mockapi.io/product-eCommerce/${id}`,
          form
        );
        toast.success("Product updated successfully");
      } else {
        await axios.post(
          `https://68919b96447ff4f11fbd0fc0.mockapi.io/product-eCommerce`,
          form
        );
        toast.success("Product added successfully");
      }
      navigate("/");
    } catch (error) {
      toast.error(isEdit ? "Update failed" : "Post failed");
    }
  };

 
  if (isEdit) {

return (
  <div className="edit-product-wrapper">
    <div className="edit-product-card">
      <h2>Edit Product</h2>

      <input
        className="form-control"
        name="productTitle"
        value={form.productTitle}
        onChange={handleChange}
        placeholder="Title"
      />

      <input
        className="form-control"
        name="avatar"
        value={form.avatar}
        onChange={handleChange}
        placeholder="Image URL"
      />

      <input
        className="form-control"
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="Price"
      />

      <textarea
        className="form-control textarea"
        name="productDescription"
        value={form.productDescription}
        onChange={handleChange}
        placeholder="Description"
      ></textarea>

      <button className="btn-save" onClick={handleSubmit}>Save Changes</button>
    </div>
  </div>
);


    
  }

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>{form.productTitle}</h2>

      <img
        src={form.avatar || "https://via.placeholder.com/150"}
        alt={form.productTitle}
        style={{ height: "380px",width:"500px"}}
      />
      <p>
        <strong>Description:</strong> {form.productDescription}
      </p>
      <p>
        <strong>Price:</strong> ${form.price}
      </p>
      <p>
        <strong>Return Policy:</strong> 8-day easy return
      </p>
    </div>
  );
};

export default ProductDetail;
