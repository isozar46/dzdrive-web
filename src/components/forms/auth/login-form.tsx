"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslations } from "next-intl";

export default function LoginForm() {
  const t = useTranslations("LoginPage");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login attempt with:", { email, password });
  };

  return (
    <form onSubmit={handleSubmit} className="w-2/5 max-w-lg">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-400 mb-2 text-center md:text-right">
        تسجيل الدخول
      </h1>
      <p className="text-gray-600 mb-6 text-sm sm:text-base text-center md:text-right">
        قم بتسجيل الدخول إلى حسابك
      </p>

      <form className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
            البريد الإلكتروني *
          </label>
          <Input
            type="email"
            placeholder="example@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
            كلمة المرور *
          </label>
          <Input
            type="password"
            placeholder="أدخل كلمة المرور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full"
          />
          <p className="text-xs text-gray-500 mt-2 text-right">
            إعادة تعيين كلمة المرور
          </p>
        </div>

        <Button
          type="submit"
          className="w-full bg-black text-white hover:bg-gray-800 py-3 sm:py-4"
        >
          دخول
        </Button>

        <div className="text-center md:text-right">
          <p className="text-gray-600 text-sm">
            ليس لديك حساب؟{" "}
            <Link href="/register" className="text-blue-600 hover:underline">
              سجل مجانا
            </Link>
          </p>
        </div>
      </form>
    </form>
  );
}
