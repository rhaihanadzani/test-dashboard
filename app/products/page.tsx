"use client";
import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import { productService, Product } from "@/services/productService";
import {
  Table,
  Input,
  Button,
  Space,
  Typography,
  Popconfirm,
  message,
  Modal,
  Form,
  InputNumber,
  Select,
  Card,
  Grid,
  Tag,
  Pagination,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { formatCurrency } from "@/utils/formatCurrency";

const { TextArea } = Input;
const { Option } = Select;
const { useBreakpoint } = Grid;

function debounce<T extends (...args: any[]) => void>(func: T, wait: number) {
  let timeout: NodeJS.Timeout;
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

export default function ProductsPage() {
  const { user } = useAuth();
  const [form] = Form.useForm();
  const [items, setItems] = useState<Product[]>([]);
  const [backendRaw, setBackendRaw] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const screens = useBreakpoint();

  const debouncedSearch = useCallback(
    debounce((term: string) => {
      setPage(1);
      setSearch(term);
    }, 300),
    []
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    debouncedSearch(term);
  };

  useEffect(() => {
    if (user) {
      fetchProducts(page, limit, search);
      fetchCategories();
    }
  }, [user, page, search]);

  const fetchProducts = async (
    page: number,
    limit: number,
    search?: string
  ) => {
    setLoading(true);
    try {
      const res = await productService.getProducts(page, limit, search);
      setBackendRaw(res);
      setItems(res.data || []);
      setTotal(res.pagination?.total || 0);
    } catch (error) {
      message.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const mockCategories = [
        "category1",
        "category2",
        "category3",
        "category4",
        "category5",
        "category6",
        "category7",
        "category8",
        "category9",
        "category10",
        "category11",
        "category12",
        "category13",
        "category14",
        "category15",
      ];
      setCategories(mockCategories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const showModal = (product?: Product) => {
    if (product) {
      setCurrentProduct(product);
      form.setFieldsValue({
        ...product,
      });
    } else {
      setCurrentProduct(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      if (currentProduct) {
        await productService.updateProduct(currentProduct.product_id, values);
        message.success("Product updated successfully");
      } else {
        await productService.createProduct(values);
        message.success("Product created successfully");
      }

      fetchProducts(page, limit, search);
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error submitting form:", error);
      message.error("Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await productService.deleteProduct(id);
      message.success("Product deleted successfully");
      fetchProducts(page, limit, search);
    } catch (error) {
      message.error("Failed to delete product");
    }
  };

  const columns: ColumnsType<Product> = [
    {
      title: <span className="text-sky-700 font-medium">Product</span>,
      dataIndex: "product_title",
      key: "product_title",
      fixed: "left",
      render: (text, record) => (
        <div>
          <div className="font-medium text-sky-800">{text}</div>
          {!screens.md && (
            <div className="text-xs text-sky-600">
              {formatCurrency(record.product_price)}
            </div>
          )}
        </div>
      ),
    },
    {
      title: <span className="text-sky-700 font-medium">Price</span>,
      dataIndex: "product_price",
      key: "product_price",
      render: (price: number) => (
        <span className="font-semibold text-sky-700">
          {formatCurrency(price)}
        </span>
      ),
      responsive: ["md"],
    },
    {
      title: <span className="text-sky-700 font-medium">Category</span>,
      dataIndex: "product_category",
      key: "product_category",
      render: (category: string) => (
        <Tag color="#0284c7" className="text-white">
          {category}
        </Tag>
      ),
      responsive: ["md"],
    },
    {
      title: <span className="text-sky-700 font-medium">Description</span>,
      dataIndex: "product_description",
      key: "product_description",
      render: (desc?: string) =>
        desc ? (
          <div className="max-w-xs truncate text-gray-600">{desc}</div>
        ) : (
          <span className="text-gray-400">-</span>
        ),
      responsive: ["lg"],
    },
    {
      title: <span className="text-sky-700 font-medium">Actions</span>,
      key: "actions",
      fixed: "right",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined className="text-sky-600" />}
            onClick={() => showModal(record)}
            size="small"
            className="bg-sky-100 hover:bg-sky-200 border-sky-200"
          />
          <Popconfirm
            title={
              <span className="text-sky-800">
                Are you sure to delete this product?
              </span>
            }
            onConfirm={() => handleDelete(record.product_id)}
            okText="Yes"
            cancelText="No"
            okButtonProps={{ className: "bg-sky-600 hover:bg-sky-700" }}
          >
            <Button
              icon={<DeleteOutlined className="text-red-500" />}
              size="small"
              className="hover:bg-red-100 border-red-200"
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const renderMobileCard = (item: Product) => (
    <Card
      key={item.product_id}
      className="mb-4 shadow-sm border-0 bg-gradient-to-r from-sky-50 to-white"
      actions={[
        <EditOutlined
          key="edit"
          onClick={() => showModal(item)}
          className="text-sky-600 hover:text-sky-800 text-lg"
        />,
        <Popconfirm
          key="delete"
          title={
            <span className="text-sky-800">
              Are you sure to delete this product?
            </span>
          }
          onConfirm={() => handleDelete(item.product_id)}
          okText="Yes"
          cancelText="No"
          okButtonProps={{ className: "bg-sky-600 hover:bg-sky-700" }}
        >
          <DeleteOutlined className="text-red-500 hover:text-red-700 text-lg" />
        </Popconfirm>,
      ]}
    >
      <Card.Meta
        title={
          <span className="text-sky-800 font-medium">{item.product_title}</span>
        }
        description={
          <div className="space-y-2 mt-2">
            <div>
              <span className="font-semibold text-sky-700">Price:</span>{" "}
              <span className="text-sky-600">
                {formatCurrency(item.product_price)}
              </span>
            </div>
            <div>
              <span className="font-semibold text-sky-700">Category:</span>{" "}
              <Tag color="#0284c7" className="text-white">
                {item.product_category}
              </Tag>
            </div>
            {item.product_description && (
              <div className="mt-2">
                <span className="font-semibold text-sky-700">Description:</span>{" "}
                <div className="line-clamp-2 text-gray-600">
                  {item.product_description}
                </div>
              </div>
            )}
          </div>
        }
      />
    </Card>
  );

  return (
    <div className=" space-y-4  min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 p-4 bg-white rounded-lg shadow-sm border border-sky-100">
        <Typography.Title
          level={4}
          className="!mb-0"
          style={{
            background: "linear-gradient(to right, #0369a1, #0284c7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: 600,
            letterSpacing: "0.5px",
          }}
        >
          Product Management
        </Typography.Title>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <Input.Search
            placeholder="Search products..."
            allowClear
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full"
            style={{ borderColor: "#bae6fd" }}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => showModal()}
            className="bg-sky-600 hover:bg-sky-700 w-full sm:w-auto"
            size="middle"
          >
            Add Product
          </Button>
        </div>
      </div>

      {backendRaw?.is_success === false && (
        <div className="text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
          Backend message: {String(backendRaw?.data ?? "Unknown error")}
        </div>
      )}

      {screens.md ? (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-sky-100">
          <Table
            columns={columns}
            dataSource={items}
            rowKey="product_id"
            loading={loading}
            scroll={{ x: true }}
            pagination={{
              current: page,
              pageSize: limit,
              total: total,
              onChange: (p) => setPage(p),
              showSizeChanger: false,
              responsive: true,
              className:
                "mt-4 [&_.ant-pagination-item]:border-sky-200 [&_.ant-pagination-item]:text-sky-700 [&_.ant-pagination-item-active]:bg-sky-100 [&_.ant-pagination-item-active]:border-sky-300",
            }}
            size="middle"
            className="[&_.ant-table-thead>tr>th]:bg-sky-50 [&_.ant-table-thead>tr>th]:text-sky-700"
          />
        </div>
      ) : (
        <div className="space-y-4">
          {items.map(renderMobileCard)}
          <div className="flex justify-center mt-4">
            <Pagination
              current={page}
              pageSize={limit}
              total={total}
              onChange={(p) => setPage(p)}
              simple
              className="[&_.ant-pagination-item]:border-sky-200 [&_.ant-pagination-item]:text-sky-700 [&_.ant-pagination-item-active]:bg-sky-100 [&_.ant-pagination-item-active]:border-sky-300"
            />
          </div>
        </div>
      )}

      <Modal
        title={
          <span
            className="text-sky-700"
            style={{
              background: "linear-gradient(to right, #0369a1, #0284c7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block",
            }}
          >
            {currentProduct ? "Edit Product" : "Create Product"}
          </span>
        }
        open={isModalOpen}
        onOk={handleSubmit}
        onCancel={handleCancel}
        confirmLoading={loading}
        width={700}
        destroyOnClose
        okButtonProps={{ className: "bg-sky-600 hover:bg-sky-700" }}
        cancelButtonProps={{
          className: "border-sky-300 text-sky-600 hover:border-sky-400",
        }}
        className="[&_.ant-modal-header]:border-b [&_.ant-modal-header]:border-sky-100"
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            product_price: 0,
          }}
        >
          <Form.Item
            name="product_title"
            label={
              <span className="text-sky-700 font-medium">Product Name</span>
            }
            rules={[{ required: true, message: "Please input product name!" }]}
          >
            <Input
              placeholder="Enter product name"
              className="hover:border-sky-300 focus:border-sky-400"
            />
          </Form.Item>

          <Form.Item
            name="product_price"
            label={<span className="text-sky-700 font-medium">Price</span>}
            rules={[{ required: true, message: "Please input price!" }]}
          >
            <InputNumber
              style={{ width: "100%" }}
              className="hover:border-sky-300 focus:border-sky-400"
              formatter={(value) =>
                `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              }
              parser={(value) => value?.replace(/\$\s?|(,*)/g, "") || ""}
            />
          </Form.Item>

          <Form.Item
            name="product_category"
            label={<span className="text-sky-700 font-medium">Category</span>}
            rules={[{ required: true, message: "Please select category!" }]}
          >
            <Select
              placeholder="Select category"
              className="hover:border-sky-300 focus:border-sky-400"
              dropdownStyle={{ backgroundColor: "#f0f9ff" }}
            >
              {categories.map((category) => (
                <Option key={category} value={category}>
                  <span className="text-sky-800">{category}</span>
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="product_description"
            label={
              <span className="text-sky-700 font-medium">Description</span>
            }
          >
            <TextArea
              rows={4}
              placeholder="Enter product description"
              className="hover:border-sky-300 focus:border-sky-400"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
