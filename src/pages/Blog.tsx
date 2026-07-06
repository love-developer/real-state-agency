import { Blog } from '../types';
import { Calendar, User, BookOpen, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface BlogProps {
  blogs: Blog[];
}

export default function BlogPage({ blogs }: BlogProps) {
  const featuredBlog = blogs.find((b) => b.featured) || blogs[0];
  const regularBlogs = blogs.filter((b) => b.id !== featuredBlog.id);

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-16">
      {/* Editorial Header */}
      <div className="border-b border-white/5 pb-8">
        <span className="  text-[12px] tracking-[0.3em] text-gold-400 uppercase">
          AURA MARKET INTELLIGENCE & DESIGN
        </span>
        <h2 className="text-4xl sm:text-5xl text-white mt-2">
          Intel Publications
        </h2>
        <p className="text-[14px] text-gray-500 mt-1 max-w-lg">
          Exclusive research regarding sovereign capital flights, structural designs, and private asset protection models.
        </p>
      </div>

      {/* 1. Featured Big Editorial Story */}
      {featuredBlog && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#080808] border border-gold-500/10 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8"
        >
          {/* Featured Image (5 Cols) */}
          <div className="lg:col-span-5 aspect-[4/3] rounded-sm overflow-hidden border border-white/5 relative">
            <img src={featuredBlog.image} alt={featuredBlog.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 bg-gold-950/90 border border-gold-400/50 px-3 py-1 text-[11px]   tracking-widest text-gold-300 uppercase rounded-sm">
              FEATURED INTELLIGENCE
            </div>
          </div>

          {/* Featured Text (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-6">
            <div className="space-y-4">
              <span className="  text-[11px] tracking-[0.2em] text-gold-400 uppercase">
                {featuredBlog.category}
              </span>
              <h3 className="text-2xl sm:text-4xl text-white tracking-wide leading-snug">
                {featuredBlog.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {featuredBlog.excerpt}
              </p>
            </div>

            <div className="space-y-4">
              {/* Detailed bullets from content */}
              <div className="space-y-2 border-t border-white/5 pt-4">
                {featuredBlog.content.slice(0, 1).map((p, i) => (
                  <p key={i} className="text-gray-500 text-[12px] leading-relaxed line-clamp-2">
                    {p}
                  </p>
                ))}
              </div>

              {/* Author / Date info line */}
              <div className="flex flex-wrap items-center justify-between gap-4 text-[12px]   text-gray-500">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-gold-400" />
                    By {featuredBlog.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gold-400" />
                    {featuredBlog.date}
                  </span>
                </div>
                <span className="flex items-center gap-1 text-gold-400">
                  <BookOpen className="w-3.5 h-3.5" />
                  {featuredBlog.readTime}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* 2. Regular Editorial publications list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {regularBlogs.map((b, idx) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#080808] border border-white/5 hover:border-gold-500/20 p-6 rounded-sm flex flex-col justify-between space-y-6 group transition-all duration-500"
          >
            <div className="space-y-4">
              {/* Thumbnail */}
              <div className="aspect-[16/9] w-full bg-black rounded-sm overflow-hidden border border-white/5 relative">
                <img src={b.image} alt={b.title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <span className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md border border-white/10 px-2.5 py-1 text-[8px]   text-gold-300 uppercase rounded-sm">
                  {b.category}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-xl text-white group-hover:text-gold-300 transition-colors line-clamp-2">
                  {b.title}
                </h4>
                <p className="text-gray-400 text-[12px] leading-relaxed font-light line-clamp-3">
                  {b.excerpt}
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5">
              {/* Detailed single paragraph preview */}
              <p className="text-gray-500 text-[11px] leading-relaxed line-clamp-2 italic">
                "{b.content[0]}"
              </p>

              <div className="flex justify-between items-center text-[11px]   text-gray-500">
                <span>BY {b.author.toUpperCase()}</span>
                <span>{b.date.toUpperCase()} &bull; {b.readTime.toUpperCase()}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
