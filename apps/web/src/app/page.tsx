"use client";

import { usePreferenceStore } from "@/stores/preference-store";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import {
  Plane,
  Music,
  UtensilsCrossed,
  ShoppingBag,
  Heart,
  MapPin,
  Star
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { mode, toggleMode } = usePreferenceStore();

  const categories = [
    {
      title: "旅行",
      description: "探索全球精选旅行目的地",
      icon: Plane,
      href: "/recommendations/travel",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "娱乐",
      description: "发现最热门的娱乐场所",
      icon: Music,
      href: "/recommendations/entertainment",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "美食",
      description: "品尝全球顶级餐厅美食",
      icon: UtensilsCrossed,
      href: "/recommendations/dining",
      color: "from-orange-500 to-red-500",
    },
    {
      title: "购物",
      description: "精选购物目的地推荐",
      icon: ShoppingBag,
      href: "/recommendations/shopping",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header />

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            全球男士生活指南
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            发现全球最佳旅行、娱乐、美食和购物推荐
          </p>

          {/* Mode Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="text-sm text-gray-500">偏好模式:</span>
            <button
              onClick={toggleMode}
              className={`relative inline-flex h-12 w-28 items-center rounded-full transition-colors ${
                mode === "straight"
                  ? "bg-blue-600"
                  : "bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500"
              }`}
            >
              <span
                className={`inline-block h-10 w-12 transform rounded-full bg-white shadow-lg transition-transform ${
                  mode === "gay" ? "translate-x-14" : "translate-x-1"
                }`}
              >
                <Heart
                  className={`h-6 w-6 mx-auto mt-2 ${
                    mode === "straight" ? "text-blue-600" : "text-pink-500"
                  }`}
                />
              </span>
            </button>
            <span className="text-sm font-medium">
              {mode === "straight" ? "直男模式" : "同志模式"}
            </span>
          </div>

          {/* Quick Stats */}
          <div className="flex justify-center gap-8 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>200+ 城市</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              <span>10000+ 推荐</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              <span>精选内容</span>
            </div>
          </div>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.title}
                href={category.href}
                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                />
                <div className="relative">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${category.color} mb-4`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {category.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Featured Section */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">开始探索</h2>
          <p className="text-lg mb-6 opacity-90">
            根据你的偏好，为你量身定制的全球推荐
          </p>
          <Link
            href="/recommendations/travel"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            立即开始
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
