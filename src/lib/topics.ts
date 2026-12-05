export type TopicTheme = {
  color: string;
  muted: string;
  gradient?: string;
};

/** Topic colours resolve to CSS ink tokens (tokens.css) so they follow paper/carbon mode. */
const ink = (name: string): TopicTheme => ({
  color: `var(--topic-${name})`,
  muted: `var(--topic-${name}-muted)`,
  gradient: `linear-gradient(var(--topic-${name}), var(--topic-${name}))`,
});

export const TAG_THEMES: Record<string, TopicTheme> = {
  code: ink('technology'),
  business: ink('entrepreneurship'),
  opinions: ink('life'),
  productivity: ink('marketing'),
  'how-to': ink('product'),
};

export const LABEL_THEMES: Record<string, TopicTheme> = {
  Technology: TAG_THEMES.code,
  Entrepreneurship: TAG_THEMES.business,
  Startups: TAG_THEMES.business,
  'Product Building': ink('product'),
  Marketing: TAG_THEMES.productivity,
  Life: TAG_THEMES.opinions,
  Fitness: ink('fitness'),
  Productivity: TAG_THEMES.productivity,
  Guide: TAG_THEMES['how-to'],
};

export function getTagTheme(tag?: string): TopicTheme {
  if (tag && TAG_THEMES[tag]) return TAG_THEMES[tag];
  return {
    color: 'var(--color-accent)',
    muted: 'var(--color-accent-muted)',
    gradient: 'var(--gradient-hero)',
  };
}

export function getLabelTheme(label: string): TopicTheme {
  return LABEL_THEMES[label] ?? getTagTheme();
}
