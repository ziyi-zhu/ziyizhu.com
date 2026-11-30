import VerdictCard from 'components/VerdictCard';

export default function ConsCard({ title, cons }) {
  return (
    <VerdictCard
      tone="con"
      heading={`You might not use ${title} if…`}
      items={cons}
    />
  );
}
