// A Notion-style list callout shared by ProsCard and ConsCard: the callout's
// borderless fill, tinted green or red, with a small icon per item.
const icons = {
  pro: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  con: <path d="M7 7l10 10M17 7L7 17" />
};

export default function VerdictCard({
  tone,
  heading,
  items
}: {
  tone: 'pro' | 'con';
  heading: string;
  items: string[];
}) {
  return (
    <div className={`verdict-card verdict-${tone}`}>
      <p className="verdict-heading">{heading}</p>
      <ul className="verdict-list">
        {items.map((item) => (
          <li key={item}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <g
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {icons[tone]}
              </g>
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
