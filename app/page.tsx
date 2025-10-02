import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';
import { getProjects } from '@/lib/api';

export default async function Home() {
  const projects = await getProjects();

  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4 gradient-text">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore my portfolio of production-ready applications built with modern
              cloud-native technologies
            </p>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
            Let&apos;s Build Something Amazing
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            I&apos;m always interested in hearing about new opportunities and challenging projects.
          </p>
          <a
            href="mailto:contact@example.com"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </main>
  );
}
