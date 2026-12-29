import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DOMAINS, DOMAIN_MAP } from '../data/domains';
import { GLOSSARY_TERMS } from '../data/glossary';
import type { DomainId } from '../types';

export function GlossaryView() {
  const [selectedDomain, setSelectedDomain] = useState<DomainId | 'all'>('all');
  const [query, setQuery] = useState('');

  const groupedTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = GLOSSARY_TERMS.filter((item) => {
      if (selectedDomain !== 'all' && item.domain !== selectedDomain) return false;
      if (!q) return true;
      return `${item.term} ${item.definition} ${item.example ?? ''}`
        .toLowerCase()
        .includes(q);
    }).sort((a, b) => a.term.localeCompare(b.term, 'fr'));

    const groups: Record<string, typeof filtered> = {};
    for (const item of filtered) {
      const letter = item.term[0]
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(item);
    }
    return { count: filtered.length, entries: Object.entries(groups).sort(([a], [b]) => a.localeCompare(b)) };
  }, [selectedDomain, query]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
      <div className="max-w-2xl space-y-3 mb-10">
        <p className="text-xs tracking-[0.14em] uppercase text-ink-subtle">
          Référentiel A – Z
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
          Glossaire transversal
        </h1>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          {GLOSSARY_TERMS.length} termes essentiels expliqués simplement, sans jargon inutile.
        </p>
      </div>

      {/* Filter toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-hairline mb-10">
        <div
          role="tablist"
          aria-label="Filtrer le glossaire"
          className="flex flex-wrap items-center gap-1 p-1 bg-hairline/60 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDomain === 'all'}
            onClick={() => setSelectedDomain('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedDomain === 'all'
                ? 'bg-surface text-ink shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Tout
          </button>
          {DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={selectedDomain === domain.id}
              onClick={() => setSelectedDomain(domain.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedDomain === domain.id
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {domain.name}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Chercher un terme…"
            aria-label="Chercher un terme dans le glossaire"
            className="w-full h-10 pl-10 pr-9 text-sm bg-surface border border-hairline rounded-md text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Effacer"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-ink cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {groupedTerms.count === 0 ? (
        <div className="py-16 text-center bg-surface border border-hairline rounded-md">
          <p className="font-serif text-xl text-ink">Aucun terme trouvé</p>
          <p className="text-sm text-ink-muted mt-1.5">Essayez un autre mot-clé ou changez de discipline.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {groupedTerms.entries.map(([letter, items]) => (
            <section key={letter} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-2">
                <h2 className="font-serif text-3xl font-medium text-ink lg:sticky lg:top-24">
                  {letter}
                </h2>
              </div>

              <div className="lg:col-span-10 divide-y divide-hairline border-t border-b border-hairline">
                {items.map((item) => (
                  <article key={item.id} className="py-5 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {item.term}
                      </h3>
                      <span className="text-xs text-ink-subtle">
                        {DOMAIN_MAP[item.domain].name}
                      </span>
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed max-w-[70ch]">
                      {item.definition}
                    </p>
                    {item.example && (
                      <p className="text-xs text-ink-subtle italic pt-1">
                        Exemple : {item.example}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
