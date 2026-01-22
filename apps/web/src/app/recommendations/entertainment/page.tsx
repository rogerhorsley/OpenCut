"use client";

import { useState, useEffect } from "react";
import { usePreferenceStore } from "@/stores/preference-store";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RecommendationCard } from "@/components/recommendations/recommendation-card";
import { Filters } from "@/components/recommendations/filters";
import { Music, Heart } from "lucide-react";

const mockEntertainmentRecommendations = [
  {
    id: "1",
    title: "蓝色音符爵士俱乐部",
    description: "纽约最具特色的爵士酒吧，每晚现场演奏",
    category: "entertainment",
    targetAudience: "both",
    location: "纽约, 美国",
    country: "美国",
    city: "纽约",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.7,
    priceLevel: 3,
    tags: ["音乐", "酒吧", "爵士"],
  },
  {
    id: "2",
    title: "柏林俱乐部场景",
    description: "世界知名的电子音乐俱乐部，夜生活的天堂",
    category: "entertainment",
    targetAudience: "both",
    location: "柏林, 德国",
    country: "德国",
    city: "柏林",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.9,
    priceLevel: 3,
    tags: ["夜店", "电音", "派对"],
  },
  {
    id: "3",
    title: "伦敦西区音乐剧",
    description: "观看世界级音乐剧表演，体验戏剧艺术",
    category: "entertainment",
    targetAudience: "both",
    location: "伦敦, 英国",
    country: "英国",
    city: "伦敦",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.8,
    priceLevel: 4,
    tags: ["音乐剧", "戏剧", "艺术"],
  },
  {
    id: "4",
    title: "Boxers NYC 体育酒吧",
    description: "曼哈顿热门同志体育酒吧，友好包容的氛围",
    category: "entertainment",
    targetAudience: "gay",
    location: "纽约, 美国",
    country: "美国",
    city: "纽约",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.6,
    priceLevel: 2,
    tags: ["酒吧", "体育", "社交"],
  },
  {
    id: "5",
    title: "Berghain 柏林",
    description: "柏林最著名的同志友好夜店，电音圣地",
    category: "entertainment",
    targetAudience: "gay",
    location: "柏林, 德国",
    country: "德国",
    city: "柏林",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.9,
    priceLevel: 3,
    tags: ["夜店", "电音", "派对"],
  },
  {
    id: "6",
    title: "Heaven 伦敦",
    description: "伦敦标志性同志夜店，已有40年历史",
    category: "entertainment",
    targetAudience: "gay",
    location: "伦敦, 英国",
    country: "英国",
    city: "伦敦",
    imageUrl: "/api/placeholder/400/300",
    rating: 4.5,
    priceLevel: 2,
    tags: ["夜店", "派对", "经典"],
  },
];

export default function EntertainmentPage() {
  const { mode, toggleMode } = usePreferenceStore();
  const [filteredRecommendations, setFilteredRecommendations] = useState(
    mockEntertainmentRecommendations
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [priceLevelFilter, setPriceLevelFilter] = useState<number[]>([1, 5]);

  useEffect(() => {
    let filtered = mockEntertainmentRecommendations.filter(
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
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
              <Music className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                娱乐推荐
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                发现最热门的娱乐场所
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
            <Music className="h-16 w-16 text-gray-400 mx-auto mb-4" />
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
