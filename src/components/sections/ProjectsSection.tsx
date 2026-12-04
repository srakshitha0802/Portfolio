import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, Globe, Code2, Maximize2, X } from 'lucide-react';
import { getAssetUrl } from '@/lib/utils';
import { liveDeployedProjects, githubProjects, type ProjectItem } from '@/data/projects';

type FilterTab = 'all' | 'live' | 'github';

function ScreenshotCard({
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
      className="glass-card flex flex-col overflow-hidden group"
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: Math.min(index * 0.08, 0.35), ease: 'easeOut' }}
    >
      {/* Browser Frame Screenshot */}
      {project.screenshot && (
        <div className="relative border-b border-border/50 bg-black/40 overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 bg-black/50 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="text-[11px] text-muted-foreground truncate max-w-[180px] font-mono">
              {project.liveUrl?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </span>
            <button
              type="button"
              onClick={() => onPreview(project)}
              className="text-muted-foreground hover:text-primary transition-colors p-0.5"
              aria-label={`Expand ${project.title} screenshot`}
              title="View full screenshot"
            >
              <Maximize2 size={13} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => onPreview(project)}
            className="block w-full aspect-[16/10] overflow-hidden text-left cursor-zoom-in relative"
            aria-label={`Preview ${project.title} screenshot`}
          >
            <img
              src={getAssetUrl(project.screenshot)}
              alt={`${project.title} live website screenshot`}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3">
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/70 text-white border border-white/15 backdrop-blur-sm">
                Click to expand
              </span>
            </div>
          </button>
        </div>
      )}

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground leading-snug">
              {project.title}
            </h3>
            <p className="text-xs text-primary font-medium mt-0.5">{project.subtitle}</p>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-success/15 text-success border border-success/25">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            {project.status}
          </span>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/5 border border-border/60 text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="mt-auto pt-3 border-t border-border/40 flex items-center gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
            >
              <ExternalLink size={13} />
              Live Site
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg glass-card text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            <Github size={13} />
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function RepoCard({ project, index }: { project: ProjectItem; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.article
      ref={ref}
      className="glass-card p-5 flex flex-col h-full group"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.3) }}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Code2 size={17} className="text-primary" />
          </div>
          <div className="min-w-0">
            <h3 className="font-heading text-base font-semibold text-foreground truncate">
              {project.title}
            </h3>
            <p className="text-xs text-primary truncate">{project.subtitle}</p>
          </div>
        </div>
        <span className="shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
          {project.tag}
        </span>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed mb-4 mt-2">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 border border-border/50 text-muted-foreground"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-3 border-t border-border/40 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{project.status}</span>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
        >
          <Github size={13} />
          View Repository
          <ExternalLink size={11} />
        </a>
      </div>
    </motion.article>
  );
}

const ProjectsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const headingRef = useRef(null);
  const isHeadingInView = useInView(headingRef, { once: true, margin: '-80px' });

  const featuredGithub = githubProjects.filter((p) => p.featuredOnHome);

  return (
    <section id="projects" className="relative z-10 py-20 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={headingRef}
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary tracking-wider uppercase mb-4">
            <Globe size={13} />
            Live Deployments &amp; Open Source
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3 text-balance">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base text-pretty">
            Production web applications deployed on Vercel with live previews, alongside AI/ML and full-stack repositories on GitHub.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'all' as FilterTab, label: 'All Featured' },
            { id: 'live' as FilterTab, label: `Live Websites (${liveDeployedProjects.length})` },
            { id: 'github' as FilterTab, label: `GitHub Highlights (${featuredGithub.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(229,115,153,0.28)]'
                  : 'glass-card text-muted-foreground hover:text-foreground hover:border-primary/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Live Deployed Apps with Screenshots */}
        {(activeTab === 'all' || activeTab === 'live') && (
          <div className="mb-14">
            {activeTab === 'all' && (
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-heading text-xl font-semibold text-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-success" />
                  Live Deployed Applications
                </h3>
                <span className="text-xs text-muted-foreground">
                  Click any screenshot to inspect full view
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveDeployedProjects.map((project, index) => (
                <ScreenshotCard
                  key={project.id}
                  project={project}
                  index={index}
                  onPreview={setPreviewProject}
                />
              ))}
            </div>
          </div>
        )}

        {/* Featured GitHub & AI/ML Projects */}
        {(activeTab === 'all' || activeTab === 'github') && (
          <div className="mb-12">
            {activeTab === 'all' && (
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-heading text-xl font-semibold text-foreground flex items-center gap-2">
                  <Github size={18} className="text-primary" />
                  Key GitHub &amp; AI/ML Repositories
                </h3>
                <a
                  href="https://github.com/srakshitha0802?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
                >
                  github.com/srakshitha0802
                  <ExternalLink size={11} />
                </a>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredGithub.map((project, index) => (
                <RepoCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        )}

        {/* See All Projects CTA */}
        <div className="text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 glass-card px-6 py-3 text-sm font-medium hover:border-primary/40 hover:text-primary transition-colors group"
          >
            View All {liveDeployedProjects.length + githubProjects.length} Projects &amp; Demo Reel
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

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
                <div>
                  <h4 className="font-heading text-base font-semibold text-foreground">
                    {previewProject.title} — {previewProject.subtitle}
                  </h4>
                </div>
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
    </section>
  );
};

export default ProjectsSection;
