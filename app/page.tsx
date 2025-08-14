"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { productService } from "@/services/productService";
import { Card, Row, Col, Typography, Button, Statistic, message } from "antd";
import {
  ShoppingCartOutlined,
  ArrowRightOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";

const { Title, Text } = Typography;

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchProductsCount();
    }
  }, [user]);

  const fetchProductsCount = async () => {
    setLoading(true);
    try {
      const res = await productService.getProducts(1, 1);
      setTotalProducts(res.pagination?.total || 0);
    } catch (error) {
      message.error("Failed to fetch products data");
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="space-y-6 min-h-screen">
      <div className="p-6 bg-white rounded-xl shadow-sm border border-sky-100">
        <Title
          level={2}
          className="!mb-2"
          style={{
            background: "linear-gradient(to right, #0369a1, #0284c7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: 600,
          }}
        >
          {getGreeting()}, {user?.email || "User"}!
        </Title>
        <Text type="secondary" className="text-sky-600">
          Here's what's happening with your store today
        </Text>
      </div>

      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} md={12}>
          <Card
            className="h-full border-0 shadow-sm"
            bodyStyle={{ padding: 20 }}
            style={{
              background: "linear-gradient(135deg, #ffffff, #f0f9ff)",
              border: "1px solid #e0f2fe",
            }}
          >
            <div className="flex justify-between items-start">
              <div>
                <Statistic
                  title={
                    <span className="text-sky-700 font-medium">
                      Total Products
                    </span>
                  }
                  value={totalProducts}
                  loading={loading}
                  valueStyle={{
                    color: "#0369a1",
                    fontSize: 28,
                    fontWeight: 600,
                  }}
                />
                <Button
                  className="mt-4 bg-sky-600 hover:bg-sky-700 text-white"
                  onClick={() => router.push("/products")}
                  size="middle"
                >
                  View Products <ArrowRightOutlined />
                </Button>
              </div>
              <div className="p-3 bg-sky-100 rounded-lg">
                <ShoppingCartOutlined className="text-sky-600 text-2xl" />
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card
            className="h-full border-0 shadow-sm"
            style={{
              background: "linear-gradient(135deg, #ffffff, #f0f9ff)",
              border: "1px solid #e0f2fe",
            }}
          >
            <div className="flex justify-between items-start">
              <div>
                <Statistic
                  title={
                    <span className="text-sky-700 font-medium">
                      Active User
                    </span>
                  }
                  value={user?.email || "Guest"}
                  loading={!user}
                  valueStyle={{
                    color: "#0369a1",
                    fontSize: 28,
                    fontWeight: 600,
                  }}
                />
                <div className="mt-4">
                  <Text type="secondary" className="text-sky-600">
                    Last login:{" "}
                    {new Date().toLocaleDateString("id-ID", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </Text>
                </div>
              </div>
              <div className="p-3 bg-sky-100 rounded-lg">
                <UserOutlined className="text-sky-600 text-2xl" />
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <div
        className="p-6 rounded-md"
        style={{
          background: "linear-gradient(135deg, #ffffff, #f0f9ff)",
          border: "1px solid #e0f2fe",
        }}
      >
        <Title level={3} className="!mb-2 !text-sky-700">
          Ready to grow your business?
        </Title>
        <Text className="!text-sky-700 block mb-4">
          Start by adding more products to your inventory
        </Text>
        <Button
          className="mt-4 bg-sky-600 hover:bg-sky-700 text-white"
          onClick={() => router.push("/products")}
          size="large"
        >
          Manage Products
        </Button>
      </div>
    </div>
  );
}
