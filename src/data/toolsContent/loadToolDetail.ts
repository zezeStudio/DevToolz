import type { CanonicalToolId } from '../siteRegistry';
import type {
  GovernedToolContentData,
  SupportedLang,
  ToolContentData,
  ToolProfile,
  ToolTechnicalGuide,
} from './types';
import { toolGovernanceMap } from './toolGovernance';
import type { ToolMaintenanceRecord } from '../toolMaintenance';
import type { BlogArticleMeta } from '../blogMeta';

export interface LoadedToolDetail {
  tool: GovernedToolContentData;
  profile?: ToolProfile;
  maintenance?: ToolMaintenanceRecord;
  relatedArticles: BlogArticleMeta[];
}

type ContentGroup = 'data' | 'security' | 'utility' | 'ai1' | 'ai2';
type ProfileGroup = 'data' | 'securityUtility' | 'ai1' | 'ai2';

const CONTENT_GROUP_BY_TOOL: Record<string, ContentGroup> = {
  'json-formatter': 'data',
  'base64-converter': 'data',
  'url-encoder': 'data',
  'json-to-ts': 'data',
  'json-schema-generator': 'data',

  'jwt-decoder': 'security',
  'password-generator': 'security',
  'hash-generator': 'security',
  'uuid-generator': 'security',

  'diff-checker': 'utility',
  'regex-tester': 'utility',
  'unix-timestamp': 'utility',
  'text-analyzer': 'utility',
  'markdown-editor': 'utility',
  'color-converter': 'utility',
  'qr-code': 'utility',
  'image-compressor': 'utility',

  'token-counter': 'ai1',
  'llm-optimizer': 'ai1',
  'prompt-wrapper': 'ai1',
  'chunking-simulator': 'ai1',
  'system-prompt': 'ai1',
  'prompt-variable-injector': 'ai1',

  'prompt-token-splitter': 'ai2',
  'llm-parameter-playground': 'ai2',
  'xml-guardrail-generator': 'ai2',
  'few-shot-builder': 'ai2',
  'function-calling-builder': 'ai2',
};

const PROFILE_GROUP_BY_TOOL: Record<string, ProfileGroup> = {
  'json-formatter': 'data',
  'base64-converter': 'data',
  'url-encoder': 'data',
  'jwt-decoder': 'data',
  'uuid-generator': 'data',
  'unix-timestamp': 'data',
  'regex-tester': 'data',
  'diff-checker': 'data',

  'password-generator': 'securityUtility',
  'hash-generator': 'securityUtility',
  'text-analyzer': 'securityUtility',
  'markdown-editor': 'securityUtility',
  'color-converter': 'securityUtility',
  'qr-code': 'securityUtility',
  'image-compressor': 'securityUtility',

  'function-calling-builder': 'ai1',
  'json-schema-generator': 'ai1',
  'json-to-ts': 'ai1',
  'token-counter': 'ai1',
  'llm-optimizer': 'ai1',
  'prompt-wrapper': 'ai1',
  'chunking-simulator': 'ai1',

  'system-prompt': 'ai2',
  'prompt-variable-injector': 'ai2',
  'prompt-token-splitter': 'ai2',
  'llm-parameter-playground': 'ai2',
  'xml-guardrail-generator': 'ai2',
  'few-shot-builder': 'ai2',
};

const rawContentCache = new Map<string, ToolContentData>();
const guideCache = new Map<string, Record<SupportedLang, ToolTechnicalGuide>>();
const profileCache = new Map<string, ToolProfile>();
const detailCache = new Map<string, LoadedToolDetail>();
const pendingLoads = new Map<string, Promise<LoadedToolDetail | null>>();

let cachedMaintenanceMap: Record<string, ToolMaintenanceRecord> | null = null;
let cachedBlogMetaMap: Record<string, BlogArticleMeta> | null = null;

async function loadRawContent(group: ContentGroup): Promise<ToolContentData[]> {
  switch (group) {
    case 'data': {
      return (await import('./dataTools')).dataTools;
    }
    case 'security': {
      return (await import('./securityTools')).securityTools;
    }
    case 'utility': {
      return (await import('./utilityTools')).utilityTools;
    }
    case 'ai1':
    case 'ai2': {
      return (await import('./aiTools')).aiTools;
    }
  }
}

async function loadGuideGroup(
  group: ContentGroup
): Promise<Record<string, Record<SupportedLang, ToolTechnicalGuide>>> {
  switch (group) {
    case 'data': {
      return (await import('./guidesData')).dataToolGuides;
    }
    case 'security': {
      return (await import('./guidesSecurity')).securityToolGuides;
    }
    case 'utility': {
      return (await import('./guidesUtility')).utilityToolGuides;
    }
    case 'ai1': {
      return (await import('./guidesAiPart1')).aiToolGuidesPart1;
    }
    case 'ai2': {
      return (await import('./guidesAiPart2')).aiToolGuidesPart2;
    }
  }
}

async function loadProfileGroup(group: ProfileGroup): Promise<ToolProfile[]> {
  switch (group) {
    case 'data': {
      const m = await import('./profilesData');
      return m.dataToolProfiles;
    }
    case 'securityUtility': {
      const m = await import('./profilesSecurityUtility');
      return m.securityAndUtilityProfiles;
    }
    case 'ai1': {
      const m = await import('./profilesAiPart1');
      return m.aiToolProfilesPart1;
    }
    case 'ai2': {
      const m = await import('./profilesAiPart2');
      return m.aiToolProfilesPart2;
    }
  }
}

export function getCachedToolDetail(toolId: string): LoadedToolDetail | null {
  return detailCache.get(toolId) || null;
}

export function loadToolDetail(toolId: string): Promise<LoadedToolDetail | null> {
  const cached = detailCache.get(toolId);
  if (cached) return Promise.resolve(cached);

  const inFlight = pendingLoads.get(toolId);
  if (inFlight) return inFlight;

  const contentGroup = CONTENT_GROUP_BY_TOOL[toolId];
  const profileGroup = PROFILE_GROUP_BY_TOOL[toolId];
  if (!contentGroup) return Promise.resolve(null);

  const task = (async (): Promise<LoadedToolDetail | null> => {
    const [rawItems, guides, profiles, maintMod, blogMod] = await Promise.all([
      rawContentCache.has(toolId) ? Promise.resolve(null) : loadRawContent(contentGroup),
      guideCache.has(toolId) ? Promise.resolve(null) : loadGuideGroup(contentGroup),
      profileGroup && !profileCache.has(toolId)
        ? loadProfileGroup(profileGroup)
        : Promise.resolve(null),
      cachedMaintenanceMap ? Promise.resolve(null) : import('../toolMaintenance'),
      cachedBlogMetaMap ? Promise.resolve(null) : import('../blogMeta'),
    ]);

    if (rawItems) {
      for (const item of rawItems) {
        rawContentCache.set(item.id, item);
        if (item.technicalGuide) {
          guideCache.set(item.id, item.technicalGuide);
        }
      }
    }

    if (guides) {
      for (const [id, guide] of Object.entries(
        guides as Record<string, Record<SupportedLang, ToolTechnicalGuide>>
      )) {
        guideCache.set(id, guide);
      }
    }

    if (profiles) {
      for (const p of profiles) {
        profileCache.set(p.id, p);
      }
    }

    if (maintMod) {
      cachedMaintenanceMap = maintMod.toolMaintenanceMap;
    }
    if (blogMod) {
      cachedBlogMetaMap = blogMod.blogArticlesMetaMap;
    }

    const baseTool = rawContentCache.get(toolId);
    if (!baseTool) return null;

    const tool: GovernedToolContentData = {
      ...baseTool,
      technicalGuide: baseTool.technicalGuide || guideCache.get(toolId),
      governance: baseTool.governance || toolGovernanceMap[toolId as CanonicalToolId],
    };

    const profile = profileCache.get(toolId);
    const maintenance = cachedMaintenanceMap?.[toolId];
    const relatedArticles = (profile?.relatedArticleIds || [])
      .map((id) => cachedBlogMetaMap?.[id])
      .filter((item): item is BlogArticleMeta => Boolean(item));

    const detail: LoadedToolDetail = {
      tool,
      profile,
      maintenance,
      relatedArticles,
    };
    detailCache.set(toolId, detail);
    return detail;
  })().finally(() => {
    pendingLoads.delete(toolId);
  });

  pendingLoads.set(toolId, task);
  return task;
}
