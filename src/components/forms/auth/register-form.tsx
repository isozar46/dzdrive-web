"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useTranslations } from "next-intl";

export default function LoginForm() {
  const t = useTranslations("RegisterPage");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    schoolName: "",
    email: "",
    password: "",
    agreeToTerms: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration logic here
    console.log("Registration with:", { ...formData });
    // Show onboarding
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <h1 className="text-4xl font-bold text-yellow-400 mb-2">إنشاء حسابك</h1>
      <p className="text-gray-600 mb-8">
        أنشئ حسابك الآن واستمتع بإدارة سهلة وفعالة لمدرستك. التسجيل سهل وسريع!
      </p>

      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الاسم *
            </label>
            <Input
              type="text"
              name="firstName"
              placeholder="مثال: أحمد"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              اللقب *
            </label>
            <Input
              type="text"
              name="lastName"
              placeholder="مثال: بوزيدة"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            اسم المدرسة *
          </label>
          <Input
            type="text"
            name="schoolName"
            placeholder="أدخل اسم مدرسة القيادة الخاصة بك"
            value={formData.schoolName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            البريد الإلكتروني *
          </label>
          <Input
            type="email"
            name="email"
            placeholder="example@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            كلمة المرور *
          </label>
          <Input
            type="password"
            name="password"
            placeholder="أدخل كلمة المرور"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="terms"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onCheckedChange={(checked) =>
              setFormData((prev) => ({
                ...prev,
                agreeToTerms: checked as boolean,
              }))
            }
          />
          <label htmlFor="terms" className="text-sm text-gray-600">
            أوافق على{" "}
            <a href="#" className="text-blue-600 hover:underline">
              سياسة الخصوصية
            </a>{" "}
            و{" "}
            <a href="#" className="text-blue-600 hover:underline">
              شروط الاستخدام
            </a>
          </label>
        </div>

        <Button className="w-full bg-black text-white hover:bg-gray-800 py-6">
          تسجيل
        </Button>

        <div className="text-center">
          <p className="text-gray-600 text-sm">
            هل لديك حساب بالفعل؟{" "}
            <Link href="/login" className="text-blue-600 hover:underline">
              تسجيل الدخول
            </Link>
          </p>
        </div>
      </form>
    </form>
  );
}
