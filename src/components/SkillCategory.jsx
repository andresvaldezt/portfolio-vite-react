import { SkillItem } from './SkillItem';

export function SkillCategory({ category }) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-medium uppercase tracking-wider text-fg-subtle">
        {category.category}
      </h3>
      <ul className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <SkillItem key={skill.id} skill={skill} />
        ))}
      </ul>
    </div>
  );
}
