import { useState } from "react";
import { Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

interface FilterState {
  category: string;
  priceRange: string;
  sortBy: string;
}

const ProductFilters = ({ onFilterChange }: ProductFiltersProps) => {
  const [filters, setFilters] = useState<FilterState>({
    category: "all",
    priceRange: "all",
    sortBy: "popular",
  });

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const categories = [
    { value: "all", label: "Semua Kategori" },
    { value: "hoodie", label: "Hoodie" },
    { value: "kaos", label: "Kaos" },
    { value: "figure", label: "Figure" },
    { value: "poster", label: "Poster" },
    { value: "aksesoris", label: "Aksesoris" },
  ];

  const priceRanges = [
    { value: "all", label: "Semua Harga" },
    { value: "0-100000", label: "< Rp 100.000" },
    { value: "100000-300000", label: "Rp 100.000 - 300.000" },
    { value: "300000-500000", label: "Rp 300.000 - 500.000" },
    { value: "500000+", label: "> Rp 500.000" },
  ];

  const sortOptions = [
    { value: "popular", label: "Terpopuler" },
    { value: "newest", label: "Terbaru" },
    { value: "price-low", label: "Harga: Rendah ke Tinggi" },
    { value: "price-high", label: "Harga: Tinggi ke Rendah" },
    { value: "rating", label: "Rating Tertinggi" },
  ];

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
    setOpenDropdown(null);
  };

  const FilterDropdown = ({
    label,
    options,
    filterKey,
    currentValue,
  }: {
    label: string;
    options: { value: string; label: string }[];
    filterKey: keyof FilterState;
    currentValue: string;
  }) => {
    const isOpen = openDropdown === filterKey;
    const currentLabel = options.find((o) => o.value === currentValue)?.label;

    return (
      <div className="relative">
        <Button
          variant="ghost"
          className="glass neon-border rounded-lg px-4 py-2 h-auto flex items-center gap-2 hover:bg-primary/10"
          onClick={() => setOpenDropdown(isOpen ? null : filterKey)}
        >
          <span className="text-muted-foreground text-sm">{label}:</span>
          <span className="text-foreground font-medium text-sm">{currentLabel}</span>
          <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </Button>

        {isOpen && (
          <div className="absolute top-full left-0 mt-2 w-56 glass-strong rounded-lg py-2 z-50 animate-scale-in">
            {options.map((option) => (
              <button
                key={option.value}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  currentValue === option.value
                    ? "text-primary bg-primary/10"
                    : "text-foreground hover:text-primary hover:bg-primary/5"
                }`}
                onClick={() => handleFilterChange(filterKey, option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-3 py-6">
      <div className="flex items-center gap-2 text-muted-foreground mr-4">
        <Filter className="w-5 h-5" />
        <span className="font-medium">Filter:</span>
      </div>

      <FilterDropdown
        label="Kategori"
        options={categories}
        filterKey="category"
        currentValue={filters.category}
      />

      <FilterDropdown
        label="Harga"
        options={priceRanges}
        filterKey="priceRange"
        currentValue={filters.priceRange}
      />

      <FilterDropdown
        label="Urutkan"
        options={sortOptions}
        filterKey="sortBy"
        currentValue={filters.sortBy}
      />
    </div>
  );
};

export default ProductFilters;
