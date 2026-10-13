interface AdminStatCardProps {
  label: string;
  value: number | string;
  description?: string;
}

export default function AdminStatCard({
  label,
  value,
  description,
}: AdminStatCardProps) {
  return (
    <article className="admin-stat-card">
      <p className="admin-stat-card__label">
        {label}
      </p>

      <strong className="admin-stat-card__value">
        {value}
      </strong>

      {description && (
        <p className="admin-stat-card__description">
          {description}
        </p>
      )}
    </article>
  );
}