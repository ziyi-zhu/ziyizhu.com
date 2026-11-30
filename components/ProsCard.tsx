import VerdictCard from 'components/VerdictCard';

export default function ProsCard({ title, pros }) {
  return (
    <VerdictCard
      tone="pro"
      heading={`You might use ${title} if…`}
      items={pros}
    />
  );
}
