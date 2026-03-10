
import React from 'react';
import { BLOG_POSTS } from '../constants';
import { BUSINESS } from '../businessConfig';

const BlogStrip: React.FC = () => {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
          <div>
            <h2 className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Learning Center</h2>
            <h3 className="text-4xl font-bebas tracking-tight text-slate-900">LATEST FROM THE {BUSINESS.name.toUpperCase()} BLOG</h3>
          </div>
          <a href={BUSINESS.blogUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer hidden md:flex items-center gap-2 font-bold text-blue-600 hover:text-blue-800 transition-colors duration-200 group">
            VIEW ALL POSTS
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {BLOG_POSTS.map((post, idx) => (
            <a key={post.id} href={BUSINESS.blogUrl} target="_blank" rel="noopener noreferrer" className="group cursor-pointer flex flex-col">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl mb-6 shadow-md relative">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Category tag */}
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                  {idx === 0 ? 'Cost Savings' : idx === 1 ? 'Buyer\'s Guide' : 'OEM Tips'}
                </div>
              </div>
              <div className="flex-1 flex flex-col">
                <h4 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors duration-200 leading-tight text-slate-900">
                  {post.title}
                </h4>
                <p className="text-slate-500 mb-5 line-clamp-2 leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-blue-600 group-hover:gap-3 transition-all duration-200">
                  Read More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogStrip;
