export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  techStack: string[];
  status: "Ongoing" | "Private" | "Experimental" | "Archived";
}
