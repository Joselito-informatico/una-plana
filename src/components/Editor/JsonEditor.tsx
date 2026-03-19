import Editor from '@monaco-editor/react';
import { useResumeSync } from '@hooks/useResumeSync';

export const JsonEditor = () => {
  const { jsonValue, jsonError, handleJsonChange } = useResumeSync();

  return (
    <div className="h-full w-full flex flex-col bg-[#1e1e1e]">
      {jsonError && (
        <div className="px-4 py-2 text-xs font-mono text-red-400 bg-red-950/40 border-b border-red-900/50">
          {jsonError}
        </div>
      )}
      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage="json"
          theme="vs-dark"
          value={jsonValue}
          onChange={handleJsonChange}
          options={{
            minimap:         { enabled: false },
            fontSize:        13,
            wordWrap:        'on',
            automaticLayout: true,
            formatOnPaste:   true,
            formatOnType:    true,
          }}
        />
      </div>
    </div>
  );
};
