import { ToolProfile } from './types';
import { dataToolProfiles } from './profilesData';
import { securityAndUtilityProfiles } from './profilesSecurityUtility';
import { aiToolProfilesPart1 } from './profilesAiPart1';
import { aiToolProfilesPart2 } from './profilesAiPart2';

export const allToolProfiles: ToolProfile[] = [
  ...dataToolProfiles,
  ...securityAndUtilityProfiles,
  ...aiToolProfilesPart1,
  ...aiToolProfilesPart2,
];

export const toolProfileMap: Record<string, ToolProfile> = allToolProfiles.reduce((acc, profile) => {
  acc[profile.id] = profile;
  return acc;
}, {} as Record<string, ToolProfile>);

export function getToolProfile(id: string): ToolProfile | undefined {
  return toolProfileMap[id];
}
