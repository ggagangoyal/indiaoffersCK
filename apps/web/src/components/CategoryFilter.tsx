import React from 'react';

export interface CategoryFilterProps {
  categories: string[];
  selected?: string | null;
  onChange: (category: string | null) => void;
  className?: string;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selected = null,
  onChange,
  className,
}) => {
  const allOption = 'All';
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    onChange(val === allOption ? null : val);
  };

  return (
    <label className={className} style={{ display: 'inline-flex', flexDirection: 'column', gap: 6 }}>
      <span style={{ fontSize: 12, color: '#666' }}>Category</span>
      <select
        aria-label="Deal category"
        onChange={handleChange}
        value={selected ?? allOption}
        style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #ccc', minWidth: 180 }}
      >
        <option value={allOption}>{allOption}</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </label>
  );
};

export default CategoryFilter;
