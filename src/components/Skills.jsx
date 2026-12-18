import { SkillCategory } from './SkillCategory';
import skillsData from '../data/skillsData.json';

export function Skills() {
    return (
        <section id='skills' className='scroll-mt-24 border-t border-line py-20'>
            <h2 className="mb-10 text-3xl font-semibold">Skills</h2>
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                {skillsData.map((category) => (
                    <SkillCategory key={category.id} category={category} />
                ))}
            </div>
        </section>
    );
}
