import React from 'react';
import { enBlogPart1 } from '../data/blogContent/enPart1';
import { enBlogPart2 } from '../data/blogContent/enPart2';
import { enBlogPart3 } from '../data/blogContent/enPart3';

export const blogArticles: Record<string, React.ReactNode> = {
  ...enBlogPart1,
  ...enBlogPart2,
  ...enBlogPart3,
};
