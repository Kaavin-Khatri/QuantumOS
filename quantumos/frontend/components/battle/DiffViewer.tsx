import React, { useState } from "react";
import ReactDiffViewer, { DiffMethod } from "react-diff-viewer-continued";

interface FileContent {
  path: string;
  content: string;
}

interface DiffViewerProps {
  files: FileContent[];
}

export function DiffViewer({ files }: DiffViewerProps) {
  const [activeFile, setActiveFile] = useState(files[0]?.path || "");

  if (!files || files.length === 0) return null;

  const currentFile = files.find((f) => f.path === activeFile);

  return (
    <div className="bg-[#0A0D14] border border-white/10 rounded-xl overflow-hidden mb-8 shadow-2xl">
      {/* File Tabs */}
      <div className="flex bg-[#111827] text-xs font-mono border-b border-white/10 overflow-x-auto">
        {files.map((file) => {
          const isActive = activeFile === file.path;
          return (
            <button
              key={file.path}
              onClick={() => setActiveFile(file.path)}
              className={`px-4 py-3 border-r border-white/10 transition-colors ${
                isActive 
                  ? "bg-[#0A0D14] text-blue-400 border-t-2 border-t-blue-500" 
                  : "text-gray-400 hover:bg-white/5 border-t-2 border-t-transparent"
              }`}
            >
              {file.path}
            </button>
          );
        })}
      </div>
      
      <div className="bg-[#0A0D14]">
        <div className="px-4 py-2 bg-[#0D1117] border-b border-white/5 font-mono text-xs text-gray-500">
          {currentFile?.path}
        </div>
        <div className="overflow-auto max-h-[600px] text-sm">
          <ReactDiffViewer
            oldValue=""
            newValue={currentFile?.content || ""}
            splitView={false}
            compareMethod={DiffMethod.WORDS}
            useDarkTheme={true}
            hideLineNumbers={false}
            styles={{
              variables: {
                dark: {
                  diffViewerBackground: "#0A0D14",
                  diffViewerTitleBackground: "#111827",
                  addedBackground: "rgba(16, 185, 129, 0.1)",
                  addedColor: "#34d399",
                  removedBackground: "rgba(239, 68, 68, 0.1)",
                  removedColor: "#f87171",
                  wordAddedBackground: "rgba(16, 185, 129, 0.2)",
                  wordRemovedBackground: "rgba(239, 68, 68, 0.2)",
                  addedGutterBackground: "rgba(16, 185, 129, 0.05)",
                  removedGutterBackground: "rgba(239, 68, 68, 0.05)",
                  gutterBackground: "#0D1117",
                  gutterBackgroundDark: "#0D1117",
                  highlightBackground: "#111827",
                  highlightGutterBackground: "#111827",
                  codeFoldGutterBackground: "#111827",
                  codeFoldBackground: "#0D1117",
                  emptyLineBackground: "#0A0D14",
                  gutterColor: "#4B5563",
                  addedGutterColor: "#10B981",
                  removedGutterColor: "#EF4444",
                }
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
