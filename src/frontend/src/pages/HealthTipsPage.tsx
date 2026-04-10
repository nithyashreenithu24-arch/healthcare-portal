import { Badge } from "@/components/HealthBadge";
import { Button } from "@/components/HealthButton";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardImage,
} from "@/components/HealthCard";
import { LoadingSection } from "@/components/Spinner";
import { useListHealthTips } from "@/hooks/useBackend";
import type { HealthTip } from "@/types";
import {
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Heart,
  Search,
  SlidersHorizontal,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const CATEGORIES = [
  "All",
  "Nutrition",
  "Fitness",
  "Mental Health",
  "Wellness",
  "Preventive Care",
];

const CATEGORY_ICONS: Record<string, string> = {
  Nutrition: "🥗",
  Fitness: "🏃",
  "Mental Health": "🧠",
  Wellness: "✨",
  "Preventive Care": "🛡️",
  All: "💙",
};

const CATEGORY_BADGE_VARIANTS: Record<
  string,
  "primary" | "success" | "warning" | "default" | "destructive" | "outline"
> = {
  Nutrition: "success",
  Fitness: "primary",
  "Mental Health": "warning",
  Wellness: "default",
  "Preventive Care": "outline",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function TipCardExpanded({
  tip,
  onClose,
}: {
  tip: HealthTip;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/30 backdrop-blur-sm"
      onClick={onClose}
      data-ocid="tip-modal-overlay"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-card rounded-2xl shadow-xl border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        data-ocid="tip-modal"
      >
        <div className="relative">
          <div className="aspect-video overflow-hidden rounded-t-2xl">
            <img
              src={tip.imageUrl}
              alt={tip.title}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 bg-card/90 rounded-full p-1.5 text-foreground hover:bg-card transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close article"
            data-ocid="tip-modal-close"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-3 left-3">
            <Badge variant={CATEGORY_BADGE_VARIANTS[tip.category] ?? "default"}>
              {CATEGORY_ICONS[tip.category] ?? "📄"} {tip.category}
            </Badge>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground leading-tight mb-2">
              {tip.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {tip.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground py-3 border-y border-border">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              {tip.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(tip.publishedAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              {tip.readingTime} min read
            </span>
          </div>

          <p className="text-foreground/85 leading-relaxed text-sm">
            {tip.content}
          </p>

          {tip.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {tip.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}

          <Button variant="primary" className="w-full" onClick={onClose}>
            <Heart className="w-4 h-4" /> Done Reading
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function TipCard({
  tip,
  index,
  onExpand,
}: {
  tip: HealthTip;
  index: number;
  onExpand: (tip: HealthTip) => void;
}) {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="h-full"
    >
      <Card
        variant="elevated"
        className="h-full flex flex-col group"
        onClick={() => onExpand(tip)}
      >
        <CardImage src={tip.imageUrl} alt={tip.title} aspectRatio="video" />

        <CardHeader className="pt-4">
          <div className="flex items-center justify-between mb-2">
            <Badge variant={CATEGORY_BADGE_VARIANTS[tip.category] ?? "default"}>
              {CATEGORY_ICONS[tip.category] ?? "📄"} {tip.category}
            </Badge>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <BookOpen className="w-3 h-3" />
              {tip.readingTime}m
            </span>
          </div>
          <h3 className="font-display font-bold text-foreground text-lg leading-tight group-hover:text-primary transition-smooth line-clamp-2">
            {tip.title}
          </h3>
        </CardHeader>

        <CardContent className="flex-1 pt-2">
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {tip.summary}
          </p>

          <AnimatePresence>
            {showPreview && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="text-sm text-foreground/80 leading-relaxed mt-3 line-clamp-4 overflow-hidden"
              >
                {tip.content}
              </motion.p>
            )}
          </AnimatePresence>
        </CardContent>

        <CardFooter className="flex-col items-start gap-3 pt-0">
          <div className="flex items-center gap-2 text-xs text-muted-foreground w-full">
            <User className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate min-w-0">{tip.author}</span>
            <span className="ml-auto shrink-0">
              {formatDate(tip.publishedAt)}
            </span>
          </div>

          <div className="flex gap-2 w-full">
            <Button
              variant="primary"
              size="sm"
              className="flex-1"
              onClick={(e) => {
                e.stopPropagation();
                onExpand(tip);
              }}
              data-ocid={`tip-read-more-${tip.id}`}
            >
              Read More
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setShowPreview((v) => !v);
              }}
              aria-label={showPreview ? "Hide preview" : "Show preview"}
              data-ocid={`tip-preview-toggle-${tip.id}`}
            >
              {showPreview ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export default function HealthTipsPage() {
  const { data: allTips = [], isLoading } = useListHealthTips();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedTip, setExpandedTip] = useState<HealthTip | null>(null);

  const filtered = allTips.filter((tip) => {
    const matchesCategory =
      activeCategory === "All" || tip.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      tip.title.toLowerCase().includes(q) ||
      tip.summary.toLowerCase().includes(q) ||
      tip.category.toLowerCase().includes(q) ||
      tip.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border py-14 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="primary" className="mb-3">
              💙 Trusted Health Information
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Health Tips &amp; Wellness
            </h1>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
              Evidence-based articles written by our doctors to help you live a
              longer, healthier life.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="relative max-w-lg mx-auto mt-6"
          >
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search articles, categories, or topics…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-10 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
              data-ocid="health-tips-search"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Filter bar */}
      <section
        className="sticky top-0 z-10 bg-card/95 backdrop-blur border-b border-border shadow-subtle"
        data-ocid="category-filter"
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-2 overflow-x-auto">
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground shrink-0 mr-1" />
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
              data-ocid={`filter-cat-${cat.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <span>{CATEGORY_ICONS[cat]}</span>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        {isLoading ? (
          <LoadingSection message="Loading health tips…" />
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 gap-5 text-center"
            data-ocid="health-tips-empty"
          >
            <div className="text-6xl">🔍</div>
            <div>
              <h3 className="text-xl font-display font-bold text-foreground mb-1">
                No tips found
              </h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                {searchQuery
                  ? `No results for "${searchQuery}". Try a different search term.`
                  : `No tips in the "${activeCategory}" category yet.`}
              </p>
            </div>
            <div className="flex gap-3">
              {searchQuery && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSearchQuery("")}
                >
                  Clear search
                </Button>
              )}
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
              >
                View all tips
              </Button>
            </div>
          </motion.div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                {filtered.length === 1 ? "article" : "articles"}
                {activeCategory !== "All" && <span> in {activeCategory}</span>}
                {searchQuery && <span> for &ldquo;{searchQuery}&rdquo;</span>}
              </p>
              {(activeCategory !== "All" || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="text-xs text-primary hover:underline focus-visible:outline-none"
                  data-ocid="clear-filters"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="health-tips-grid"
            >
              {filtered.map((tip, i) => (
                <TipCard
                  key={tip.id}
                  tip={tip}
                  index={i}
                  onExpand={setExpandedTip}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Newsletter CTA */}
      <section className="bg-muted/40 border-t border-border py-14 px-4">
        <div className="max-w-xl mx-auto text-center space-y-4">
          <div className="text-3xl">📬</div>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Weekly Health Digest
          </h2>
          <p className="text-muted-foreground text-sm">
            Get our top health tips delivered to your inbox every week — no
            spam, just evidence-based wellness.
          </p>
          <div className="flex gap-2 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 h-10 px-4 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
              data-ocid="newsletter-email"
            />
            <Button
              variant="primary"
              size="sm"
              data-ocid="newsletter-subscribe"
            >
              Subscribe
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Join 12,000+ readers. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Expanded Tip Modal */}
      <AnimatePresence>
        {expandedTip && (
          <TipCardExpanded
            tip={expandedTip}
            onClose={() => setExpandedTip(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
