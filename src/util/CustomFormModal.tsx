import React, { useState, useEffect } from "react";

type FieldType = "text" | "number" | "textarea" | "select";

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: { label: string; value: string }[]; // for select only
}

interface CustomFormProps {
  isOpen: boolean;
  title?: string;
  fields: FormField[];
  initialValues: Record<string, any>;
  onClose: () => void;
  onSubmit: (data: Record<string, any>) => void;
  loading?: boolean;
  error?: string | null;
  success?: boolean;
}

const CustomFormModal: React.FC<CustomFormProps> = ({
  isOpen,
  title,
  fields,
  initialValues,
  onClose,
  onSubmit,
  loading = false,
  error = null,
  success = false,
}) => {
  const [formData, setFormData] = useState<Record<string, any>>(initialValues);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      setFormData(initialValues);
      setValidationErrors({});
    }
  }, [isOpen, initialValues]);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    fields.forEach(({ name, label, required }) => {
      if (required && !formData[name]) {
        errors[name] = `${label} is required`;
      }
    });
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md mx-4 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{title || "Form"}</h2>
          <button
            className="text-gray-700 hover:text-gray-900 text-2xl font-bold"
            onClick={onClose}
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {fields.map(({ name, label, type, placeholder, options, required }) => {
            const error = validationErrors[name];
            switch (type) {
              case "textarea":
                return (
                  <div key={name}>
                    <label htmlFor={name} className="block mb-1 font-medium">
                      {label} {required && <span className="text-red-600">*</span>}
                    </label>
                    <textarea
                      id={name}
                      name={name}
                      placeholder={placeholder}
                      value={formData[name]}
                      onChange={handleChange}
                      className={`w-full border rounded-md p-2 focus:outline-none ${
                        error ? "border-red-500" : "border-gray-300"
                      }`}
                      rows={4}
                    />
                    {error && <p className="text-red-600 mt-1 text-sm">{error}</p>}
                  </div>
                );
              case "select":
                return (
                  <div key={name}>
                    <label htmlFor={name} className="block mb-1 font-medium">
                      {label} {required && <span className="text-red-600">*</span>}
                    </label>
                    <select
                      id={name}
                      name={name}
                      value={formData[name]}
                      onChange={handleChange}
                      className={`w-full border rounded-md p-2 focus:outline-none ${
                        error ? "border-red-500" : "border-gray-300"
                      }`}
                    >
                      <option value="">Select {label}</option>
                      {options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {error && <p className="text-red-600 mt-1 text-sm">{error}</p>}
                  </div>
                );
              default:
                // text or number input
                return (
                  <div key={name}>
                    <label htmlFor={name} className="block mb-1 font-medium">
                      {label} {required && <span className="text-red-600">*</span>}
                    </label>
                    <input
                      id={name}
                      name={name}
                      type={type}
                      placeholder={placeholder}
                      value={formData[name]}
                      onChange={handleChange}
                      className={`w-full border rounded-md p-2 focus:outline-none ${
                        error ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    {error && <p className="text-red-600 mt-1 text-sm">{error}</p>}
                  </div>
                );
            }
          })}

          {error && (
            <p className="text-red-600 text-center text-sm mb-2">{error}</p>
          )}

          {success && (
            <p className="text-green-600 text-center text-sm mb-2 font-semibold">
              Submitted successfully!
            </p>
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50`}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomFormModal;
