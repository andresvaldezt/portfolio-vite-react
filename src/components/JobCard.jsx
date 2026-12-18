export function JobCard({ job }) {
  return (
    <article className='grid gap-2 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[1fr_3fr] md:gap-10'>
      <div className='text-sm text-fg-subtle'>
        <p>{job.period}</p>
        <p>{job.location}</p>
      </div>
      <div>
        <h3 className='text-lg font-medium'>
          <span className='text-gradient'>{job.position}</span> <span className='text-fg-muted'>· {job.company}</span>
        </h3>
        <p className='mt-2 text-fg-muted'>{job.description}</p>
        <ul className='mt-4 flex list-disc flex-col gap-2 ps-5 text-fg-muted marker:text-fg-subtle'>
          {job.achievements.map((achievement, index) => (
            <li key={index}>{achievement}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
