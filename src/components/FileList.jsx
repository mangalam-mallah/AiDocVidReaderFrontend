import { useState, useEffect } from "react";
import { getFiles } from "../services/FileService";

const EXT_ICONS = {
  pdf: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ),
  docx: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  xlsx: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M10 3v18M6 3h12a3 3 0 013 3v12a3 3 0 01-3 3H6a3 3 0 01-3-3V6a3 3 0 013-3z" />
    </svg>
  ),
};

function getExt(name) {
  return name.split(".").pop().toLowerCase();
}

export default function FileList() {
  const [files, setFiles] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const data = await getFiles();
      setFiles(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-2">
        Uploaded files
      </p>

      {files.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center rounded-xl border border-dashed border-gray-200">
          <svg className="w-6 h-6 text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
          </svg>
          <p className="text-xs text-gray-400">No files yet</p>
        </div>
      ) : (
        <div className="space-y-1.5">
          {files.map((file) => {
            const ext = getExt(file.originalName);
            const isSelected = selectedId === file.id;
            return (
              <div
                key={file.id}
                onClick={() => setSelectedId(file.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border cursor-pointer transition-colors text-sm
                  ${isSelected
                    ? "border-gray-300 bg-gray-100 text-gray-900"
                    : "border-gray-100 bg-white hover:bg-gray-50 hover:border-gray-200 text-gray-700"
                  }`}
              >
                <span className="text-gray-400 shrink-0">
                  {EXT_ICONS[ext] || (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  )}
                </span>
                <span className="flex-1 truncate">{file.originalName}</span>
                <span className="text-xs uppercase font-medium bg-gray-100 border border-gray-200 text-gray-400 px-1.5 py-0.5 rounded shrink-0">
                  {ext}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}