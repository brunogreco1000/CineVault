// /components/ui/Pagination.tsx
"use client";

import React from "react";
import Button from "./Button";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageWindow?: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  pageWindow = 5,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  let startPage = Math.max(1, currentPage - Math.floor(pageWindow / 2));
  let endPage = startPage + pageWindow - 1;
  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = Math.max(1, endPage - pageWindow + 1);
  }

  const visiblePages = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i
  );

  return (
    <div className="flex justify-center items-center mt-6 space-x-1 flex-wrap">
      <Button onClick={() => onPageChange(1)} disabled={currentPage === 1} size="sm">
        ««
      </Button>
      <Button onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1} size="sm">
        « Prev
      </Button>

      {visiblePages.map((page) => (
        <Button
          key={page}
          onClick={() => onPageChange(page)}
          variant={currentPage === page ? "primary" : "secondary"}
          size="sm"
        >
          {page}
        </Button>
      ))}

      <Button onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} size="sm">
        Next »
      </Button>
      <Button onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} size="sm">
        »»
      </Button>
    </div>
  );
};

export default Pagination;
