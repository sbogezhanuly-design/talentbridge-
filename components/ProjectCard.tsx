import Link from 'next/link';
import { Project } from '@/types';
import { DollarSign, Clock } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="block bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
    >
      <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-200">{project.title}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{project.description}</p>
      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
        <div className="flex items-center gap-1">
          <DollarSign size={16} />
          <span>{project.budget} {project.budgetCurrency}</span>
        </div>
        {project.timeline && (
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{project.timeline}</span>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {project.requiredSkills.slice(0, 3).map((skill, idx) => (
          <span
            key={idx}
            className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded text-xs"
          >
            {skill}
          </span>
        ))}
      </div>
    </Link>
  );
}

