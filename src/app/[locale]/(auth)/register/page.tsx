import Image from "next/image";
import RegisterForm from "@/components/forms/auth/register-form";
import { Locale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import Link from "next/link";

export default function RegisterPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const t = useTranslations("RegisterPage");
  const { locale } = use(params);
  // Enable static rendering
  setRequestLocale(locale);

  return (
    <div className="min-h-screen flex" dir="rtl">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center bg-white p-8">
        <RegisterForm />
      </div>

      {/* Right Side - Features */}
      <div className="hidden md:flex md:w-2/5 bg-black text-white flex-col items-center justify-center p-6 md:p-8">
        <div className="text-center md:text-right max-w-md">
          {/* <div className="flex items-center justify-center md:justify-start gap-2 mb-6"></div> */}
          <div className="mb-16">
            <Link href="/" className="">
              <Image
                src="/logo.svg"
                alt="logo"
                width={220}
                height={44}
                className="object-contain mx-auto md:mx-0"
              />
            </Link>
          </div>
        </div>

        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">
          إدارة مدرستك بكل <span className="text-yellow-400">سهولة</span>
        </h2>

        <p className="text-gray-400 text-xs sm:text-sm mb-6">
          كن جزءاً من مستقبل إدارة مدارس القيادة. اقضِ وقتاً أقل في الإدارة
          وأكثر في التعليم.
        </p>

        <ul className="space-y-3 text-right">
          <li className="flex items-start gap-3">
            <span className="text-yellow-400">←</span>
            <span className="text-sm">إدارة سهلة لطلبات المتدربين</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yellow-400">←</span>
            <span className="text-sm">
              برمجة الاختبارات والاختصاصات والمدربين بدون جهد
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yellow-400">←</span>
            <span className="text-sm">إدارة الشركات والمدربين بكل سهولة</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yellow-400">←</span>
            <span className="text-sm">متابعة مصاريف ومقابل مدرستك</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yellow-400">←</span>
            <span className="text-sm">إنشاء تقارير واحصائيات مفيدة</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yellow-400">←</span>
            <span className="text-sm">
              والمزيد من الممميزات في انتظارك لتجربتها!
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
