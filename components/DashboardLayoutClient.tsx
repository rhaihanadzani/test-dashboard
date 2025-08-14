"use client";
import React, { useEffect, useState } from "react";
import { Layout, theme } from "antd";
import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { usePathname } from "next/navigation";

const { Content } = Layout;

export function DashboardLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const pathname = usePathname();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  if (pathname === "/login" || pathname === "/register") {
    return <>{children}</>;
  }
  if (!isMounted) return null;

  return (
    <Layout hasSider className="min-h-screen">
      <DashboardSidebar />
      <Layout>
        <DashboardHeader />
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: 280,
            marginLeft: 270,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
          className="main-content"
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
