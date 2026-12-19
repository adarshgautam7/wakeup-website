import { useMemo, useState } from 'react';
import {
  AlarmClock,
  ChevronDown,
  Crown,
  HelpCircle,
  Mail,
  Rocket,
  Search,
  Settings,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { FAQ_CATEGORIES } from '../data/faqData';

const CATEGORY_ICONS: Record<string, typeof Rocket> = {
  'getting-started': Rocket,
  alarms: AlarmClock,
  'wakeup-missions': Sparkles,
  'wakeup-max': Crown,
  'app-settings': Settings,
  troubleshooting: Wrench,
};

interface FaqPageProps {
  onContactSupport: () => void;
}

export function FaqPage({ onContactSupport }: FaqPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'what-is-wakeup': true,
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return FAQ_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    )
      .map((cat) => {
        if (!normalizedQuery) return cat;

        const matchingItems = cat.items.filter((item) => {
          const inQuestion = item.question.toLowerCase().includes(normalizedQuery);
          const inAnswer = item.answer.some((p) =>
            p.toLowerCase().includes(normalizedQuery)
          );
          const inCategory = cat.title.toLowerCase().includes(normalizedQuery);
          return inQuestion || inAnswer || inCategory;
        });

        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [normalizedQuery, selectedCategory]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const totalMatches = filteredCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <div className="page-transition">
      <PageMeta
        title="FAQ — WakeUp Support"
        description="Frequently Asked Questions for WakeUp, the Android alarm and productivity app. Find answers on alarms, WakeUp Missions, WakeUp Max, app settings, and troubleshooting."
      />

      <PageHero
        variant="faq"
        eyebrow="Help Center"
        title="Frequently Asked Questions"
        description="Find quick answers about setting up alarms, completing WakeUp Missions, managing app settings, and troubleshooting common Android issues."
        meta={
          <span className="hero-meta-item">
            <HelpCircle size={14} aria-hidden="true" />
            <span>27 articles across 6 categories</span>
          </span>
        }
      />

      <section className="faq-layout">
        <div className="container">
          <div className="faq-container">
            {/* Search Bar */}
            <div className="faq-search-wrap">
              <Search size={18} className="faq-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="faq-search-input"
                placeholder="Search questions (e.g., snooze, math mission, dark mode, permissions)..."
                aria-label="Search frequently asked questions"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="faq-search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="faq-categories-bar" role="tablist" aria-label="FAQ categories">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                className={`category-pill${selectedCategory === 'all' ? ' active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Topics
              </button>
              {FAQ_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category.id}
                  className={`category-pill${
                    selectedCategory === category.id ? ' active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.title}
                </button>
              ))}
            </div>

            {/* Results */}
            {totalMatches === 0 ? (
              <div className="faq-empty" role="status">
                <div className="faq-empty-icon">
                  <Search size={22} aria-hidden="true" />
                </div>
                <h3>No results found</h3>
                <p>
                  We couldn&apos;t find any questions matching &ldquo;{searchQuery}&rdquo;.
                  Try another keyword or browse all topics.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                >
                  Reset Search
                </button>
              </div>
            ) : (
              filteredCategories.map((category) => {
                const Icon = CATEGORY_ICONS[category.id] ?? HelpCircle;

                return (
                  <div key={category.id} className="faq-category-group">
                    <div className="faq-category-header">
                      <span className="faq-category-icon">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <h2 className="faq-category-title">{category.title}</h2>
                    </div>

                    <div className="faq-list">
                      {category.items.map((item) => {
                        const isOpen = Boolean(openIds[item.id]) || Boolean(normalizedQuery);

                        return (
                          <div
                            key={item.id}
                            className={`accordion-card${isOpen ? ' open' : ''}`}
                          >
                            <button
                              type="button"
                              className="accordion-trigger"
                              aria-expanded={isOpen}
                              aria-controls={`faq-answer-${item.id}`}
                              id={`faq-question-${item.id}`}
                              onClick={() => toggleItem(item.id)}
                            >
                              <span>{item.question}</span>
                              <ChevronDown
                                size={18}
                                className="accordion-chevron"
                                aria-hidden="true"
                              />
                            </button>

                            <div
                              id={`faq-answer-${item.id}`}
                              role="region"
                              aria-labelledby={`faq-question-${item.id}`}
                              className="accordion-body-wrap"
                            >
                              <div className="accordion-body-inner">
                                <div className="accordion-answer">
                                  {item.answer.map((paragraph, idx) => (
                                    <p key={idx}>{paragraph}</p>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}

            {/* Contact Support CTA */}
            <div className="support-banner">
              <div>
                <h3>Still need help?</h3>
                <p>
                  If your question isn&apos;t answered here, reach out to our team with your
                  device model and Android version.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onContactSupport}
              >
                <Mail size={15} aria-hidden="true" />
                <span>Contact Support</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
