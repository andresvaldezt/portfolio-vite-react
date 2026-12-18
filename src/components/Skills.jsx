import { SkillCategory } from './SkillCategory';
import skillsData from '../data/skillsData.json';

export function Skills() {
    return (
        <section id='skills' className='scroll-mt-24 border-t border-line py-20'>
            <h2 className="mb-10 w-fit text-3xl font-semibold text-gradient">Skills</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {skillsData.map((category) => (
                    <SkillCategory key={category.id} category={category} />
                ))}
            </div>
        </section>
    );
}
