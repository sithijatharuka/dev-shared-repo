import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import ProjectContentGrid from "../Components/ourWorkDetail/ProjectContentGrid";
import ProjectHeaderCard from "../Components/ourWorkDetail/ProjectHeaderCard";
import ProjectNotFound from "../Components/ourWorkDetail/ProjectNotFound";
import RelatedProjects from "../Components/ourWorkDetail/RelatedProjects";
import { ourWorksProjects } from "../data/ourWorksData";

const OurWorkDetail = () => {
	const { slug } = useParams();
	// Find the project that matches the URL slug.
	const project = ourWorksProjects.find((item) => item.slug === slug);

	if (!project) {
		return <ProjectNotFound />;
	}

	// Keep a short list of alternatives to show at the bottom.
	const relatedProjects = ourWorksProjects
		.filter((item) => item.slug !== project.slug)
		.slice(0, 3);

	return (
		<>
			<Helmet>
				<title>{`${project.title} | Our Works | Qubitz Solutions`}</title>
				<meta name='description' content={project.description} />
			</Helmet>

			<section className='min-h-screen bg-slate-50 pt-28 pb-20'>
				<div className='max-w-7xl mx-auto px-4 md:px-8'>
					{/* Hero image + quick metadata summary. */}
					<ProjectHeaderCard project={project} />
					{/* Main story content (about, objectives, solution, impact, tech). */}
					<ProjectContentGrid project={project} />
					{/* Additional case studies to keep users exploring. */}
					<RelatedProjects relatedProjects={relatedProjects} />
				</div>
			</section>
		</>
	);
};

export default OurWorkDetail;
