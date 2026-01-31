import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "emulator-dashboard",
    title: "Emulator Control Dashboard",
    description: "Custom web-based interface for managing and monitoring emulation systems with real-time control and configuration.",
    problem: "Simplified complex emulator management into an intuitive interface, replacing command-line workflows with visual controls.",
    techStack: ["React", "TypeScript", "Electron", "Node.js", "WebSockets"],
    status: "Private",
  },
  {
    id: "media-archival-system",
    title: "Media Archival System",
    description: "Automated tooling for organizing, indexing, and preserving digital media with metadata extraction and cataloging.",
    problem: "Built scalable infrastructure for long-term media storage and retrieval, handling metadata normalization and deduplication.",
    techStack: ["Python", "PostgreSQL", "FFmpeg", "Docker"],
    status: "Ongoing",
  },
  {
    id: "batch-automation-toolkit",
    title: "Batch Automation Toolkit",
    description: "Suite of CLI tools for automating repetitive file operations, data transformations, and system maintenance tasks.",
    problem: "Reduced manual workflow overhead by creating composable utilities for common data processing patterns.",
    techStack: ["Node.js", "TypeScript", "Commander.js"],
    status: "Ongoing",
  },
  {
    id: "desktop-utility-suite",
    title: "Desktop Utility Suite",
    description: "Cross-platform desktop application providing system monitoring, clipboard management, and productivity shortcuts.",
    problem: "Consolidated frequently-used system tools into a single lightweight application with configurable workflows.",
    techStack: ["Electron", "React", "TypeScript", "Native APIs"],
    status: "Experimental",
  },
  {
    id: "data-pipeline-framework",
    title: "Data Pipeline Framework",
    description: "Lightweight framework for building composable ETL pipelines with built-in error handling and monitoring.",
    problem: "Created reusable abstraction for data transformation workflows, enabling rapid prototyping of processing pipelines.",
    techStack: ["TypeScript", "Node.js", "RxJS"],
    status: "Experimental",
  },
  {
    id: "api-mock-generator",
    title: "API Mock Generator",
    description: "Development tool that generates realistic mock API responses from OpenAPI schemas for frontend testing.",
    problem: "Eliminated backend dependencies during frontend development by generating type-safe mock data automatically.",
    techStack: ["TypeScript", "OpenAPI", "Faker.js", "Express"],
    status: "Archived",
  },
];
