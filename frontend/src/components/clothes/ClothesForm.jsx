import { useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { validateCloth } from "../../utils/Validators";
export default function ClothesForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    title: initial?.title ?? "",
    description: initial?.description ?? "",
    category_id: initial?.category_id ?? "",
    gender: initial?.gender ?? "",
    size: initial?.size ?? "",
    item_condition: initial?.item_condition ?? "",
    rent_price: initial?.rent_price ?? "",
    buy_price: initial?.buy_price ?? "",
    stock: initial?.stock ?? 1,
    image_url: initial?.image_url ?? "",
    status: initial?.status ?? "available",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateCloth(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitting(true);
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        category_id: String(form.category_id).trim(),
        gender: form.gender.trim(),
        size: form.size.trim(),
        item_condition: form.item_condition.trim(),
        rent_price: String(form.rent_price).trim(),
        buy_price: String(form.buy_price).trim(),
        stock: String(form.stock).trim(),
        image_url: form.image_url.trim(),
        status: form.status.trim(),
      });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <Card className="mb-6">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-4 flex flex-col gap-4"
      >
        <Alert>{serverError}</Alert>
        <Input
          id="cloth-title"
          name="title"
          label="Title"
          placeholder="Clothing title"
          value={form.title}
          onChange={handleChange}
          error={errors.title}
        />
        <Input
          id="cloth-description"
          name="description"
          label="Description"
          placeholder="Short description"
          value={form.description}
          onChange={handleChange}
        />
        <Input
          id="cloth-category"
          name="category_id"
          label="Category id"
          placeholder="For example 1"
          value={form.category_id}
          onChange={handleChange}
        />
        <Input
          id="cloth-gender"
          name="gender"
          label="Gender"
          placeholder="men or women"
          value={form.gender}
          onChange={handleChange}
          error={errors.gender}
        />
        <Input
          id="cloth-size"
          name="size"
          label="Size"
          placeholder="For example M"
          value={form.size}
          onChange={handleChange}
        />
        <Input
          id="cloth-condition"
          name="item_condition"
          label="Condition"
          placeholder="For example Excellent"
          value={form.item_condition}
          onChange={handleChange}
        />
        <Input
          id="cloth-rent"
          name="rent_price"
          label="Rent price per day"
          placeholder="For example 35"
          value={form.rent_price}
          onChange={handleChange}
          error={errors.rent_price}
        />
        <Input
          id="cloth-buy"
          name="buy_price"
          label="Buy price"
          placeholder="For example 99"
          value={form.buy_price}
          onChange={handleChange}
          error={errors.buy_price}
        />
        <Input
          id="cloth-stock"
          name="stock"
          label="Stock"
          placeholder="For example 1"
          value={form.stock}
          onChange={handleChange}
          error={errors.stock}
        />
        <Input
          id="cloth-image"
          name="image_url"
          label="Image URL"
          placeholder="For example /images/dress.jpg"
          value={form.image_url}
          onChange={handleChange}
        />
        <Input
          id="cloth-status"
          name="status"
          label="Status"
          placeholder="available or unavailable"
          value={form.status}
          onChange={handleChange}
          error={errors.status}
        />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}