"use client";

import { useState, useEffect } from "react";
import { usePreferenceStore } from "@/stores/preference-store";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RecommendationCard } from "@/components/recommendations/recommendation-card";
import { Filters } from "@/components/recommendations/filters";
import { Plane, Heart } from "lucide-react";

// Mock data - in a real app, this would come from an API/database
const mockTravelRecommendations = [
  {
    id: "1",
    title: "巴黎浪漫之旅",
    description: "探索光之城的魅力，从埃菲尔铁塔到卢浮宫，体验法式浪漫",
    category: "travel",
    targetAudience: "both",
    location: "巴黎, 法国",
    country: "法国",
    city: "巴黎",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.8,
    priceLevel: 4,
    tags: ["浪漫", "文化", "艺术"],
  },
  {
    id: "2",
    title: "东京现代探索",
    description: "体验日本首都的独特魅力，从传统寺庙到现代科技",
    category: "travel",
    targetAudience: "both",
    location: "东京, 日本",
    country: "日本",
    city: "东京",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.9,
    priceLevel: 4,
    tags: ["现代", "文化", "美食"],
  },
  {
    id: "3",
    title: "普罗旺斯田园风光",
    description: "漫步在薰衣草田间，享受南法的宁静与美好",
    category: "travel",
    targetAudience: "both",
    location: "普罗旺斯, 法国",
    country: "法国",
    city: "普罗旺斯",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.7,
    priceLevel: 3,
    tags: ["自然", "放松", "摄影"],
  },
  {
    id: "4",
    title: "纽约都市活力",
    description: "感受大苹果的活力与多元文化，探索百老汇和中央公园",
    category: "travel",
    targetAudience: "both",
    location: "纽约, 美国",
    country: "美国",
    city: "纽约",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.6,
    priceLevel: 5,
    tags: ["都市", "娱乐", "购物"],
  },
  {
    id: "5",
    title: "阿姆斯特丹自由之旅",
    description: "骑行在运河边，体验荷兰的开放与包容文化",
    category: "travel",
    targetAudience: "gay",
    location: "阿姆斯特丹, 荷兰",
    country: "荷兰",
    city: "阿姆斯特丹",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.9,
    priceLevel: 3,
    tags: ["包容", "文化", "夜生活"],
  },
  {
    id: "6",
    title: "旧金山湾区之旅",
    description: "探索科技与文化交融的湾区，从金门大桥到卡斯特罗区",
    category: "travel",
    targetAudience: "gay",
    location: "旧金山, 美国",
    country: "美国",
    city: "旧金山",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.8,
    priceLevel: 5,
    tags: ["包容", "科技", "美食"],
  },
];

export default function TravelPage() {
  const { mode, toggleMode } = usePreferenceStore();
  const [filteredRecommendations, setFilteredRecommendations] = useState(
    mockTravelRecommendations
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [priceLevelFilter, setPriceLevelFilter] = useState<number[]>([1, 5]);

  useEffect(() => {
    let filtered = mockTravelRecommendations.filter(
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
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
              <Plane className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                旅行推荐
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                发现全球最佳旅行目的地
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
            <Plane className="h-16 w-16 text-gray-400 mx-auto mb-4" />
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
