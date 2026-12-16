
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  Upload,
  Trash2,
  FileSpreadsheet,
  File as FileIcon,
  Eye,
  ShieldCheck,
} from "lucide-react";

type DocumentItem = {
  id: number;
  name: string;
  size: string;
  type: string;
  file: File;
};

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [preview, setPreview] = useState<string[][]>([]);
  const [previewName, setPreviewName] = useState("");
  const [message, setMessage] = useState("");

  const uploadFiles = (files: FileList | null) => {
    if (!files) return;

    const accepted = Array.from(files).filter((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();
      return ["csv", "pdf", "xlsx", "xls"].includes(extension || "");
    });

    if (accepted.length === 0) {
      setMessage("Please upload CSV, PDF or Excel files.");
      return;
    }

    const newDocuments = accepted.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      type: file.name.split(".").pop()?.toUpperCase() || "FILE",
      file,
    }));

    setDocuments((previous) => [...previous, ...newDocuments]);
    setMessage(`${accepted.length} document(s) added to this session.`);
  };

  const removeDocument = (id: number) => {
    setDocuments((previous) => previous.filter((item) => item.id !== id));

    if (documents.find((item) => item.id === id)?.name === previewName) {
      setPreview([]);
      setPreviewName("");
    }
  };

  const openPreview = async (document: DocumentItem) => {
    const extension = document.name.split(".").pop()?.toLowerCase();

    if (extension !== "csv") {
      setMessage(
        "Preview is currently available for CSV files only. PDF and Excel extraction will be added in a later phase."
      );
      return;
    }

    try {
      const text = await document.file.text();

      const rows = text
        .split(/\r?\n/)
        .filter((line) => line.trim())
        .slice(0, 51)
        .map((line) =>
          line.split(",").map((cell) =>
            cell.trim().replace(/^"|"$/g, "")
          )
        );

      setPreview(rows);
      setPreviewName(document.name);
      setMessage("CSV preview loaded. Showing up to 50 data rows.");
    } catch {
      setMessage("Unable to read this file.");
    }
  };

  const getIcon = (type: string) => {
    if (type === "CSV" || type === "XLSX" || type === "XLS") {
      return FileSpreadsheet;
    }
    return FileIcon;
  };

  return (
    <main className="min-h-screen bg-[#07111f] px-5 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm text-cyan-400">
            <FileText size={18} /> EQUITRA X / DOCUMENT INTELLIGENCE
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">
            Financial Document Centre
          </h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Organize company financial statements, annual reports and supporting
            investment documents in one workspace.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-200">
          Session-based demo: selected files remain available in this browser
          session only. They are not yet uploaded to a secure server or database.
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <section className="space-y-6">
            <div className="rounded-2xl border border-dashed border-cyan-400/40 bg-[#101d30] p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10">
                <Upload size={30} className="text-cyan-400" />
              </div>

              <h2 className="text-xl font-bold">Upload Financial Documents</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                Select annual reports, financial statements or spreadsheet data.
              </p>

              <label className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-[#07111f] transition hover:bg-cyan-400">
                <Upload size={18} />
                Choose Files
                <input
                  type="file"
                  multiple
                  accept=".csv,.pdf,.xlsx,.xls"
                  className="hidden"
                  onChange={(e) => {
                    uploadFiles(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>

              <p className="mt-4 text-xs text-slate-500">
                Supported formats: CSV, PDF, XLSX and XLS
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">Document Library</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    {documents.length} documents in this session
                  </p>
                </div>
                <FileText className="text-cyan-400" size={23} />
              </div>

              {documents.length === 0 ? (
                <div className="rounded-xl border border-white/5 bg-[#07111f] py-12 text-center">
                  <FileText className="mx-auto mb-3 text-slate-600" size={32} />
                  <p className="text-sm text-slate-400">
                    No documents uploaded yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {documents.map((document) => {
                    const Icon = getIcon(document.type);

                    return (
                      <div
                        key={document.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#07111f] p-4"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="rounded-xl bg-cyan-400/10 p-3">
                            <Icon size={22} className="text-cyan-400" />
                          </div>
                          <div className="min-w-0">
                            <p className="break-all text-sm font-semibold">
                              {document.name}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {document.type} · {document.size}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openPreview(document)}
                            className="rounded-lg border border-white/10 p-2 text-cyan-300 hover:bg-white/5"
                            aria-label="Preview document"
                          >
                            <Eye size={17} />
                          </button>
                          <button
                            onClick={() => removeDocument(document.id)}
                            className="rounded-lg border border-white/10 p-2 text-red-400 hover:bg-red-400/10"
                            aria-label="Remove document"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {preview.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
                <div className="mb-5">
                  <h2 className="text-lg font-bold">CSV Data Preview</h2>
                  <p className="mt-1 break-all text-xs text-slate-400">
                    {previewName}
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[500px] text-left text-sm">
                    <tbody>
                      {preview.map((row, rowIndex) => (
                        <tr
                          key={rowIndex}
                          className="border-b border-white/5"
                        >
                          {row.map((cell, cellIndex) => {
                            const Cell = rowIndex === 0 ? "th" : "td";

                            return (
                              <Cell
                                key={cellIndex}
                                className={`px-3 py-3 ${
                                  rowIndex === 0
                                    ? "font-semibold text-cyan-300"
                                    : "text-slate-300"
                                }`}
                              >
                                {cell}
                              </Cell>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
              <h2 className="mb-5 font-semibold">Document Workflow</h2>

              <div className="space-y-5">
                {[
                  ["01", "Upload", "Add company reports and statements."],
                  ["02", "Review", "Preview available spreadsheet data."],
                  ["03", "Extract", "Automated financial data extraction will be added."],
                  ["04", "Analyze", "Connect extracted figures to financial analysis."],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-xs font-bold text-cyan-300">
                      {number}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold">{title}</h3>
                      <p className="mt-1 text-xs leading-5 text-slate-400">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#101d30] p-6">
              <ShieldCheck className="mb-3 text-emerald-400" size={25} />
              <h3 className="font-semibold">Data Protection</h3>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                Secure authentication, encrypted document storage, access
                permissions and audit logs will be implemented before
                production use.
              </p>
            </div>
          </aside>
        </div>

        {message && (
          <div className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4 text-sm text-cyan-200">
            {message}
          </div>
        )}
      </div>
    </main>
  );
}
