import axiosInstance from "@/services/axiosInstance";

export type Product = {
  product_id: string;
  product_title: string;
  product_price: number;
  product_description?: string;
  product_image?: string;
  product_category?: string;
  created_timestamp: string;
  updated_timestamp: string;
};

export const productService = {
  async getProducts(page = 1, limit = 10, search = "") {
    const res = await axiosInstance.get("/products", {
      params: { page, limit, search },
    });
    return res.data; // sesuai respon backend (ada is_success, data, pagination)
  },

  async getProductById(product_id: string) {
    const res = await axiosInstance.get("/product", {
      params: { product_id },
    });
    return res.data;
  },

  async createProduct(data: Partial<Product>) {
    const res = await axiosInstance.post("/product", data);
    return res.data;
  },

  async updateProduct(id: string, data: Partial<Product>) {
    const res = await axiosInstance.put(`/product/${id}`, data);
    return res.data;
  },

  async deleteProduct(product_id: string) {
    const res = await axiosInstance.delete(`/product/${product_id}`);
    return res.data;
  },
};
