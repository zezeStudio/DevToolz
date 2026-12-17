import type { CanonicalToolId } from '../siteRegistry';
import { GovernedToolContentData, SupportedLang, ToolContentData, ToolTechnicalGuide } from './types';
import { dataTools as rawDataTools } from './dataTools';
import { securityTools as rawSecurityTools } from './securityTools';
import { utilityTools as rawUtilityTools } from './utilityTools';
import { aiTools as rawAiTools } from './aiTools';
import { dataToolGuides } from './guidesData';
import { securityToolGuides } from './guidesSecurity';
import { utilityToolGuides } from './guidesUtility';
import { aiToolGuidesPart1 } from './guidesAiPart1';
import { aiToolGuidesPart2 } from './guidesAiPart2';
import { toolGovernanceMap } from './toolGovernance';

export * from './types';
export * from './toolProfiles';
export { toolGovernanceMap };

const allToolGuides: Record<string, Record<SupportedLang, ToolTechnicalGuide>> = {
  ...dataToolGuides,
  ...securityToolGuides,
  ...utilityToolGuides,
  ...aiToolGuidesPart1,
  ...aiToolGuidesPart2
};

function attachGuides(items: ToolContentData[]): GovernedToolContentData[] {
  return items.map((tool) => ({
    ...tool,
    technicalGuide: tool.technicalGuide || allToolGuides[tool.id],
    governance: tool.governance || toolGovernanceMap[tool.id as CanonicalToolId],
  }));
}

export const dataTools = attachGuides(rawDataTools);
export const securityTools = attachGuides(rawSecurityTools);
export const utilityTools = attachGuides(rawUtilityTools);
export const aiTools = attachGuides(rawAiTools);

export const allToolsContent: GovernedToolContentData[] = [
  ...dataTools,
  ...securityTools,
  ...utilityTools,
  ...aiTools
];

export const toolsContentMap: Record<string, GovernedToolContentData> = allToolsContent.reduce((acc, tool) => {
  acc[tool.id] = tool;
  return acc;
}, {} as Record<string, GovernedToolContentData>);

export function getToolContent(id: string): GovernedToolContentData | undefined {
  return toolsContentMap[id];
}
