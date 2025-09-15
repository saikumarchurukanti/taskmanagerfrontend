import React from 'react';

export default function Pagination({ currentPage, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Task list pagination">
      <button
        className="pagination-btn"
        onClick={() => setPage(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        &laquo; Prev
      </button>

      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i + 1}
          className={`pagination-btn ${currentPage === i + 1 ? 'active' : ''}`}
          onClick={() => setPage(i + 1)}
          aria-current={currentPage === i + 1 ? 'page' : undefined}
          aria-label={`Page ${i + 1}`}
        >
          {i + 1}
        </button>
      ))}

      <button
        className="pagination-btn"
        onClick={() => setPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        Next &raquo;
      </button>
    </nav>
  );
}
