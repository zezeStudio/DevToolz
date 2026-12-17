import React from 'react';
import { koBlogPart1 } from '../data/blogContent/koPart1';
import { koBlogPart2 } from '../data/blogContent/koPart2';
import { koBlogPart3 } from '../data/blogContent/koPart3';

export const blogArticlesKo: Record<string, React.ReactNode> = {
  ...koBlogPart1,
  ...koBlogPart2,
  ...koBlogPart3,
};
