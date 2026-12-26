import type { ReactNode } from "react";

export interface Topic {
  id: string;
  title: string;
  content: ReactNode;
}

export interface Chapter {
  title: string;
  topics: Topic[];
}
