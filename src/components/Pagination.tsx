import React from 'react';

export type PaginationProps = {
  page: number;
  pageSize: number;
  total: number;
  onPageChange?: (page: number) => void;
};

export default function Pagination({ page, pageSize, total, onPageChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const prev = () => onPageChange?.(Math.max(1, page - 1));
  const next = () => onPageChange?.(Math.min(totalPages, page + 1));

  return (
    <div className="flex items-center gap-2">
      <button disabled={page <= 1} onClick={prev}>
        Prev
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button disabled={page >= totalPages} onClick={next}>
        Next
      </button>
    </div>
  );
}
