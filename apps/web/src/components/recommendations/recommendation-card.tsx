"use client";

import { Star, MapPin, DollarSign, Heart } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface RecommendationCardProps {
  id: string;
  title: string;
  description: string;
  location: string;
  imageUrl?: string;
  rating: number;
  priceLevel: number;
  tags?: string[];
  isFavorite?: boolean;
  onFavoriteToggle?: (id: string) => void;
}

export function RecommendationCard({
  id,
  title,
  description,
  location,
  imageUrl,
  rating,
  priceLevel,
  tags = [],
  isFavorite = false,
  onFavoriteToggle,
}: RecommendationCardProps) {
  const [favorite, setFavorite] = useState(isFavorite);

  const handleFavoriteClick = () => {
    setFavorite(!favorite);
    onFavoriteToggle?.(id);
  };

  return (
    <div className="group relative overflow-hidden rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300">
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-200 dark:bg-gray-700">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <MapPin className="h-12 w-12 text-gray-400" />
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-800 transition-colors"
        >
          <Heart
            className={`h-5 w-5 ${
              favorite
                ? "fill-red-500 text-red-500"
                : "text-gray-600 dark:text-gray-400"
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
          {title}
        </h3>

        <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
          {/* Location */}
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span className="line-clamp-1">{location}</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>{rating.toFixed(1)}</span>
          </div>

          {/* Price Level */}
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <DollarSign
                key={i}
                className={`h-4 w-4 ${
                  i < priceLevel
                    ? "text-green-500"
                    : "text-gray-300 dark:text-gray-600"
                }`}
              />
            ))}
          </div>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
