"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

interface FiltersProps {
  onSearchChange: (search: string) => void;
  onLocationChange: (location: string) => void;
  onPriceLevelChange: (priceLevel: number[]) => void;
  onRatingChange: (rating: number) => void;
}

export function Filters({
  onSearchChange,
  onLocationChange,
  onPriceLevelChange,
  onRatingChange,
}: FiltersProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [priceLevel, setPriceLevel] = useState<number[]>([1, 5]);
  const [rating, setRating] = useState(0);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    onSearchChange(value);
  };

  const handleLocationChange = (value: string) => {
    setLocation(value);
    onLocationChange(value);
  };

  return (
    <div className="mb-8 space-y-4">
      {/* Search Bar */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索推荐..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <SlidersHorizontal className="h-5 w-5" />
          <span>筛选</span>
        </button>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="p-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Location Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                地点
              </label>
              <input
                type="text"
                placeholder="输入城市或国家..."
                value={location}
                onChange={(e) => handleLocationChange(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Rating Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                最低评分: {rating}+
              </label>
              <input
                type="range"
                min="0"
                max="5"
                step="0.5"
                value={rating}
                onChange={(e) => {
                  const value = parseFloat(e.target.value);
                  setRating(value);
                  onRatingChange(value);
                }}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
            </div>

            {/* Price Level Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                价格区间: {priceLevel[0]} - {priceLevel[1]}
              </label>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={priceLevel[1]}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  const newPriceLevel = [priceLevel[0], value];
                  setPriceLevel(newPriceLevel);
                  onPriceLevelChange(newPriceLevel);
                }}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
