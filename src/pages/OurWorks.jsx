import { useMemo, useState } from "react";
import IndustryFilterTabs from "../Components/ourWorks/IndustryFilterTabs";
import OurWorksHero from "../Components/ourWorks/OurWorksHero";
import WorkProjectCard from "../Components/ourWorks/WorkProjectCard";
import { ourWorksProjects } from "../data/ourWorksData";

const OurWorks = () => {
	const [activeIndustry, setActiveIndustry] = useState("All");

	// Build the filter tabs once from project industries.
	const industries = useMemo(() => {
		const tags = ourWorksProjects.map((project) => project.industry);
		return ["All", ...new Set(tags)];
	}, []);

	// Recompute visible cards only when the selected tab changes.
	const filteredProjects = useMemo(() => {
		if (activeIndustry === "All") return ourWorksProjects;
		return ourWorksProjects.filter(
			(project) => project.industry === activeIndustry
		);
	}, [activeIndustry]);

	return (
		<>
			<section className='min-h-screen bg-slate-50 pt-28 pb-20 px-4 md:px-8'>
				<div className='max-w-7xl mx-auto'>
					{/* Top hero area for page context and value proposition. */}
					<OurWorksHero />

					{/* Industry tab controls for client-side filtering. */}
					<IndustryFilterTabs
						industries={industries}
						activeIndustry={activeIndustry}
						onChange={setActiveIndustry}
					/>

					{/* Card list of projects after active filter is applied. */}
					<div className='mt-10 space-y-10'>
						{filteredProjects.map((project) => (
							<WorkProjectCard key={project.id} project={project} />
						))}
					</div>
				</div>
			</section>
		</>
	);
};

export default OurWorks;
