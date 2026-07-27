import { useEffect, useState } from "react";
import {
  buildMailto,
  createInitialInquiry,
  validateInquiry,
} from "../inquiry.js";
import { productCategories, targetMarkets } from "../site-content.js";

export function InquiryForm({ selectedProduct }) {
  const [values, setValues] = useState(() => createInitialInquiry(selectedProduct));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!selectedProduct) return;
    setValues((current) => ({ ...current, product: selectedProduct }));
  }, [selectedProduct]);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = validateInquiry(values);
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) {
      window.location.href = buildMailto(values);
    }
  }

  return (
    <form className="inquiry-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        <label>
          <span>Name *</span>
          <input
            name="name"
            value={values.name}
            onChange={updateField}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && <small id="name-error" className="field-error">{errors.name}</small>}
        </label>

        <label>
          <span>Company</span>
          <input
            name="company"
            value={values.company}
            onChange={updateField}
            autoComplete="organization"
          />
        </label>

        <label>
          <span>Email *</span>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={updateField}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && <small id="email-error" className="field-error">{errors.email}</small>}
        </label>

        <label>
          <span>Destination Market</span>
          <select name="market" value={values.market} onChange={updateField}>
            <option value="">Select a market</option>
            {targetMarkets.map((market) => <option key={market} value={market}>{market}</option>)}
            <option value="Other">Other</option>
          </select>
        </label>

        <label>
          <span>Product / Category</span>
          <select id="product" name="product" value={values.product} onChange={updateField}>
            <option value="">Select a category</option>
            {productCategories.map((category) => (
              <option key={category.name} value={category.name}>{category.name}</option>
            ))}
            <option value="Other product">Other product</option>
          </select>
        </label>

        <label>
          <span>Estimated Quantity</span>
          <input
            name="quantity"
            value={values.quantity}
            onChange={updateField}
            placeholder="e.g. 1 container"
          />
        </label>
      </div>

      <label className="message-field">
        <span>What do you need? *</span>
        <textarea
          name="message"
          value={values.message}
          onChange={updateField}
          placeholder="Product details, material, dimensions, target price, packaging or timeline."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && <small id="message-error" className="field-error">{errors.message}</small>}
      </label>

      <button className="button button-dark form-submit" type="submit">
        Prepare Email Inquiry
        <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">
        This prepares an email in your mail app. Nothing is sent automatically.
      </p>
    </form>
  );
}
