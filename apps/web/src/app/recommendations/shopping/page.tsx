"use client";

import { useState, useEffect } from "react";
import { usePreferenceStore } from "@/stores/preference-store";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RecommendationCard } from "@/components/recommendations/recommendation-card";
import { Filters } from "@/components/recommendations/filters";
import { ShoppingBag, Heart } from "lucide-react";

const mockShoppingRecommendations = [
  {
    id: "1",
    title: "香榭丽舍大道",
    description: "巴黎最著名的购物街，汇集各大奢侈品牌",
    category: "shopping",
    targetAudience: "both",
    location: "巴黎, 法国",
    country: "法国",
    city: "巴黎",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.8,
    priceLevel: 5,
    tags: ["奢侈品", "时尚", "购物街"],
  },
  {
    id: "2",
    title: "银座购物区",
    description: "东京高端购物区，日本时尚与传统的交汇",
    category: "shopping",
    targetAudience: "both",
    location: "东京, 日本",
    country: "日本",
    city: "东京",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.7,
    priceLevel: 5,
    tags: ["奢侈品", "日式", "百货"],
  },
  {
    id: "3",
    title: "第五大道",
    description: "纽约标志性购物街，从平价到奢侈应有尽有",
    category: "shopping",
    targetAudience: "both",
    location: "纽约, 美国",
    country: "美国",
    city: "纽约",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.9,
    priceLevel: 4,
    tags: ["购物街", "百货", "品牌"],
  },
  {
    id: "4",
    title: "Selfridges 伦敦",
    description: "英国最著名的百货商店，时尚潮流风向标",
    category: "shopping",
    targetAudience: "both",
    location: "伦敦, 英国",
    country: "英国",
    city: "伦敦",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.6,
    priceLevel: 4,
    tags: ["百货", "时尚", "英伦"],
  },
  {
    id: "5",
    title: "Castro 区精品店",
    description: "旧金山卡斯特罗区特色服装店，独特设计",
    category: "shopping",
    targetAudience: "gay",
    location: "旧金山, 美国",
    country: "美国",
    city: "旧金山",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.5,
    priceLevel: 3,
    tags: ["服装", "设计", "个性"],
  },
  {
    id: "6",
    title: "P.C. Hooftstraat 阿姆斯特丹",
    description: "阿姆斯特丹高端购物街，设计师品牌云集",
    category: "shopping",
    targetAudience: "both",
    location: "阿姆斯特丹, 荷兰",
    country: "荷兰",
    city: "阿姆斯特丹",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.4,
    priceLevel: 4,
    tags: ["奢侈品", "设计", "欧式"],
  },
];

export default function ShoppingPage() {
  const { mode, toggleMode } = usePreferenceStore();
  const [filteredRecommendations, setFilteredRecommendations] = useState(
    mockShoppingRecommendations
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [priceLevelFilter, setPriceLevelFilter] = useState<number[]>([1, 5]);

  useEffect(() => {
    let filtered = mockShoppingRecommendations.filter(
      (rec) =>
        rec.targetAudience === mode || rec.targetAudience === "both"
    );

    if (searchTerm) {
      filtered = filtered.filter(
        (rec) =>
          rec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          rec.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (locationFilter) {
      filtered = filtered.filter((rec) =>
        rec.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    if (ratingFilter > 0) {
      filtered = filtered.filter((rec) => rec.rating >= ratingFilter);
    }

    if (priceLevelFilter) {
      filtered = filtered.filter(
        (rec) =>
          rec.priceLevel >= priceLevelFilter[0] &&
          rec.priceLevel <= priceLevelFilter[1]
      );
    }

    setFilteredRecommendations(filtered);
  }, [mode, searchTerm, locationFilter, ratingFilter, priceLevelFilter]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                购物推荐
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                精选购物目的地推荐
              </p>
            </div>
          </div>

          {/* Mode Toggle */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">模式:</span>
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
        </div>

        {/* Filters */}
        <Filters
          onSearchChange={setSearchTerm}
          onLocationChange={setLocationFilter}
          onRatingChange={setRatingFilter}
          onPriceLevelChange={setPriceLevelFilter}
        />

        {/* Results Count */}
        <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          找到 {filteredRecommendations.length} 个推荐
        </div>

        {/* Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredRecommendations.map((rec) => (
            <RecommendationCard key={rec.id} {...rec} />
          ))}
        </div>

        {/* Empty State */}
        {filteredRecommendations.length === 0 && (
          <div className="text-center py-16">
            <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              未找到推荐
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              尝试调整筛选条件或搜索词
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
