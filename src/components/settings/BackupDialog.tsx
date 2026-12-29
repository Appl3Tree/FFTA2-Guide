import React from "react";
import {
    AlertTriangle,
    CheckCircle2,
    Download,
    FileJson,
    GitMerge,
    RefreshCw,
    Upload,
    X,
} from "lucide-react";
import {
    MAX_BACKUP_BYTES,
    buildProgressBackup,
    parseProgressBackup,
    type Ffta2ProgressBackup,
} from "../../lib/progressBackup";
import { useProgress } from "../ProgressContext";

interface PendingBackupImport {
    backup: Ffta2ProgressBackup;
    fileName: string;
    importedCheckedCount: number;
    session: number;
    openEpoch: number;
}

const BACKUP_FILENAME = "ffta2_progress_backup.json";

function countCheckedItems(map: Record<string, boolean>): number {
    let total = 0;
    for (const value of Object.values(map)) {
        if (value) total += 1;
    }
    return total;
}

function countMergedCheckedItems(
    current: Record<string, boolean>,
    imported: Record<string, boolean>,
): number {
    const keys = new Set<string>();
    for (const [key, value] of Object.entries(current)) {
        if (value) keys.add(key);
    }
    for (const [key, value] of Object.entries(imported)) {
        if (value) keys.add(key);
    }
    return keys.size;
}

function formatBackupTimestamp(isoValue: string): string | null {
    const parsed = Date.parse(isoValue);
    if (Number.isNaN(parsed)) return null;
    try {
        return new Date(parsed).toLocaleString();
    } catch {
        return null;
    }
}

export function BackupDialog({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}): JSX.Element | null {
    const {
        checked,
        preferences,
        preferenceUpdatedAt,
        user,
        progressSession,
        getProgressSession,
        replaceAllProgress,
        mergeImportedProgress,
    } = useProgress();

    const dialogRef = React.useRef<HTMLDialogElement>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const openEpochRef = React.useRef(0);
    const selectionSeqRef = React.useRef(0);

    const [pendingImport, setPendingImport] =
        React.useState<PendingBackupImport | null>(null);
    const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
    const [statusMessage, setStatusMessage] = React.useState<string | null>(
        null,
    );
    const [readingFile, setReadingFile] = React.useState(false);

    const resetTransientState = React.useCallback(() => {
        selectionSeqRef.current += 1;
        setPendingImport(null);
        setErrorMessage(null);
        setStatusMessage(null);
        setReadingFile(false);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }, []);

    React.useEffect(() => {
        openEpochRef.current += 1;
        resetTransientState();

        if (!open) return;

        const previouslyFocused = document.activeElement as HTMLElement | null;
        const dialog = dialogRef.current;
        document.body.classList.add("ffta2-modal-open");

        if (dialog && !dialog.open) {
            if (typeof dialog.showModal === "function") {
                dialog.showModal();
            } else {
                dialog.setAttribute("open", "");
            }
        }

        const focusFrame = window.requestAnimationFrame(() => {
            dialog?.querySelector<HTMLElement>("button:not([disabled])")?.focus();
        });

        return () => {
            window.cancelAnimationFrame(focusFrame);
            document.body.classList.remove("ffta2-modal-open");
            openEpochRef.current += 1;
            if (dialog?.open) {
                if (typeof dialog.close === "function") {
                    dialog.close();
                } else {
                    dialog.removeAttribute("open");
                }
            }
            previouslyFocused?.focus();
        };
    }, [open, resetTransientState]);

    React.useEffect(() => {
        if (!open || !pendingImport) return;
        if (pendingImport.session === progressSession) return;
        setPendingImport(null);
        setErrorMessage(
            "Your account session changed. Choose the backup file again before importing.",
        );
    }, [open, pendingImport, progressSession]);

    if (!open) return null;

    const currentCheckedCount = countCheckedItems(checked);
    const mergedCheckedCount = pendingImport
        ? countMergedCheckedItems(checked, pendingImport.backup.checked)
        : 0;
    const exportedAtLabel = pendingImport
        ? formatBackupTimestamp(pendingImport.backup.exportedAt)
        : null;

    const handleDialogKeyDown = (
        event: React.KeyboardEvent<HTMLDialogElement>,
    ) => {
        if (event.key === "Escape") {
            event.preventDefault();
            onClose();
            return;
        }

        if (event.key !== "Tab" || !dialogRef.current) return;
        const focusable = Array.from(
            dialogRef.current.querySelectorAll<HTMLElement>(
                'button:not([disabled]), input:not([disabled]):not([type="file"]), [href], [tabindex]:not([tabindex="-1"])',
            ),
        );
        if (focusable.length === 0) return;

        const first = focusable[0]!;
        const last = focusable[focusable.length - 1]!;
        if (!dialogRef.current.contains(document.activeElement)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    };

    const handleExport = () => {
        setErrorMessage(null);
        setStatusMessage(null);
        try {
            const backup = buildProgressBackup(
                checked,
                preferences,
                preferenceUpdatedAt,
            );
            const serialized = JSON.stringify(backup, null, 2);
            const blob = new Blob([serialized], {
                type: "application/json",
            });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = BACKUP_FILENAME;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);

            const exportedCount = countCheckedItems(backup.checked);
            setStatusMessage(
                `Exported ${BACKUP_FILENAME} (${exportedCount} checked ${exportedCount === 1 ? "item" : "items"}).`,
            );
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to export Clan Ledger backup.",
            );
        }
    };

    const handleFileSelected = async (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;

        const openEpoch = openEpochRef.current;
        const selectionSeq = ++selectionSeqRef.current;
        const sessionAtSelect = getProgressSession();

        setErrorMessage(null);
        setStatusMessage(null);
        setPendingImport(null);

        if (file.size > MAX_BACKUP_BYTES) {
            setErrorMessage(
                "Backup file exceeds the 1 MiB size limit. Choose a smaller FFTA2 backup file.",
            );
            return;
        }

        setReadingFile(true);
        try {
            const rawText = await file.text();
            if (
                openEpochRef.current !== openEpoch ||
                selectionSeqRef.current !== selectionSeq
            ) {
                return;
            }

            if (getProgressSession() !== sessionAtSelect) {
                setErrorMessage(
                    "Your account session changed while reading the backup file. Choose the file again to import.",
                );
                return;
            }

            const parsed = parseProgressBackup(rawText);
            if (
                openEpochRef.current !== openEpoch ||
                selectionSeqRef.current !== selectionSeq
            ) {
                return;
            }

            setPendingImport({
                backup: parsed,
                fileName: file.name,
                importedCheckedCount: countCheckedItems(parsed.checked),
                session: sessionAtSelect,
                openEpoch,
            });
        } catch (error) {
            if (
                openEpochRef.current !== openEpoch ||
                selectionSeqRef.current !== selectionSeq
            ) {
                return;
            }
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to read this backup file.",
            );
        } finally {
            if (
                openEpochRef.current === openEpoch &&
                selectionSeqRef.current === selectionSeq
            ) {
                setReadingFile(false);
            }
        }
    };

    const handleConfirmImport = (mode: "replace" | "merge") => {
        if (!pendingImport) return;

        if (
            pendingImport.openEpoch !== openEpochRef.current ||
            getProgressSession() !== pendingImport.session
        ) {
            setPendingImport(null);
            setErrorMessage(
                "Your account session changed before confirming. Choose the backup file again to import.",
            );
            return;
        }

        setErrorMessage(null);
        try {
            const { backup, importedCheckedCount } = pendingImport;
            if (mode === "replace") {
                replaceAllProgress(
                    backup.checked,
                    backup.preferences,
                    backup.preferenceUpdatedAt,
                );
                setStatusMessage(
                    `Progress replaced from backup (${importedCheckedCount} checked ${importedCheckedCount === 1 ? "item" : "items"}).`,
                );
            } else {
                const nextMergedCount = countMergedCheckedItems(
                    checked,
                    backup.checked,
                );
                mergeImportedProgress(
                    backup.checked,
                    backup.preferences,
                    backup.preferenceUpdatedAt,
                );
                setStatusMessage(
                    `Backup merged into your progress (${nextMergedCount} total checked ${nextMergedCount === 1 ? "item" : "items"}).`,
                );
            }
            setPendingImport(null);
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to apply backup progress.",
            );
        }
    };

    const handleCancelImport = () => {
        selectionSeqRef.current += 1;
        setPendingImport(null);
        setErrorMessage(null);
    };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="backup-dialog-title"
            aria-describedby="backup-dialog-description"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === dialogRef.current) {
                    onClose();
                }
            }}
            onKeyDown={handleDialogKeyDown}
            className="fixed inset-0 z-50 m-0 hidden h-dvh max-h-none w-screen max-w-none overscroll-contain items-end justify-center bg-transparent p-0 text-inherit backdrop:bg-stone-950/60 backdrop:backdrop-blur-sm open:flex sm:items-center sm:p-4 dark:backdrop:bg-black/75"
        >
            <div className="relative flex max-h-[calc(100dvh-0.75rem)] w-full max-w-xl flex-col overflow-hidden rounded-t-lg border border-stone-300 bg-[#fffdf8] text-stone-900 shadow-2xl sm:max-h-[90dvh] sm:rounded-lg dark:border-zinc-700 dark:bg-[#141824] dark:text-zinc-100">
                <header className="flex items-start justify-between gap-4 border-b border-stone-200 bg-[#faf5ea] px-4 py-4 sm:px-5 dark:border-zinc-800 dark:bg-[#181e2e]">
                    <div>
                        <h2
                            id="backup-dialog-title"
                            className="text-lg font-semibold text-stone-950 dark:text-zinc-50"
                        >
                            Clan Ledger Backup
                        </h2>
                        <p
                            id="backup-dialog-description"
                            className="mt-1 text-sm leading-relaxed text-stone-600 dark:text-zinc-300"
                        >
                            Export your checklist progress and guide preferences
                            as a JSON file, or restore from a saved backup.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close Clan Ledger backup"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-stone-600 transition-colors hover:bg-stone-200/80 hover:text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-sky-300"
                    >
                        <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                </header>

                <div className="space-y-5 overflow-y-auto px-4 py-4 sm:px-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-stone-200 bg-[#f6f1e7] px-3.5 py-2.5 text-xs text-stone-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300">
                        <span>
                            Current ledger:{" "}
                            <strong className="font-semibold tabular-nums text-stone-950 dark:text-zinc-50">
                                {currentCheckedCount.toLocaleString("en-US")}
                            </strong>{" "}
                            checked {currentCheckedCount === 1 ? "item" : "items"}
                        </span>
                        <span className="text-stone-600 dark:text-zinc-400">
                            {user
                                ? `Cloud sync active${user.email ? ` (${user.email})` : ""}`
                                : "Stored locally on this device"}
                        </span>
                    </div>

                    {errorMessage ? (
                        <div
                            role="alert"
                            className="flex items-start gap-2.5 rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-3 text-sm text-rose-900 dark:border-rose-700/70 dark:bg-rose-950/50 dark:text-rose-100"
                        >
                            <AlertTriangle
                                aria-hidden="true"
                                className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300"
                            />
                            <span>{errorMessage}</span>
                        </div>
                    ) : null}

                    {statusMessage ? (
                        <div
                            role="status"
                            className="flex items-start gap-2.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-3 text-sm text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100"
                        >
                            <CheckCircle2
                                aria-hidden="true"
                                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300"
                            />
                            <span>{statusMessage}</span>
                        </div>
                    ) : null}

                    <section
                        aria-labelledby="backup-export-heading"
                        className="rounded-lg border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                    >
                        <h3
                            id="backup-export-heading"
                            className="text-sm font-semibold text-stone-950 dark:text-zinc-50"
                        >
                            Export Backup
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                            Saves a portable{" "}
                            <span className="font-mono text-stone-800 dark:text-zinc-200">
                                {BACKUP_FILENAME}
                            </span>{" "}
                            snapshot with all completed entries and saved panel
                            settings.
                        </p>
                        <div className="mt-3">
                            <button
                                type="button"
                                onClick={handleExport}
                                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-emerald-700 bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:border-emerald-500/80 dark:bg-emerald-600 dark:hover:bg-emerald-500 dark:focus-visible:ring-emerald-300"
                            >
                                <Download
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />
                                <span>Export Backup</span>
                            </button>
                        </div>
                    </section>

                    <section
                        aria-labelledby="backup-import-heading"
                        className="rounded-lg border border-stone-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/60"
                    >
                        <h3
                            id="backup-import-heading"
                            className="text-sm font-semibold text-stone-950 dark:text-zinc-50"
                        >
                            Import Backup
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                            Select a previously exported FFTA2 backup JSON file
                            (up to 1 MiB) to preview counts before replacing or
                            merging your progress.
                        </p>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="application/json,.json"
                            onChange={handleFileSelected}
                            className="hidden"
                            aria-label="Choose FFTA2 progress backup JSON file"
                        />

                        <div className="mt-3">
                            <button
                                type="button"
                                disabled={readingFile}
                                onClick={() => fileInputRef.current?.click()}
                                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-stone-300 bg-[#faf5ea] px-4 py-2 text-sm font-semibold text-stone-900 transition-colors hover:border-stone-400 hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-800 dark:focus-visible:ring-sky-300"
                            >
                                <Upload
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />
                                <span>
                                    {readingFile
                                        ? "Reading backup..."
                                        : pendingImport
                                          ? "Choose Different Backup"
                                          : "Import Backup"}
                                </span>
                            </button>
                        </div>

                        {pendingImport ? (
                            <div className="mt-4 space-y-3 rounded-lg border border-amber-400/80 bg-amber-50/70 p-3.5 dark:border-amber-600/60 dark:bg-amber-950/30">
                                <div className="flex items-start gap-2">
                                    <FileJson
                                        aria-hidden="true"
                                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-800 dark:text-amber-300"
                                    />
                                    <div className="min-w-0 text-xs">
                                        <p className="truncate font-semibold text-stone-950 dark:text-zinc-50">
                                            {pendingImport.fileName}
                                        </p>
                                        {exportedAtLabel ? (
                                            <p className="mt-0.5 text-stone-600 dark:text-zinc-400">
                                                Exported {exportedAtLabel}
                                            </p>
                                        ) : null}
                                    </div>
                                </div>

                                <dl className="grid grid-cols-3 gap-2 rounded-md border border-stone-200 bg-[#fffdf8] p-2.5 text-center text-xs dark:border-zinc-800 dark:bg-zinc-950/80">
                                    <div>
                                        <dt className="text-stone-600 dark:text-zinc-400">
                                            Current
                                        </dt>
                                        <dd className="mt-0.5 text-base font-semibold tabular-nums text-stone-950 dark:text-zinc-50">
                                            {currentCheckedCount.toLocaleString(
                                                "en-US",
                                            )}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-stone-600 dark:text-zinc-400">
                                            Backup
                                        </dt>
                                        <dd className="mt-0.5 text-base font-semibold tabular-nums text-amber-900 dark:text-amber-200">
                                            {pendingImport.importedCheckedCount.toLocaleString(
                                                "en-US",
                                            )}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-stone-600 dark:text-zinc-400">
                                            If merged
                                        </dt>
                                        <dd className="mt-0.5 text-base font-semibold tabular-nums text-emerald-800 dark:text-emerald-200">
                                            {mergedCheckedCount.toLocaleString(
                                                "en-US",
                                            )}
                                        </dd>
                                    </div>
                                </dl>

                                {user ? (
                                    <p className="flex items-start gap-2 rounded-md border border-amber-500/60 bg-amber-100/80 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-500/50 dark:bg-amber-950/60 dark:text-amber-100">
                                        <AlertTriangle
                                            aria-hidden="true"
                                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-800 dark:text-amber-300"
                                        />
                                        <span>
                                            You are signed in. Confirming this
                                            import will sync the updated
                                            progress to your cloud save.
                                        </span>
                                    </p>
                                ) : null}

                                <div className="flex flex-wrap gap-2 pt-1">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleConfirmImport("replace")
                                        }
                                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md border border-rose-700 bg-rose-700 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:border-rose-500/80 dark:bg-rose-700 dark:hover:bg-rose-600 dark:focus-visible:ring-rose-300"
                                    >
                                        <RefreshCw
                                            aria-hidden="true"
                                            className="h-3.5 w-3.5"
                                        />
                                        <span>Replace Progress</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleConfirmImport("merge")
                                        }
                                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md border border-indigo-700 bg-indigo-700 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-indigo-500/80 dark:bg-indigo-600 dark:hover:bg-indigo-500 dark:focus-visible:ring-indigo-300"
                                    >
                                        <GitMerge
                                            aria-hidden="true"
                                            className="h-3.5 w-3.5"
                                        />
                                        <span>Merge Progress</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCancelImport}
                                        className="inline-flex min-h-11 items-center justify-center rounded-md border border-stone-300 bg-[#fffdf8] px-3 py-2 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-sky-300"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : null}
                    </section>
                </div>
            </div>
        </dialog>
    );
}
