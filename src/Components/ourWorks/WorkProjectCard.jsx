import { Link } from "react-router-dom";

const WorkProjectCard = ({ project }) => {
	return (
		/* Full-width project preview card used on the listing page. */
		<Link
			to={`/our-works/${project.slug}`}
			className='group block overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_90px_rgba(15,23,42,0.14)]'
		>
			<div className='grid lg:grid-cols-[1.08fr_0.92fr]'>
				{/* Visual preview area. */}
				<div className='relative min-h-[260px] lg:min-h-[430px] overflow-hidden'>
					<img
						src={project.image}
						alt={project.title}
						className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]'
					/>
					<div className='absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-transparent' />
					<div className='absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 to-transparent' />
				</div>

				{/* Text summary and CTA area. */}
				<div className='flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10 xl:p-12'>
					<div className='flex items-start justify-between gap-4'>
						<div className='max-w-[220px]'>
							<p className='text-[11px] uppercase tracking-[0.22em] font-semibold text-slate-500'>
								{project.client}
							</p>
							<p className='mt-2 text-xs font-medium text-slate-400'>
								{project.industry} · {project.location}
							</p>
						</div>
						<span className='inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors group-hover:border-primary group-hover:text-primary'>
							↗
						</span>
					</div>

					<div className='max-w-2xl'>
						<h2 className='text-3xl md:text-4xl lg:text-[2.7rem] font-extrabold leading-tight tracking-tight text-slate-950'>
							{project.title}
						</h2>
						<p className='mt-5 text-base md:text-lg leading-8 text-slate-600'>
							{project.description}
						</p>
					</div>

					<div className='flex items-center gap-3 pt-2 text-base font-semibold text-slate-950'>
						<span>Read More</span>
						<svg
							aria-hidden='true'
							viewBox='0 0 24 24'
							className='h-5 w-5 transition-transform duration-300 group-hover:translate-x-1'
							fill='none'
							stroke='currentColor'
							strokeWidth='2'
							strokeLinecap='round'
							strokeLinejoin='round'
						>
							<path d='M5 12h14' />
							<path d='m13 5 7 7-7 7' />
						</svg>
					</div>
				</div>
			</div>
		</Link>
	);
};

export default WorkProjectCard;
