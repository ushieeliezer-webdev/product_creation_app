import { useState } from "react";
import "./style.css";

export default function NoFormLlibrary() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    inStock: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const err = {};

    if (!form.name || form.name.length < 3) {
      err.name = "Min 3 characters";
    }

    if (!form.price || Number(form.price) <= 0) {
      err.price = "Price must be > 0";
    }

    if (!form.category) {
      err.category = "Category required";
    }

    if (form.description.length > 200) {
      err.description = "Max 200 chars";
    }

    return err;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const err = validate();
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      alert("Product created!");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="form-container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Create Product (No Library)</h2>

        <div className="form-group">
          <input name="name" placeholder="Name" onChange={handleChange} />
          <p className="error">{errors.name}</p>
        </div>

        <div className="form-group">
          <input
            name="price"
            type="number"
            placeholder="Price"
            onChange={handleChange}
          />
          <p className="error">{errors.price}</p>
        </div>

        <div className="form-group">
          <textarea
            name="description"
            placeholder="Description"
            onChange={handleChange}
          />
          <p className="error">{errors.description}</p>
        </div>

        <div className="form-group">
          <input
            name="category"
            placeholder="Category"
            onChange={handleChange}
          />
          <p className="error">{errors.category}</p>
        </div>

        <div className="checkbox-group">
          <input type="checkbox" name="inStock" onChange={handleChange} />
          <label>In Stock</label>
        </div>

        <button disabled={loading}>
          {loading ? "Creating..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}
