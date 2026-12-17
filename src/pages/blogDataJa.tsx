import React from 'react';
import { jaBlogPart1 } from '../data/blogContent/jaPart1';
import { jaBlogPart2 } from '../data/blogContent/jaPart2';
import { jaBlogPart3 } from '../data/blogContent/jaPart3';

export const blogArticlesJa: Record<string, React.ReactNode> = {
  ...jaBlogPart1,
  ...jaBlogPart2,
  ...jaBlogPart3,
};
