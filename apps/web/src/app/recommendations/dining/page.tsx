"use client";

import { useState, useEffect } from "react";
import { usePreferenceStore } from "@/stores/preference-store";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RecommendationCard } from "@/components/recommendations/recommendation-card";
import { Filters } from "@/components/recommendations/filters";
import { UtensilsCrossed, Heart } from "lucide-react";

const mockDiningRecommendations = [
  {
    id: "1",
    title: "Le Bernardin 法式餐厅",
    description: "纽约米其林三星法式海鲜餐厅，精致优雅",
    category: "dining",
    targetAudience: "both",
    location: "纽约, 美国",
    country: "美国",
    city: "纽约",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.9,
    priceLevel: 5,
    tags: ["法餐", "米其林", "海鲜"],
  },
  {
    id: "2",
    title: "次郎寿司",
    description: "东京顶级寿司店，寿司之神的传奇",
    category: "dining",
    targetAudience: "both",
    location: "东京, 日本",
    country: "日本",
    city: "东京",
    imageUrl: "/api/placeholder/400/300",
    rating: 5.0,
    priceLevel: 5,
    tags: ["日料", "寿司", "米其林"],
  },
  {
    id: "3",
    title: "Noma 北欧料理",
    description: "哥本哈根世界排名第一的餐厅，创新北欧料理",
    category: "dining",
    targetAudience: "both",
    location: "哥本哈根, 丹麦",
    country: "丹麦",
    city: "哥本哈根",
    imageUrl: "/api/placeholder/400/300",
    rating: 5.0,
    priceLevel: 5,
    tags: ["北欧", "创新", "米其林"],
  },
  {
    id: "4",
    title: "Catch LA",
    description: "洛杉矶时尚海鲜餐厅，名流聚集地",
    category: "dining",
    targetAudience: "both",
    location: "洛杉矶, 美国",
    country: "美国",
    city: "洛杉矶",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.6,
    priceLevel: 4,
    tags: ["海鲜", "时尚", "社交"],
  },
  {
    id: "5",
    title: "Nellie's Sports Bar",
    description: "华盛顿特区热门同志餐厅酒吧，轻松友好",
    category: "dining",
    targetAudience: "gay",
    location: "华盛顿特区, 美国",
    country: "美国",
    city: "华盛顿特区",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.5,
    priceLevel: 2,
    tags: ["美式", "酒吧", "社交"],
  },
  {
    id: "6",
    title: "Cafe Flore 巴黎",
    description: "巴黎经典同志咖啡馆，文艺气息浓厚",
    category: "dining",
    targetAudience: "gay",
    location: "巴黎, 法国",
    country: "法国",
    city: "巴黎",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.4,
    priceLevel: 3,
    tags: ["咖啡", "文艺", "经典"],
  },
];

export default function DiningPage() {
  const { mode, toggleMode } = usePreferenceStore();
  const [filteredRecommendations, setFilteredRecommendations] = useState(
    mockDiningRecommendations
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [priceLevelFilter, setPriceLevelFilter] = useState<number[]>([1, 5]);

  useEffect(() => {
    let filtered = mockDiningRecommendations.filter(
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
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500">
              <UtensilsCrossed className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                美食推荐
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                品尝全球顶级餐厅美食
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
            <UtensilsCrossed className="h-16 w-16 text-gray-400 mx-auto mb-4" />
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
