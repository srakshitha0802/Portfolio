import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Play, Globe, Code2, Maximize2, X } from 'lucide-react';
import PageLayout from '@/components/layouts/PageLayout';
import { getAssetUrl } from '@/lib/utils';
import { liveDeployedProjects, githubProjects, type ProjectItem } from '@/data/projects';

type FilterTab = 'all' | 'live' | 'github';

function ProjectDetailCard({
  project,
  index,
  onPreview,
}: {
  project: ProjectItem;
  index: number;
  onPreview: (project: ProjectItem) => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.article
      ref={ref}
      className="glass-card overflow-hidden group"
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3), ease: 'easeOut' }}
    >
      <div className={`grid grid-cols-1 ${project.screenshot ? 'lg:grid-cols-12' : ''}`}>
        {project.screenshot && (
          <div className="lg:col-span-5 relative border-b lg:border-b-0 lg:border-r border-border/50 bg-black/40">
            <div className="flex items-center justify-between px-3 py-2 bg-black/50 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <span className="text-[11px] text-muted-foreground truncate max-w-[190px] font-mono">
                {project.liveUrl?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
              </span>
              <button
                type="button"
                onClick={() => onPreview(project)}
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label={`Expand ${project.title} screenshot`}
              >
                <Maximize2 size={13} />
              </button>
            </div>
            <button
              type="button"
              onClick={() => onPreview(project)}
              className="block w-full aspect-[16/10] lg:h-[calc(100%-33px)] lg:aspect-auto overflow-hidden cursor-zoom-in relative"
              aria-label={`Preview ${project.title} screenshot`}
            >
              <img
                src={getAssetUrl(project.screenshot)}
                alt={`${project.title} live website screenshot`}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          </div>
        )}

        <div className={`${project.screenshot ? 'lg:col-span-7' : ''} p-6 md:p-7 flex flex-col`}>
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                  {project.tag}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-success/15 text-success border border-success/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  {project.status}
                </span>
              </div>
              <h3 className="font-heading text-xl md:text-2xl font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="text-sm text-primary font-medium">{project.subtitle}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card px-3.5 py-2 inline-flex items-center gap-1.5 text-xs font-medium hover:border-primary/40 hover:text-primary transition-colors"
              >
                <Github size={14} />
                GitHub
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-primary text-primary-foreground inline-flex items-center gap-1.5 text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}
            </div>
          </div>

          <p className="text-sm md:text-base text-muted-foreground mb-4 text-pretty leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-border/60 text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          <ul className="space-y-1.5 mt-auto">
            {project.highlights.map((highlight, i) => (
              <li
                key={i}
                className="text-xs md:text-sm text-muted-foreground flex items-start gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary/70 mt-1.5 shrink-0" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}

const ProjectsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const videoRef = useRef(null);
  const isVideoInView = useInView(videoRef, { once: true, margin: '-80px' });

  const displayedProjects =
    activeTab === 'live'
      ? liveDeployedProjects
      : activeTab === 'github'
        ? githubProjects
        : [...liveDeployedProjects, ...githubProjects];

  return (
    <PageLayout
      title="Projects & Deployments"
      subtitle="Live Vercel deployments with interactive previews alongside full-stack and AI/ML repositories from GitHub."
    >
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all' as FilterTab, label: `All (${liveDeployedProjects.length + githubProjects.length})`, icon: Code2 },
            { id: 'live' as FilterTab, label: `Live Deployed (${liveDeployedProjects.length})`, icon: Globe },
            { id: 'github' as FilterTab, label: `GitHub Repositories (${githubProjects.length})`, icon: Github },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(229,115,153,0.28)]'
                  : 'glass-card text-muted-foreground hover:text-foreground hover:border-primary/30'
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>

        <a
          href="https://github.com/srakshitha0802?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 glass-card px-4 py-2 text-xs font-medium hover:border-primary/40 hover:text-primary transition-colors"
        >
          <Github size={14} />
          All GitHub Repos
          <ExternalLink size={12} />
        </a>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 gap-6 mb-16">
        {displayedProjects.map((project, index) => (
          <ProjectDetailCard
            key={project.id}
            project={project}
            index={index}
            onPreview={setPreviewProject}
          />
        ))}
      </div>

      {/* Demo Video */}
      <motion.div
        ref={videoRef}
        className="glass-card p-2 md:p-4 mb-12 overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={isVideoInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="relative aspect-video rounded-lg overflow-hidden bg-black/50">
          <video controls preload="metadata" className="w-full h-full">
            <source src={getAssetUrl('/portfolio.mp4')} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-none">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <Play size={14} className="text-primary ml-0.5" />
            </div>
            <span className="text-xs font-medium text-foreground bg-black/60 px-2.5 py-1 rounded">
              Portfolio Demo Reel
            </span>
          </div>
        </div>
      </motion.div>

      {/* Workspace Gallery */}
      <motion.div
        className="glass-card p-6 md:p-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-medium text-primary tracking-wider uppercase">
            Workspace
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative rounded-lg overflow-hidden group">
            <img
              src={getAssetUrl('/desktop.jpg')}
              alt="Desktop development setup"
              className="w-full h-56 md:h-64 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs font-medium text-foreground">Development Station</span>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden group">
            <img
              src={getAssetUrl('/laptop.jpg')}
              alt="Laptop workspace"
              className="w-full h-56 md:h-64 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs font-medium text-foreground">Creative Space</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Screenshot Lightbox Modal */}
      <AnimatePresence>
        {previewProject && previewProject.screenshot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card max-w-5xl w-full overflow-hidden border border-white/20"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-black/40">
                <h4 className="font-heading text-base font-semibold text-foreground">
                  {previewProject.title} — {previewProject.subtitle}
                </h4>
                <div className="flex items-center gap-2">
                  {previewProject.liveUrl && (
                    <a
                      href={previewProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90"
                    >
                      <ExternalLink size={12} />
                      Open Live Site
                    </a>
                  )}
                  <a
                    href={previewProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-card text-xs font-medium hover:border-primary/40"
                  >
                    <Github size={12} />
                    GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Close screenshot preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div className="bg-black">
                <img
                  src={getAssetUrl(previewProject.screenshot)}
                  alt={`${previewProject.title} full screenshot`}
                  className="w-full max-h-[78vh] object-contain mx-auto"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
};

export default ProjectsPage;
