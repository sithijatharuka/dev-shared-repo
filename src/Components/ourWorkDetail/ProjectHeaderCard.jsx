import { Link } from "react-router-dom";

const ProjectHeaderCard = ({ project }) => {
	return (
		<>
			{/* Quick route back to the case-study listing. */}
			<Link
				to='/our-works'
				className='inline-flex mt-6 items-center text-sm font-semibold text-primary hover:text-secondary transition-colors'
			>
				&lt; Back to portfolio
			</Link>

			<div className='mt-6 rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm'>
				{/* Hero media + headline overlay. */}
				<div className='relative'>
					<img
						src={project.heroImage}
						alt={project.title}
						className='w-full h-[320px] md:h-[430px] object-cover'
					/>
					<div className='absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/60 to-transparent' />

					<div className='absolute inset-0 p-6 md:p-10 flex flex-col justify-end text-white'>
						<p className='uppercase text-xs md:text-sm tracking-[0.18em] text-orange-200 font-semibold'>
							Case Study
						</p>
						<h1 className='text-2xl md:text-4xl font-extrabold mt-3 max-w-4xl leading-tight'>
							{project.title}
						</h1>
						<p className='mt-3 text-white/90 max-w-3xl text-sm md:text-base'>
							{project.subtitle}
						</p>
					</div>
				</div>

				{/* Compact metadata strip for quick project context. */}
				<div className='px-6 md:px-10 py-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-slate-100'>
					<div>
						<p className='text-xs uppercase tracking-[0.14em] text-slate-400 font-semibold'>
							Client
						</p>
						<p className='font-semibold text-primary mt-2'>{project.client}</p>
					</div>
					<div>
						<p className='text-xs uppercase tracking-[0.14em] text-slate-400 font-semibold'>
							Industry
						</p>
						<p className='font-semibold text-primary mt-2'>{project.industry}</p>
					</div>
					<div>
						<p className='text-xs uppercase tracking-[0.14em] text-slate-400 font-semibold'>
							Location
						</p>
						<p className='font-semibold text-primary mt-2'>{project.location}</p>
					</div>
					<div>
						<p className='text-xs uppercase tracking-[0.14em] text-slate-400 font-semibold'>
							Core Services
						</p>
						<p className='font-semibold text-primary mt-2'>
							{project.services.join(" | ")}
						</p>
					</div>
				</div>
			</div>
		</>
	);
};

export default ProjectHeaderCard;
