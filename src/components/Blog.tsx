import React, { useState } from 'react';
import { BookOpen, Calendar, Clock, ArrowRight, User, Tag, Share2, X, Check } from 'lucide-react';

interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string[];
  tags: string[];
}

export const Blog: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const articles: Article[] = [
    {
      id: 'art-1',
      title: 'Pedagogical Humanism: Revitalizing Literature in the Age of Digital Fragment',
      category: 'Pedagogy & Teaching',
      date: 'January 2024',
      readTime: '6 min read',
      summary: 'Why classical literary reflection and Socratic inquiry are more urgent than ever in cultivating empathetic, critical minds amidst rapid technological distraction.',
      tags: ['Socratic Method', 'Humanities', 'Higher Education', 'Critical Thinking'],
      content: [
        'In an educational landscape increasingly dominated by transactional metrics and atomized digital consumption, the study of literature stands as one of the last sanctuaries for sustained contemplative thought. To read a poem or dissect a dramatic conflict is not merely to memorize stylistic forms; it is to engage with the moral architecture of the human condition.',
        'Throughout fifteen years of standing before lecture halls in Dera Ismail Khan, I have witnessed how the Socratic dialectic transforms passive students into courageous thinkers. When a young scholar is asked not "what does the textbook say?", but rather "why does this character’s ethical contradiction matter to your own life?", genuine intellectual awakening begins.',
        'Pedagogical humanism demands that we treat the classroom not as an assembly line of standardized testing, but as an intellectual symposium where every student’s voice is nurtured with dignity and rigorous intellectual respect.'
      ]
    },
    {
      id: 'art-2',
      title: 'Decolonizing the Subcontinental Syllabus: Beyond Eurocentric Canons',
      category: 'Literary Theory',
      date: 'November 2023',
      readTime: '8 min read',
      summary: 'An exploration of how modern South Asian universities must balance classical English literature with indigenous postcolonial voices and regional translations.',
      tags: ['Postcolonialism', 'Edward Said', 'Subcontinental Literature', 'Curriculum Design'],
      content: [
        'For decades following partition, university curricula across the subcontinent remained anchored to a predominantly Victorian aesthetic paradigm. While Shakespeare, Milton, and the Romantic poets offer timeless linguistic beauty and psychological depth, restricting students exclusively to European canons creates an alienating cognitive dissonance.',
        'Postcolonial pedagogy does not seek to burn the classical canon, but rather to place it in direct, fierce conversation with voices that emerged from the crucible of independence, partition, and diasporic displacement.',
        'When students study Achebe alongside Conrad, or Bapsi Sidhwa alongside Jane Austen, they gain the critical tools to interrogate how empire constructs narrative authority. Decolonization of the mind begins when students realize their own soil produces literature of equal philosophical gravity.'
      ]
    },
    {
      id: 'art-3',
      title: 'The Architecture of the Academic Essay: From Intuition to Precision',
      category: 'Academic Writing',
      date: 'August 2023',
      readTime: '5 min read',
      summary: 'Practical guidance for graduate scholars on crafting dialectical thesis statements, avoiding logical fallacies, and structuring rigorous scholarly arguments.',
      tags: ['Research Methodology', 'Composition', 'Thesis Writing', 'Stylistics'],
      content: [
        'One of the greatest challenges confronting emerging graduate researchers is the transition from descriptive summary to analytical argumentation. Too often, student dissertations read like compilations of plot synopsis interspersed with quotations, lacking a strong organizing thesis.',
        'A truly scholarly essay is an architectural edifice. The thesis statement serves as the keystone: it must make a disputable, intellectually ambitious claim that requires evidence and close textual analysis to defend.',
        'To write with clarity is to think with precision. When we train students in rigorous syntactic stylistics, we provide them with the cognitive instrument to participate meaningfully in peer-reviewed international discourse.'
      ]
    },
    {
      id: 'art-4',
      title: 'Institutional Governance in Higher Education: Cultivating Faculty Autonomy',
      category: 'Leadership & Policy',
      date: 'May 2023',
      readTime: '7 min read',
      summary: 'Reflections on fifteen years in departmental administration and the imperative of cultivating teacher-led academic governance councils.',
      tags: ['Academic Leadership', 'Faculty Governance', 'Quality Enhancement', 'Institutional Policy'],
      content: [
        'No educational institution can rise above the intellectual caliber and morale of its teaching faculty. Administrative structures exist to serve the pedagogy, never the reverse.',
        'During my tenures as Head of Department and Academic Coordinator, I observed that bureaucratic micromanagement invariably dampens teacher creativity. When educators are entrusted with curricular autonomy and supported with robust peer mentorship, student outcomes flourish exponentially.',
        'True academic leadership is characterized by empathetic listening, institutional transparent governance, and an uncompromising commitment to academic integrity.'
      ]
    }
  ];

  const categories = ['All', 'Pedagogy & Teaching', 'Literary Theory', 'Academic Writing', 'Leadership & Policy'];

  const filteredArticles = selectedCategory === 'All'
    ? articles
    : articles.filter(a => a.category === selectedCategory);

  const handleShare = (id: string) => {
    const url = window.location.href;
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#C8A04D]/15 text-[#C8A04D] border border-[#C8A04D]/30 inline-block">
          Articles & Essays
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] leading-tight">
          Scholarly Insights & Literary Reflections
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
          Essays, pedagogical reflections, and literary criticisms authored by Muhammad Sajid on the humanities, higher education, and classical thought.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#0E2A47] text-[#C8A04D] border-2 border-[#C8A04D] shadow-md'
                : 'bg-white dark:bg-[#091726] text-gray-600 dark:text-gray-300 border border-[#C8A04D]/25 hover:border-[#C8A04D]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredArticles.map((art) => (
          <article
            key={art.id}
            className="rounded-2xl bg-[#FFFFFF] dark:bg-[#091726] border border-[#C8A04D]/25 p-7 shadow-xs hover:shadow-xl hover:border-[#C8A04D] transition-all flex flex-col justify-between group"
          >
            <div className="space-y-4">
              
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span className="px-2.5 py-1 rounded bg-[#C8A04D]/15 text-[#C8A04D] font-bold text-[11px]">
                  {art.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {art.readTime}
                </span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] group-hover:text-[#C8A04D] transition-colors leading-snug">
                {art.title}
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
                {art.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {art.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] px-2 py-0.5 rounded bg-gray-100 dark:bg-[#0E2A47] text-gray-600 dark:text-gray-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs">
              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {art.date}
              </span>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleShare(art.id)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-[#C8A04D] transition-colors cursor-pointer"
                  title="Copy link"
                >
                  {copiedId === art.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setSelectedArticle(art)}
                  className="font-bold text-[#C8A04D] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Read Essay <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081B30]/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#FFFFFF] dark:bg-[#091726] border border-[#C8A04D] rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-10 shadow-2xl relative space-y-6">
            
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#0E2A47] text-gray-300 hover:text-[#C8A04D] transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-3 pr-8">
              <div className="flex items-center gap-3 text-xs text-[#C8A04D]">
                <span className="font-bold uppercase tracking-wider">{selectedArticle.category}</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] leading-tight">
                {selectedArticle.title}
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Author: Muhammad Sajid (Senior Educator & Literary Scholar)
              </p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-gray-700 dark:text-gray-200 leading-relaxed font-serif border-t border-b border-gray-200 dark:border-gray-800 py-6">
              {selectedArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap gap-1.5">
                {selectedArticle.tags.map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded bg-[#0E2A47] text-[#C8A04D] font-mono text-[11px]">
                    #{t}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2 rounded-xl bg-[#0E2A47] text-[#C8A04D] font-bold hover:bg-[#C8A04D] hover:text-[#0E2A47] transition-all cursor-pointer"
              >
                Close Essay
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
