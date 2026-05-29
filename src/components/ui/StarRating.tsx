import { Star } from "lucide-react";

export default function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? "fill-gold text-gold" : "text-gray-300"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
