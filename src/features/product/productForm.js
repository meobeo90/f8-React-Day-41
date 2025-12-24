export const EMPTY_FORM = {
  title: "",
  description: "",
  category: "",
  price: "",
  discountPercentage: "",
  rating: "",
  stock: "",
  tagsInput: "",
  brand: "",
  sku: "",
  weight: "",
  minimumOrderQuantity: "",
  thumbnail: "",
};

export function parseInitialData(product) {
  let tagsInput = "";
  try {
    const array = JSON.parse(product.tags);
    if (Array.isArray(array)) {
      tagsInput = array.join(", ");
    }
  } catch {
    tagsInput = "";
  }
  return {
    ...product,
    tagsInput,
  };
}

export function validateProductForm(form) {
  const errors = {};
  Object.entries(form).forEach(([key, value]) => {
    if (!value) errors[key] = "Trường này là thông tin bắt buộc";
  });

  const numberFields = [
    "price",
    "discountPercentage",
    "rating",
    "stock",
    "weight",
    "minimumOrderQuantity",
  ];
  numberFields.forEach((field) => {
    if (form[field] && isNaN(Number(form[field]))) {
      errors[field] = "Vui lòng nhập định dạng số hợp lệ";
    }
  });
  return errors;
}

export function buildProductPayload(form) {
  const tagsArray = form.tagsInput
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return {
    ...form,
    price: Number(form.price),
    discountPercentage: Number(form.discountPercentage),
    rating: Number(form.rating),
    stock: Number(form.stock),
    tags: tagsArray,
    weight: Number(form.weight),
    minimumOrderQuantity: Number(form.minimumOrderQuantity),
  };
}
