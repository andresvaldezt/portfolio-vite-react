import * as Icons from '../utils/icons';

export function SkillItem({ skill }) {
  const IconComponent = Icons[skill.icon];

  return (
    <li className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-sm text-fg-muted">
      {IconComponent && <IconComponent stroke={1.5} size={16} aria-hidden="true" />}
      <span>{skill.name}</span>
    </li>
  );
}
