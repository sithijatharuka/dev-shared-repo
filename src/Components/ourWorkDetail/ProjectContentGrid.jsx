import { Link } from "react-router-dom";

const ProjectContentGrid = ({ project }) => {
	return (
		/* Two-column layout: narrative on the left, metrics/CTA on the right. */
		<div className='grid lg:grid-cols-[1.4fr_1fr] gap-8 mt-8'>
			{/* Main narrative content. */}
			<div className='space-y-7'>
				<div className='bg-white border border-slate-200 rounded-3xl p-6 md:p-8'>
					<h2 className='text-2xl font-bold text-primary'>About</h2>
					<p className='text-slate-700 mt-4 leading-relaxed'>{project.about}</p>
				</div>

				<div className='bg-white border border-slate-200 rounded-3xl p-6 md:p-8'>
					<h2 className='text-2xl font-bold text-primary'>Objectives</h2>
					<ul className='mt-4 space-y-3'>
						{project.objectives.map((objective) => (
							<li key={objective} className='flex gap-3 text-slate-700'>
								<span className='h-2.5 w-2.5 rounded-full bg-secondary mt-2 shrink-0' />
								<span>{objective}</span>
							</li>
						))}
					</ul>
				</div>

				<div className='bg-white border border-slate-200 rounded-3xl p-6 md:p-8'>
					<h2 className='text-2xl font-bold text-primary'>Solution</h2>
					<div className='mt-4 space-y-4'>
						{project.solution.map((item, index) => (
							<p
								key={`${project.slug}-solution-${index}`}
								className='text-slate-700 leading-relaxed'
							>
								{item}
							</p>
						))}
					</div>
				</div>
			</div>

			{/* Supporting highlights and conversion card. */}
			<div className='space-y-7'>
				<div className='bg-white border border-slate-200 rounded-3xl p-6 md:p-8'>
					<h3 className='text-xl font-bold text-primary'>Impact</h3>
					<div className='grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 mt-5'>
						{project.results.map((result) => (
							<div
								key={result.label}
								className='rounded-2xl bg-gradient-to-br from-primary to-[#27296f] p-5 text-white'
							>
								<p className='text-2xl font-extrabold'>{result.value}</p>
								<p className='text-white/85 mt-1 text-sm'>{result.label}</p>
							</div>
						))}
					</div>
				</div>

				<div className='bg-white border border-slate-200 rounded-3xl p-6 md:p-8'>
					<h3 className='text-xl font-bold text-primary'>Technologies Used</h3>
					<div className='flex flex-wrap gap-2 mt-4'>
						{project.tech.map((item) => (
							<span
								key={item}
								className='text-xs md:text-sm font-semibold bg-secondarylow text-primary px-3 py-1.5 rounded-full'
							>
								{item}
							</span>
						))}
					</div>
				</div>

				<div className='bg-primary rounded-3xl p-6 md:p-8 text-white'>
					<h3 className='text-2xl font-bold'>Ready to Build the Next Product?</h3>
					<p className='text-white/85 mt-3 text-sm leading-relaxed'>
						We help businesses turn ideas into reliable digital products with
						clear delivery outcomes.
					</p>
					<Link
						to='/aboutUs'
						className='inline-flex mt-5 px-5 py-2.5 rounded-full bg-secondary text-white font-semibold hover:bg-[#fb7f48] transition-colors'
					>
						Talk to us
					</Link>
				</div>
			</div>
		</div>
	);
};

export default ProjectContentGrid;
