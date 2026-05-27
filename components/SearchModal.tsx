'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import blogs from '@/data/blogs.json';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) handleClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const lowerQuery = query.toLowerCase().trim();
  const filtered = lowerQuery
    ? blogs.filter(
        (post) =>
          post.title.toLowerCase().includes(lowerQuery) ||
          post.category.toLowerCase().includes(lowerQuery)
      )
    : [];

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="bg-[#1a1a1a] rounded-2xl w-[90%] max-w-[600px] max-h-[80vh] overflow-y-auto p-6">
        <div className="relative mb-5">
          <input
            type="text"
            placeholder="Search posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full py-3 px-4 pr-12 bg-white/5 border-none rounded-xl text-white text-base font-inherit focus:outline-none focus:bg-white/8"
          />
          <button
            onClick={handleClose}
            className="absolute top-1/2 right-3 -translate-y-1/2 w-7 h-7 bg-white/10 border-none rounded-lg text-white text-lg flex items-center justify-center cursor-pointer hover:bg-white/15 transition-colors"
          >
            &times;
          </button>
        </div>
        <ul>
          {lowerQuery && filtered.length === 0 && (
            <li className="py-5 text-center text-[#999]">No results found</li>
          )}
          {filtered.map((post) => (
            <li key={post.slug} className="border-b border-white/10 last:border-none">
              <Link
                href={`/blog/${post.slug}`}
                onClick={handleClose}
                className="block p-3 hover:bg-white/5 transition-colors"
              >
                <div className="font-semibold mb-1">{post.title}</div>
                <div className="text-sm text-[#999]">
                  {post.category} &middot; {post.date} &middot; {post.time}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
