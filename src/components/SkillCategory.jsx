import { SkillItem } from './SkillItem';

export function SkillCategory({ category }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent/50">
      <div className="h-0.5 bg-gradient-accent" aria-hidden="true" />
      <div className="p-5">
        <h3 className="mb-4 font-medium">{category.category}</h3>
        <ul className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <SkillItem key={skill.id} skill={skill} />
          ))}
        </ul>
      </div>
    </div>
  );
}
