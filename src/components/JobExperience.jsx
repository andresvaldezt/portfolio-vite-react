import { JobCard } from './JobCard';
import jobsData from '../data/jobsData.json';

export function JobExperience() {
    return (
        <section id='experience' className='scroll-mt-24 border-t border-line py-20'>
            <h2 className="mb-10 text-3xl font-semibold">Experience</h2>
            {jobsData.map((job) => (
                <JobCard key={job.id} job={job} />
            ))}
        </section>
    );
}
