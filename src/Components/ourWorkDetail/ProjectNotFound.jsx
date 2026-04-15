import { Link } from "react-router-dom";

const ProjectNotFound = () => {
	return (
		/* Fallback state when an invalid or missing project slug is visited. */
		<section className='min-h-screen bg-slate-50 pt-32 pb-20 px-4 md:px-8'>
			<div className='max-w-3xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm text-center'>
				<h1 className='text-3xl font-bold text-primary'>Project Not Found</h1>
				<p className='text-slate-600 mt-3'>
					The selected case study could not be found.
				</p>
				<Link
					to='/our-works'
					className='inline-flex items-center mt-6 px-6 py-3 rounded-full bg-primary text-white font-semibold hover:bg-[#202361] transition-colors'
				>
					Back to Our Works
				</Link>
			</div>
		</section>
	);
};

export default ProjectNotFound;
