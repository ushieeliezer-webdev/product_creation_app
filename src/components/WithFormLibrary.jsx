import { useForm } from "react-hook-form";
import "./style.css";

export default function WithFormLibrary () {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    setTimeout(() => {
      alert("Product created!");
      reset();
    }, 1000);
  };

  return (
    <div className="form-container">
      <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
        <h2>Create Product (React Hook Form)</h2>

        <div className="form-group">
          <input
            placeholder="Name"
            {...register("name", {
              required: "Required",
              minLength: { value: 3, message: "Min 3 characters" },
            })}
          />
          <p className="error">{errors.name?.message}</p>
        </div>

        <div className="form-group">
          <input
            type="number"
            placeholder="Price"
            {...register("price", {
              required: "Required",
              validate: (v) => v > 0 || "Must be > 0",
            })}
          />
          <p className="error">{errors.price?.message}</p>
        </div>

        <div className="form-group">
          <textarea
            placeholder="Description"
            {...register("description", {
              maxLength: { value: 200, message: "Max 200 chars" },
            })}
          />
          <p className="error">{errors.description?.message}</p>
        </div>

        <div className="form-group">
          <input
            placeholder="Category"
            {...register("category", {
              required: "Required",
            })}
          />
          <p className="error">{errors.category?.message}</p>
        </div>

        <div className="checkbox-group">
          <input type="checkbox" {...register("inStock")} />
          <label>In Stock</label>
        </div>

        <button disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}
