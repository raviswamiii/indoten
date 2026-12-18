import { stats } from "@/content/site";

export function Stats() {
  return (
    <div className="stats section">
      {stats.map((stat) => (
        <div key={stat.label}>
          <strong>
            {stat.value}
            <span>{stat.suffix}</span>
          </strong>
          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
