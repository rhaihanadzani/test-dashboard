"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Button, Input, Typography, message, Form } from "antd";
import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      message.error("Password and confirmation do not match");
      return;
    }

    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, email, password);
      message.success("Registration successful! Please login");
      router.push("/login");
    } catch (err: any) {
      message.error(err.message || "Registration failed");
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
              Create Account
            </Title>
            <Text type="secondary" className="text-sky-600">
              Fill in your details to get started
            </Text>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <Form.Item>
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
                required
              />
            </Form.Item>

            <Form.Item>
              <label className="block text-sky-700 font-medium mb-2">
                Password
              </label>
              <Input.Password
                size="large"
                placeholder="Create password"
                prefix={<LockOutlined className="text-sky-500" />}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="hover:border-sky-300 focus:border-sky-400"
                required
                minLength={6}
              />
            </Form.Item>

            <Form.Item>
              <label className="block text-sky-700 font-medium mb-2">
                Confirm Password
              </label>
              <Input.Password
                size="large"
                placeholder="Confirm your password"
                prefix={<LockOutlined className="text-sky-500" />}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="hover:border-sky-300 focus:border-sky-400"
                required
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
              className="bg-sky-600 hover:bg-sky-700 border-sky-600"
            >
              {loading ? "Creating Account..." : "Register"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Text className="text-sky-600">
              Already have an account?{" "}
              <a
                href="/login"
                className="text-sky-700 font-medium hover:text-sky-800"
                onClick={(e) => {
                  e.preventDefault();
                  router.push("/login");
                }}
              >
                Login here
              </a>
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
}
