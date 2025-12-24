import { CircleX } from "lucide-react";
import { useEffect, useState } from "react";
import { EMPTY_FORM, parseInitialData, validateProductForm, buildProductPayload } from "@/features/product/productForm";


function ProductModal({ open, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  /* ================= EFFECT ================= */
  useEffect(() => {
    if (!open) return;

    if (initialData) {
      setForm(parseInitialData(initialData));
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [initialData, open]);
  
  if(!open) return null;

  /* ================= HANDLERS ================= */
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors(prev => {
      const clone = { ...prev };
      delete clone[name];
      return clone;
    });
    }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validateProductForm(form);
    setErrors(newErrors);
    console.log(newErrors);
    
    if (Object.keys (newErrors).length > 0) return;
    onSubmit(buildProductPayload(form));
  }

  /* ================= UI ================= */
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="overflow-hidden w-full max-w-3xl rounded-xl bg-white shadow-lg">
        <div className="max-h-[90vh] overflow-y-auto p-6">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-emerald-700">
                {initialData ? "Sửa sản phẩm" : "Thêm sản phẩm"}
            </h2>
            <CircleX
                size={28}
                onClick={onClose}
                className="cursor-pointer stroke-gray-500 hover:stroke-red-500 transition-colors duration-200"
            />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            {[
                ["title", "Tên sản phẩm"],
                ["category", "Danh mục"],
                ["price", "Giá"],
                ["discountPercentage", "Giảm giá (%)"],
                ["rating", "Rating"],
                ["stock", "Tồn kho"],
                ["brand", "Thương hiệu"],
                ["sku", "SKU"],
                ["weight", "Khối lượng"],
                ["minimumOrderQuantity", "Số lượng tối thiểu"],
                ["thumbnail", "Ảnh (URL)"],
                ["tagsInput", "Tags (cách nhau bởi dấu ,)"],
            ].map(([name, label]) => (
                <div key={name}>
                <label className="mb-1 block text-sm font-medium text-emerald-600">
                    {label}
                </label>
                <input
                    name={name}
                    value={form?.[name] ?? ""}
                    onChange={handleChange}
                    className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none ${
                    errors[name]
                        ? "border-red-500"
                        : "border-gray-300 focus:border-emerald-500"
                    }`}
                />
                {errors[name] && (
                    <p className="mt-1 text-xs text-red-500">{errors[name]}</p>
                )}
                </div>
            ))}

            {/* Description */}
            <div className="col-span-2">
                <label className="mb-1 block text-sm font-medium text-emerald-600">
                Mô tả
                </label>
                <textarea
                name="description"
                value={form?.description??""}
                onChange={handleChange}
                rows={3}
                className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none ${
                    errors.description
                    ? "border-red-500"
                    : "border-gray-300 focus:border-emerald-500"
                }`}
                />
                {errors.description && (
                <p className="mt-1 text-xs text-red-500">
                    {errors.description}
                </p>
                )}
            </div>

            {/* Actions */}
            <div className="col-span-2 mt-4 flex justify-end gap-3">
                <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-md border px-4 py-2 bg-gray-100 hover:bg-gray-200 transition-colors duration-150"
                >
                Hủy
                </button>
                <button
                type="submit"
                className="cursor-pointer rounded-md bg-emerald-600 px-5 py-2 font-semibold text-white hover:bg-emerald-700 transition-colors duration-150"
                >
                Lưu
                </button>
            </div>
            </form>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
