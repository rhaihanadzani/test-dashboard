"use client";

import React, { useEffect, useState } from "react";
import { Layout, Dropdown, Avatar, Badge, theme, Skeleton } from "antd";
import { UserOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import Cookies from "js-cookie";

const { Header } = Layout;

export default function DashboardHeader() {
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  const router = useRouter();

  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email);
      } else {
        setUserEmail(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);
  const handleLogout = async () => {
    try {
      await logout();
      Cookies.remove("firebase_token");
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const items: MenuProps["items"] = [
    {
      key: "1",
      label: "Dashboard",
      onClick: () => {
        router.push("/");
      },
    },
    {
      key: "2",
      label: "Products",
      onClick: () => {
        router.push("/products");
      },
    },
    {
      type: "divider",
    },
    {
      key: "3",
      label: "Logout",
      onClick: () => {
        handleLogout();
      },
    },
  ];

  return (
    <Header
      style={{
        padding: "0 24px",
        background: colorBgContainer,
        display: "flex",
        alignItems: "center",
        justifyContent: "end",
        position: "sticky",
        top: 0,
        zIndex: 5,
        boxShadow: "0 1px 4px 0 rgba(0, 21, 41, 0.12)",
      }}
      className="header"
    >
      <div className="flex items-center gap-4">
        <Dropdown menu={{ items }} placement="bottomRight" arrow>
          <div className="flex items-center gap-2 cursor-pointer ">
            <Avatar
              icon={<UserOutlined />}
              className="bg-gradient-to-br from-sky-500 to-sky-700"
            />
            {loading ? (
              <Skeleton.Input
                active
                size="small"
                style={{ width: 120, marginTop: 18 }}
                className=""
              />
            ) : (
              <span className="">{userEmail || "Guest"}</span>
            )}
          </div>
        </Dropdown>
      </div>
    </Header>
  );
}
