import { Link } from "react-router-dom";

const RelatedProjects = ({ relatedProjects }) => {
	return (
		/* Re-engagement section to navigate to other case studies. */
		<div className='mt-14'>
			<h2 className='text-2xl md:text-3xl font-bold text-primary'>
				Related Case Studies
			</h2>
			<div className='grid md:grid-cols-3 gap-6 mt-6'>
				{relatedProjects.map((item) => (
					<Link
						key={item.slug}
						to={`/our-works/${item.slug}`}
						className='group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all'
					>
						<img
							src={item.image}
							alt={item.title}
							className='w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500'
						/>
						<div className='p-4'>
							<p className='text-xs uppercase tracking-[0.14em] text-secondary font-semibold'>
								{item.industry}
							</p>
							<h3 className='text-base font-bold text-primary mt-2 leading-snug'>
								{item.title}
							</h3>
						</div>
					</Link>
				))}
			</div>
		</div>
	);
};

export default RelatedProjects;
