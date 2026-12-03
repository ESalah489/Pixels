// "use client";

// import { useState, type JSX } from "react";
// import Image from "next/image";
// import { ArrowRight, ExternalLink } from "lucide-react";
// import { Modal } from "@/components/ui/Modal";
// import { Button } from "@/components/ui/Button";
// import { useUiStore } from "@/store/useUiStore";
// import type { ProjectItem, ProjectScopeOption } from "@/types";

// export interface ProjectModalProps {
//   readonly project: ProjectItem | null;
//   readonly onClose: () => void;
// }

// function mapCategoryToScope(
//   category: ProjectItem["category"]
// ): ProjectScopeOption {
//   switch (category) {
//     case "WEBSITE DEVELOPMENT":
//       return "WEB_DEVELOPMENT";
//     case "SAAS DASHBOARD":
//       return "MOBILE_DEVELOPMENT";
//     case "UI/UX DESIGN":
//       return "UIUX_DESIGN";
//     case "BRANDING & IDENTITY":
//       return "BRANDING_IDENTITY";
//   }
// }

// export default function ProjectModal({
//   project,
//   onClose,
// }: ProjectModalProps): JSX.Element {
//   const openContact = useUiStore((s) => s.openContact);
//   const [cachedProject, setCachedProject] = useState<ProjectItem | null>(project);

//   if (project && project.id !== cachedProject?.id) {
//     setCachedProject(project);
//   }

//   const activeProject = project ?? cachedProject;

//   return (
//     <Modal
//       isOpen={Boolean(project)}
//       onClose={onClose}
//       title={activeProject?.title ?? "PROJECT DOSSIER"}
//       badge={activeProject ? `${activeProject.code} // ${activeProject.category}` : undefined}
//     >
//       {activeProject ? (
//         <div className="space-y-5 sm:space-y-6">
//           <div className="relative w-full overflow-hidden bg-[#1C1C1C]">
//             <Image
//               src={activeProject.imageSrc}
//               alt={activeProject.imageAlt}
//               width={0}
//               height={0}
//               sizes="(max-width: 1024px) 100vw, 860px"
//               placeholder="blur"
//               blurDataURL={activeProject.blurDataURL}
//               className="h-auto w-full object-cover contrast-125"
//             />
//           </div>

//           <div className="grid grid-cols-1 gap-3 border-y border-[#1C1C1C] py-4 font-mono text-xs sm:grid-cols-4 sm:gap-4">
//             <div>
//               <span className="block text-[10px] tracking-[0.16em] text-[#1C1C1C]/60 uppercase">
//                 CLIENT AUTHORITY
//               </span>
//               <span className="font-bold text-[#1C1C1C] uppercase">
//                 {activeProject.client}
//               </span>
//             </div>
//             <div>
//               <span className="block text-[10px] tracking-[0.16em] text-[#1C1C1C]/60 uppercase">
//                 DEPLOYMENT SECTOR
//               </span>
//               <span className="font-bold text-[#1C1C1C] uppercase">
//                 {activeProject.location}
//               </span>
//             </div>
//             <div>
//               <span className="block text-[10px] tracking-[0.16em] text-[#1C1C1C]/60 uppercase">
//                 COMPLETION YEAR
//               </span>
//               <span className="font-bold text-[#1C1C1C] uppercase">
//                 {activeProject.year}
//               </span>
//             </div>
//             <div>
//               <span className="block text-[10px] tracking-[0.16em] text-[#1C1C1C]/60 uppercase">
//                 LIVE DEMO
//               </span>
//               {activeProject.demoUrl ? (
//                 <a
//                   href={activeProject.demoUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-flex items-center gap-1 font-bold text-terracotta hover:underline uppercase"
//                 >
//                   <span>LAUNCH DEMO</span>
//                   <ExternalLink className="h-3 w-3" aria-hidden="true" />
//                 </a>
//               ) : (
//                 <span className="font-mono text-[#1C1C1C]/50 uppercase">PRIVATE</span>
//               )}
//             </div>
//           </div>

//           <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
//             {activeProject.metrics.map((metric) => (
//               <div
//                 key={metric.label}
//                 className="on-terracotta bg-terracotta p-3.5 text-[#FFFFFF] sm:p-4"
//               >
//                 <span className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#FFFFFF] uppercase">
//                   {metric.label}
//                 </span>
//                 <span className="mt-1 block font-display text-xl font-bold text-[#FFFFFF] sm:text-2xl md:text-3xl">
//                   {metric.value}
//                 </span>
//               </div>
//             ))}
//           </div>

//           <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
//             <div>
//               <h3 className="font-mono text-xs font-bold tracking-[0.16em] text-[#1C1C1C] uppercase">
//                 ARCHITECTURAL &amp; SYSTEMS BRIEF
//               </h3>
//               <p className="mt-2 font-mono text-xs leading-relaxed text-[#1C1C1C]/85">
//                 {activeProject.architecturalBrief}
//               </p>
//             </div>

//             <div>
//               <h3 className="font-mono text-xs font-bold tracking-[0.16em] text-[#1C1C1C] uppercase">
//                 SYSTEM DELIVERABLES &amp; SCOPE
//               </h3>
//               <ul className="mt-2 space-y-2 font-mono text-xs text-[#1C1C1C]">
//                 {activeProject.deliverables.map((item, idx) => (
//                   <li
//                     key={item}
//                     className="flex items-center gap-2.5 border border-[#C8C8C8] bg-[#FFFFFF] px-3 py-2"
//                   >
//                     <span className="bg-[#1C1C1C] px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
//                       0{idx + 1}
//                     </span>
//                     <span>{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           <div className="flex flex-col justify-between gap-4 border-t border-[#1C1C1C] pt-5 sm:flex-row sm:items-center">
//             <p className="font-mono text-xs text-[#1C1C1C]/75">
//               Need comparable precision for an upcoming deployment?
//             </p>
//             <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
//               {activeProject.demoUrl ? (
//                 <Button
//                   variant="canvas"
//                   size="sm"
//                   chamfer
//                   technicalCorners
//                   href={activeProject.demoUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="w-full sm:w-auto"
//                   icon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
//                   iconPosition="right"
//                 >
//                   VIEW LIVE DEMO
//                 </Button>
//               ) : null}
//               <Button
//                 variant="terracotta"
//                 chamfer
//                 className="w-full sm:w-auto"
//                 icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
//                 iconPosition="right"
//                 technicalCorners
//                 onClick={() => {
//                   const scope = mapCategoryToScope(activeProject.category);
//                   onClose();
//                   openContact(scope);
//                 }}
//               >
//                 COMMISSION SIMILAR SYSTEM
//               </Button>
//             </div>
//           </div>
//         </div>
//       ) : null}
//     </Modal>
//   );
// }
"use client";

import { useRef, type JSX } from "react";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useUiStore } from "@/store/useUiStore";
import type { ProjectItem, ProjectScopeOption } from "@/types";

export interface ProjectModalProps {
  readonly project: ProjectItem | null;
  readonly onClose: () => void;
}

function mapCategoryToScope(
  category: ProjectItem["category"]
): ProjectScopeOption {
  switch (category) {
    case "WEBSITE DEVELOPMENT":
      return "WEB_DEVELOPMENT";
    case "SAAS DASHBOARD":
      return "MOBILE_DEVELOPMENT";
    case "UI/UX DESIGN":
      return "UIUX_DESIGN";
    case "BRANDING & IDENTITY":
      return "BRANDING_IDENTITY";
  }
}

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps): JSX.Element {
  const openContact = useUiStore((s) => s.openContact);
  const previousProjectRef = useRef<ProjectItem | null>(project);

  if (project) {
    previousProjectRef.current = project;
  }

  const activeProject = project ?? previousProjectRef.current;

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title={activeProject?.title ?? "PROJECT DOSSIER"}
      badge={activeProject ? `${activeProject.code} // ${activeProject.category}` : undefined}
    >
      {activeProject ? (
        <div className="space-y-5 sm:space-y-6 ">
          <div className="relative w-full overflow-hidden bg-[#1C1C1C]">
            <Image
              src={activeProject.imageSrc}
              alt={activeProject.imageAlt}
              width={0}
              height={0}
              sizes="(max-width: 1024px) 100vw, 860px"
              placeholder="blur"
              blurDataURL={activeProject.blurDataURL}
              className="h-auto w-full object-cover contrast-125"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 border-y border-[#1C1C1C] px-4 py-4   font-mono text-xs sm:grid-cols-4 sm:gap-4">
            <div className="flex flex-col gap-1.5">

              <span className="block text-[10px] tracking-[0.16em] text-[#1C1C1C]/60 uppercase">
                CLIENT AUTHORITY
              </span>
              <span className="font-bold text-[#1C1C1C] uppercase">
                {activeProject.client}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">

              <span className="block text-[10px] tracking-[0.16em] text-[#1C1C1C]/60 uppercase">
                DEPLOYMENT SECTOR
              </span>
              <span className="font-bold text-[#1C1C1C] uppercase">
                {activeProject.location}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">

              <span className="block text-[10px] tracking-[0.16em] text-[#1C1C1C]/60 uppercase">
                COMPLETION YEAR
              </span>
              <span className="font-bold text-[#1C1C1C] uppercase">
                {activeProject.year}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">

              <span className="block text-[10px] tracking-[0.16em] text-[#1C1C1C]/60 uppercase">
                LIVE DEMO
              </span>
              {activeProject.demoUrl ? (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-terracotta hover:underline uppercase"
                >
                  <span>LAUNCH DEMO</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono text-[#1C1C1C]/50 uppercase">PRIVATE</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 px-4  sm:grid-cols-3 sm:gap-3">
            {activeProject.metrics.map((metric) => (
              <div
                key={metric.label}
                className="on-terracotta bg-terracotta p-3.5 text-[#FFFFFF] sm:p-4"
              >
                <span className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#FFFFFF] uppercase">
                  {metric.label}
                </span>
                <span className="mt-1 block font-display text-xl font-bold text-[#FFFFFF] sm:text-2xl md:text-3xl">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 px-4  md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs font-bold tracking-[0.16em] text-[#1C1C1C] uppercase">
                ARCHITECTURAL &amp; SYSTEMS BRIEF
              </h3>
              <p className="mt-2 font-mono text-xs leading-relaxed text-[#1C1C1C]/85">
                {activeProject.architecturalBrief}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs font-bold tracking-[0.16em] text-[#1C1C1C] uppercase">
                SYSTEM DELIVERABLES &amp; SCOPE
              </h3>
              <ul className="mt-2 space-y-2 font-mono text-xs text-[#1C1C1C]">
                {activeProject.deliverables.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 border border-[#C8C8C8] bg-[#FFFFFF] px-3 py-2"
                  >
                    <span className="bg-[#1C1C1C] px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 px-4 mb-5  border-t border-[#1C1C1C] pt-5 sm:flex-row sm:items-center">
            <p className="font-mono text-xs text-[#1C1C1C]/75">
              Need comparable precision for an upcoming deployment?
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              {activeProject.demoUrl ? (
                <Button
                  variant="canvas"
                  size="sm"
                  chamfer
                  technicalCorners
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                  icon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
                  iconPosition="right"
                >
                  VIEW LIVE DEMO
                </Button>
              ) : null}
              <Button
                variant="terracotta"
                size="sm"
                chamfer
                className="w-full sm:w-auto"
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                iconPosition="right"
                technicalCorners
                onClick={() => {
                  const scope = mapCategoryToScope(activeProject.category);
                  onClose();
                  openContact(scope);
                }}
              >
                COMMISSION SIMILAR SYSTEM
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
