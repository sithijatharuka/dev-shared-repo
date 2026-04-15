const IndustryFilterTabs = ({ industries, activeIndustry, onChange }) => {
	return (
		/* Reusable tab row to switch the active industry filter. */
		<div className='mt-10 flex flex-wrap gap-3'>
			{industries.map((industry) => (
				<button
					key={industry}
					onClick={() => onChange(industry)}
					className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all border ${
						activeIndustry === industry
							? "bg-primary text-white border-primary"
							: "bg-white text-slate-700 border-slate-200 hover:border-secondary hover:text-primary"
					}`}
				>
					{industry}
				</button>
			))}
		</div>
	);
};

export default IndustryFilterTabs;
