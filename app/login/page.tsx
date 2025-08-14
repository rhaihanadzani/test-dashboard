"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getIdToken, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Button, Input, Typography, message } from "antd";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import Cookies from "js-cookie";
import Link from "next/link";

const { Title, Text } = Typography;

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      const token = await getIdToken(auth.currentUser!, true);
      Cookies.set("firebase_token", token, { expires: 1 });
      message.success("Login successful!");
      router.push("/products");
    } catch (err) {
      message.error("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 to-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-sky-100 opacity-20 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-sky-200 opacity-15 blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-sky-300 opacity-10 blur-xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-sky-100">
          <div className="text-center mb-8">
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
              Welcome Back
            </Title>
            <Text type="secondary" className="text-sky-600">
              Please enter your credentials to login
            </Text>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sky-700 font-medium mb-2">
                Email
              </label>
              <Input
                size="large"
                placeholder="Enter your email"
                prefix={<MailOutlined className="text-sky-500" />}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="hover:border-sky-300 focus:border-sky-400"
              />
            </div>

            <div>
              <label className="block text-sky-700 font-medium mb-2">
                Password
              </label>
              <Input.Password
                size="large"
                placeholder="Enter your password"
                prefix={<LockOutlined className="text-sky-500" />}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="hover:border-sky-300 focus:border-sky-400"
              />
            </div>

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
              className="bg-sky-600 hover:bg-sky-700 border-sky-600"
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Text className="text-sky-600">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="text-sky-700 font-medium hover:text-sky-800"
              >
                Register here
              </Link>
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
}
