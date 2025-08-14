import React from "react";
import { Layout, Menu, Button, Space } from "antd";
import {
  DashboardOutlined,
  ShoppingCartOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import Cookies from "js-cookie";

const { Sider } = Layout;

export default function DashboardSidebar() {
  const [collapsed, setCollapsed] = React.useState(false);
  const { logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const getSelectedKey = () => {
    if (pathname === "/") return "dashboard";
    if (pathname.startsWith("/products")) return "products";
    return "dashboard";
  };

  const handleLogout = async () => {
    try {
      await logout();
      Cookies.remove("firebase_token");
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const items = [
    {
      key: "dashboard",
      icon: (
        <DashboardOutlined className="text-sky-600 group-hover:text-white" />
      ),
      label: (
        <Link href="/" className="group">
          <span className="text-sky-700 group-hover:text-white font-medium">
            Dashboard
          </span>
        </Link>
      ),
    },
    {
      key: "products",
      icon: (
        <ShoppingCartOutlined className="text-sky-600 group-hover:text-white" />
      ),
      label: (
        <Link href="/products" className="group">
          <span className="text-sky-700 group-hover:text-white font-medium">
            Products
          </span>
        </Link>
      ),
    },
  ];

  const logoutItem = {
    key: "logout",
    icon: <LogoutOutlined className=" group-hover:text-white" />,
    label: <span className=" group-hover:text-white font-medium">Logout</span>,
    onClick: handleLogout,
  };

  return (
    <>
      {collapsed && (
        <Button
          type="text"
          icon={<MenuUnfoldOutlined className="text-sky-600" />}
          onClick={() => setCollapsed(false)}
          className="block md:hidden"
          style={{
            position: "fixed",
            top: 16,
            left: 16,
            zIndex: 101,
            width: 48,
            height: 48,
            marginTop: -12,
          }}
        />
      )}

      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        breakpoint="lg"
        collapsedWidth="0"
        width={250}
        style={{
          background: "#fff",
          height: "100vh",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 100,
        }}
        trigger={null}
        className="sidebar"
      >
        <div
          className="p-4 bg-gradient-to-br from-sky-600 to-sky-800"
          style={{
            position: "relative",
          }}
        >
          <h1
            className="text-xl font-bold text-center hidden md:block"
            style={{
              color: "white",
              textShadow: `
                0 0 10px rgba(255, 255, 255, 0.5),
                0 0 20px rgba(255, 255, 255, 0.3),
                0 0 30px rgba(255, 255, 255, 0.2)
              `,
              letterSpacing: "1px",
              fontWeight: 700,
              background: "linear-gradient(to right, #ffffff, #e0f2fe)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "glow 2s ease-in-out infinite alternate",
            }}
          >
            Dashboard
          </h1>

          <div className="block md:hidden">
            <Space
              align="center"
              style={{ width: "100%", justifyContent: "space-between" }}
            >
              <h1
                className="text-xl font-bold text-center"
                style={{
                  color: "white",
                  textShadow: `
                    0 0 5px rgba(255, 255, 255, 0.7),
                    0 0 10px rgba(255, 255, 255, 0.5)
                  `,
                  letterSpacing: "0.5px",
                  background: "linear-gradient(to right, #ffffff, #e0f2fe)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Dashboard
              </h1>
              {!collapsed && (
                <Button
                  type="text"
                  icon={<MenuFoldOutlined className="text-white" />}
                  onClick={() => setCollapsed(true)}
                  className="block md:hidden"
                  style={{
                    width: 48,
                    height: 48,
                    marginRight: -12,
                    marginTop: -12,
                  }}
                />
              )}
            </Space>
          </div>
        </div>

        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[getSelectedKey()]}
          items={items}
          className="sidebar-menu"
          style={{
            background: "transparent",
            borderRight: 0,
          }}
        />

        <div className="absolute bottom-0 w-full ">
          <Menu
            theme="light"
            mode="inline"
            items={[logoutItem]}
            style={{
              background: "transparent",
              borderRight: 0,
            }}
          />
        </div>
      </Sider>
    </>
  );
}
