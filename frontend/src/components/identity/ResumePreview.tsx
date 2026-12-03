import React from 'react';
import { Github, Globe, Linkedin } from 'lucide-react';
import { CareerPath, StudentProfile, UserProject } from '../../types/career';

interface ResumePreviewProps {
  profile: StudentProfile;
  selectedCareer: CareerPath;
  projects: UserProject[];
  theme: 'classic' | 'modern';
}

/**
 * Print-ready Resume Preview supporting Classic Executive and Modern Tech Split layouts.
 */
export const ResumePreview: React.FC<ResumePreviewProps> = ({
  profile,
  selectedCareer,
  projects,
  theme,
}) => {
  return (
    <div className="print-resume mx-auto max-w-4xl rounded-2xl border border-slate-700/80 bg-white p-8 text-slate-900 shadow-2xl sm:p-10">
      {theme === 'classic' ? (
        <>
          <div className="border-b border-slate-300 pb-4">
            <h1 className="text-2xl font-bold text-slate-900">
              {profile.name || 'Your Name'}
            </h1>
            <p className="mt-0.5 text-sm font-medium text-blue-700">
              {profile.customHeadline ||
                `${profile.degree} (${profile.branch}) • Target: ${selectedCareer.title}`}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
              {profile.email && <span>{profile.email}</span>}
              {profile.githubUrl && (
                <a href={profile.githubUrl} className="inline-flex items-center gap-1 underline">
                  <Github className="h-3 w-3" aria-hidden="true" /> GitHub
                </a>
              )}
              {profile.linkedinUrl && (
                <a href={profile.linkedinUrl} className="inline-flex items-center gap-1 underline">
                  <Linkedin className="h-3 w-3" aria-hidden="true" /> LinkedIn
                </a>
              )}
              {profile.portfolioUrl && (
                <a href={profile.portfolioUrl} className="inline-flex items-center gap-1 underline">
                  <Globe className="h-3 w-3" aria-hidden="true" /> Portfolio
                </a>
              )}
            </div>
          </div>

          {profile.about && (
            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Professional Summary
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">{profile.about}</p>
            </section>
          )}

          <section className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Education
            </h2>
            <div className="mt-1.5 flex flex-wrap justify-between text-sm">
              <div>
                <span className="font-semibold text-slate-900">
                  {profile.degree} in {profile.branch}
                </span>
                <div className="text-xs text-slate-600">{profile.educationLevel}</div>
              </div>
              <span className="text-xs font-medium text-slate-600">{profile.semesterYear}</span>
            </div>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Technical Skills
            </h2>
            <p className="mt-1.5 text-sm text-slate-800">
              {profile.skills.length > 0
                ? profile.skills.join(' • ')
                : 'Add skills in Profile Editor'}
            </p>
          </section>

          <section className="mt-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Projects
            </h2>
            {projects.length === 0 ? (
              <p className="mt-1.5 text-xs text-slate-500">
                No portfolio projects added yet (add projects in Build &amp; Showcase).
              </p>
            ) : (
              <div className="mt-2 space-y-3">
                {projects.map((p) => (
                  <div key={p.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {p.title}{' '}
                        <span className="text-xs font-normal text-slate-500">({p.status})</span>
                      </span>
                      <span className="text-xs text-slate-600">{p.technologies.join(', ')}</span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {(profile.certifications.length > 0 || profile.achievements.length > 0) && (
            <section className="mt-5 grid gap-5 sm:grid-cols-2">
              {profile.certifications.length > 0 && (
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Certifications
                  </h2>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-800">
                    {profile.certifications.map((c) => (
                      <li key={c.id}>
                        <strong>{c.title}</strong> — {c.issuer} ({c.year})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {profile.achievements.length > 0 && (
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Achievements
                  </h2>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-800">
                    {profile.achievements.map((a) => (
                      <li key={a.id}>
                        <strong>{a.title}</strong>
                        {a.description ? `: ${a.description}` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}
        </>
      ) : (
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-5 border-b border-slate-200 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                {profile.name || 'Your Name'}
              </h1>
              <p className="mt-1 text-xs font-semibold text-blue-700">{selectedCareer.title}</p>
            </div>

            <div className="space-y-1 text-xs text-slate-600">
              {profile.email && <div>{profile.email}</div>}
              {profile.githubUrl && <div>GitHub: {profile.githubUrl}</div>}
              {profile.linkedinUrl && <div>LinkedIn: {profile.linkedinUrl}</div>}
            </div>

            <div>
              <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Education
              </h2>
              <div className="mt-1 text-xs font-semibold text-slate-900">
                {profile.degree} • {profile.branch}
              </div>
              <div className="text-xs text-slate-600">{profile.semesterYear}</div>
            </div>

            <div>
              <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Skills
              </h2>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {profile.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-slate-300 bg-slate-100 px-2 py-0.5 text-[11px] text-slate-800"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-5 md:col-span-2">
            {profile.about && (
              <section>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Summary
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-800">{profile.about}</p>
              </section>
            )}

            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Projects
              </h2>
              <div className="mt-2 space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="border-l-2 border-blue-600 pl-3">
                    <div className="text-sm font-bold text-slate-900">{p.title}</div>
                    <div className="text-[11px] font-medium text-slate-500">
                      {p.technologies.join(' • ')} ({p.status})
                    </div>
                    <p className="mt-1 text-xs text-slate-700">{p.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {(profile.certifications.length > 0 || profile.achievements.length > 0) && (
              <section>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Credentials &amp; Achievements
                </h2>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-800">
                  {profile.certifications.map((c) => (
                    <li key={c.id}>
                      • <strong>{c.title}</strong> ({c.issuer}, {c.year})
                    </li>
                  ))}
                  {profile.achievements.map((a) => (
                    <li key={a.id}>
                      • <strong>{a.title}</strong>
                      {a.description ? ` — ${a.description}` : ''}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
