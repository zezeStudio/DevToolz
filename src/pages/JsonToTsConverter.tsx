import React, { useState, useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { SEO } from "../components/SEO";
import { FileCode, ArrowRight, Copy, Check, Trash2, Wand2, FileJson, HelpCircle, Lightbulb, AlertTriangle } from 'lucide-react';
import { useParams } from "react-router-dom";
import { cn } from "../lib/utils";
import { ToolDetailSection } from '../components/ToolDetailSection';
import { useActiveToolUsage } from '../hooks/useToolUsage';

function parseJsonWithUnionFallback(jsonString: string): any {
  try {
    return JSON.parse(jsonString);
  } catch {
    let sanitizedInput = jsonString.replace(/:\s*"([^"]+)"\s*\|\s*[^\n,]+/g, ': "$1"');
    sanitizedInput = sanitizedInput.replace(/:\s*([0-9]+)\s*\|\s*[^\n,]+/g, ': $1');
    return JSON.parse(sanitizedInput);
  }
}

function toSafeIdentifier(raw: string, fallback: string = "Root"): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_$\s-]+/g, " ")
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  if (!cleaned) return fallback;
  return /^[0-9]/.test(cleaned) ? `_${cleaned}` : cleaned;
}

function generateTypeScriptInterfaces(
  jsonString: string,
  rootName: string = "Root",
): string {
  try {
    const obj = parseJsonWithUnionFallback(jsonString);
    const safeRootName = toSafeIdentifier(rootName, "Root");
    let interfaces: Record<string, string[]> = {};

    function getType(val: any, arrayName: string): string {
      if (val === null) return "any | null";
      if (Array.isArray(val)) {
        if (val.length === 0) return "any[]";
        const type = getType(val[0], arrayName);
        return `${type.includes("|") ? `(${type})` : type}[]`;
      }
      if (typeof val === "object") {
        const interfaceName = toSafeIdentifier(arrayName, "Item");
        parseObject(val, interfaceName);
        return interfaceName;
      }
      return typeof val;
    }

    function parseObject(obj: Record<string, any>, name: string) {
      if (interfaces[name]) return; // avoid duplicates if possible, though simple
      let fields: string[] = [];
      for (const key in obj) {
        const type = getType(obj[key], key);
        // Check if key is valid identifier
        const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key)
          ? key
          : JSON.stringify(key);
        fields.push(`  ${safeKey}: ${type};`);
      }
      interfaces[name] = fields;
    }

    if (typeof obj !== "object" || obj === null || Array.isArray(obj)) {
      return `type ${safeRootName} = ${getType(obj, safeRootName)};`;
    }

    parseObject(obj, safeRootName);

    let output = "";
    for (const [name, fields] of Object.entries(interfaces)) {
      output += `export interface ${name} {\n${fields.join("\n")}\n}\n\n`;
    }
    return output.trim();
  } catch (error) {
    return "Invalid JSON";
  }
}

export function JsonToTsConverter() {
  const { t, i18n } = useTranslation();

  const [jsonInput, setJsonInput] = useState("");
  const [interfaceName, setInterfaceName] = useState("Root");
  const [tsOutput, setTsOutput] = useState("");

  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { lang } = useParams();
  const currentLang = lang || "en";
  useActiveToolUsage('json-to-ts', tsOutput);

  useEffect(() => {
    setError(null);
    if (!jsonInput.trim()) {
      setTsOutput("");
      return;
    }
    try {
      parseJsonWithUnionFallback(jsonInput);
      const result = generateTypeScriptInterfaces(
        jsonInput,
        interfaceName || "Root",
      );
      setTsOutput(result);
    } catch (e: any) {
      setError(e.message || "Invalid JSON format");
      setTsOutput("");
    }
  }, [jsonInput, interfaceName]);

  const handleCopy = useCallback(async () => {
    if (!tsOutput) return;
    try {
      await navigator.clipboard.writeText(tsOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text", err);
    }
  }, [tsOutput]);

  const handleClear = () => {
    setJsonInput("");
    setTsOutput("");
    setError(null);
  };

  const handleSampleData = () => {
    setInterfaceName("ApiResponse");
    setJsonInput(`{
  "status": "success",
  "data": {
    "user": {
      "id": "USR-123",
      "name": "Alex Developer",
      "email": "alex@example.com",
      "roles": ["admin", "editor"],
      "profile": {
        "avatarUrl": "https://example.com/avatar.png",
        "lastLogin": "2026-05-22T17:19:00Z"
      }
    },
    "preferences": {
      "theme": "dark",
      "notificationsEnabled": true
    }
  }
}`);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <SEO
        title={
          t("jsonTs.seoTitle") || "JSON to TypeScript Converter | DevToolz"
        }
        description={
          t("jsonTs.desc") ||
          "Convert JSON objects to TypeScript interfaces instantly."
        }
        url={`/${currentLang}/json-to-ts`}
      />

      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2 flex items-center">
          <FileCode className="mr-3 h-8 w-8 text-blue-600" />
          {t("nav.jsonTs") || "JSON to TS Converter"}
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          {t("jsonTs.desc") ||
            "Convert JSON objects to TypeScript interfaces instantly. Perfect for strongly typing your AI API responses."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 lg:h-[500px]">
        {/* Input Section */}
        <div className="flex flex-col h-full min-h-[300px] bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="bg-slate-50 dark:bg-slate-900/50 px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <div className="flex items-center space-x-3 w-full">
              <span className="font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                Input JSON
              </span>
              <input
                type="text"
                placeholder="Root Interface Name (e.g. User)"
                value={interfaceName}
                onChange={(e) => setInterfaceName(e.target.value)}
                className="flex-1 text-sm dark:bg-slate-800 border-slate-300 dark:border-slate-700 border rounded px-2 py-1 focus:outline-none focus:border-blue-500 bg-slate-50 dark:bg-black/20 focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>
          <div className="flex-1 relative">
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              className="w-full h-full p-4 resize-none focus:outline-none focus:ring-0 dark:text-slate-200 font-mono text-sm leading-relaxed bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/[0.06]"
              placeholder={
                '{\n  "id": 1,\n  "name": "DevToolz",\n  "features": ["conversion", "formatting"]\n}'
              }
              spellCheck={false}
            />
          </div>
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex justify-end">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleSampleData}
                className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors flex items-center px-2 py-1"
              >
                <Wand2 className="h-4 w-4 mr-1.5" />
                <span className="hidden sm:inline">
                  {t("common.sampleData") || "Sample Data"}
                </span>
              </button>
              <div className="h-4 w-px bg-slate-300 dark:bg-slate-600 mx-1"></div>
              <button
                onClick={handleClear}
                className="text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors flex items-center px-2 py-1"
              >
                <Trash2 className="h-4 w-4 mr-1.5" />
                <span className="hidden sm:inline">
                  {t("common.clear") || "Clear"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div className="flex flex-col h-full min-h-[300px] bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="bg-slate-50 dark:bg-slate-900/50 px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              TypeScript Interfaces
            </span>
            <button
              onClick={handleCopy}
              disabled={!tsOutput}
              className="p-1.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors disabled:opacity-50 flex items-center"
              title="Copy to clipboard"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>
          <div className="flex-1 relative bg-slate-50 dark:bg-slate-900 overflow-auto">
            {error ? (
              <div className="p-4 text-rose-500 dark:text-rose-400 font-mono text-sm leading-relaxed">
                Error: {error}
              </div>
            ) : tsOutput ? (
              <pre className="p-4 font-mono text-sm leading-relaxed text-slate-800 dark:text-slate-300 w-full">
                {tsOutput}
              </pre>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-400 font-mono text-sm">
                Generated types will appear here
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Differentiated In-Depth Guide, Scenarios, Examples, FAQs & Related Tools */}
      <ToolDetailSection toolId="json-to-ts" />
    </div>
  );
}
