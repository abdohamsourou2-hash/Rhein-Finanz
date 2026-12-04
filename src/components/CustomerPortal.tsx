import React, { useRef, useState } from 'react';
import {
  FileText,
  Upload,
  ShieldCheck,
  CheckCircle2,
  X,
  ArrowLeft,
  AlertCircle,
  Loader2,
  Phone,
  Plus,
  Link2,
  Check,
} from 'lucide-react';
import { ActiveModal } from '../types';

interface CustomerPortalProps {
  onNavigateHome: () => void;
  onOpenModal: (modal: ActiveModal) => void;
}

type DocumentCategoryId =
  | 'personalausweis'
  | 'gehaltsabrechnungen'
  | 'kontoauszuege'
  | 'weitere_unterlagen';

interface DocumentCategory {
  id: DocumentCategoryId;
  title: string;
  subtitle: string;
  filePrefix: string;
}

const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  {
    id: 'personalausweis',
    title: 'Personalausweis',
    subtitle: 'PDF, JPG oder PNG',
    filePrefix: 'Personalausweis',
  },
  {
    id: 'gehaltsabrechnungen',
    title: 'Gehaltsabrechnungen',
    subtitle: 'PDF, JPG oder PNG',
    filePrefix: 'Gehaltsabrechnungen',
  },
  {
    id: 'kontoauszuege',
    title: 'Kontoauszüge',
    subtitle: 'PDF, JPG oder PNG',
    filePrefix: 'Kontoauszuege',
  },
  {
    id: 'weitere_unterlagen',
    title: 'Weitere Unterlagen',
    subtitle: 'PDF, JPG oder PNG',
    filePrefix: 'Weitere_Unterlagen',
  },
];

const ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];
const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_TOTAL_BYTES = 25 * 1024 * 1024; // 25 MB total limit per upload

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2).replace('.', ',')} MB`;
}

function isValidFile(file: File): boolean {
  const lowerName = file.name.toLowerCase();
  const hasAllowedExtension = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasAllowedMime = file.type === '' || ALLOWED_MIME_TYPES.includes(file.type);
  return hasAllowedExtension && hasAllowedMime;
}

export default function CustomerPortal({
  onNavigateHome,
  onOpenModal,
}: CustomerPortalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [filesByCategory, setFilesByCategory] = useState<Record<DocumentCategoryId, File[]>>({
    personalausweis: [],
    gehaltsabrechnungen: [],
    kontoauszuege: [],
    weitere_unterlagen: [],
  });
  const [dragOverCategory, setDragOverCategory] = useState<DocumentCategoryId | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    totalFiles: number;
  } | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyPortalLink = async () => {
    const shareUrl = `${window.location.origin}/#/kundenportal`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2500);
  };

  const fileInputRefs = useRef<Record<DocumentCategoryId, HTMLInputElement | null>>({
    personalausweis: null,
    gehaltsabrechnungen: null,
    kontoauszuege: null,
    weitere_unterlagen: null,
  });

  const allFiles: { category: DocumentCategory; file: File }[] = DOCUMENT_CATEGORIES.flatMap(
    (category) => filesByCategory[category.id].map((file) => ({ category, file }))
  );

  const totalFileCount = allFiles.length;
  const totalBytes = allFiles.reduce((sum, item) => sum + item.file.size, 0);
  const isOverSizeLimit = totalBytes > MAX_TOTAL_BYTES;

  const addFilesToCategory = (categoryId: DocumentCategoryId, incomingFiles: FileList | File[]) => {
    setErrorMessage(null);
    const fileArray = Array.from(incomingFiles);
    const validFiles: File[] = [];
    const invalidNames: string[] = [];

    for (const file of fileArray) {
      if (isValidFile(file)) {
        validFiles.push(file);
      } else {
        invalidNames.push(file.name);
      }
    }

    if (invalidNames.length > 0) {
      setErrorMessage(
        `Nicht unterstütztes Dateiformat (${invalidNames.join(', ')}). Bitte laden Sie ausschließlich PDF-, JPG- oder PNG-Dateien hoch.`
      );
    }

    if (validFiles.length === 0) return;

    setFilesByCategory((prev) => {
      const existing = prev[categoryId];
      const deduped = validFiles.filter(
        (vf) => !existing.some((ef) => ef.name === vf.name && ef.size === vf.size)
      );
      return {
        ...prev,
        [categoryId]: [...existing, ...deduped],
      };
    });
  };

  const handleFileChange = (
    categoryId: DocumentCategoryId,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files && event.target.files.length > 0) {
      addFilesToCategory(categoryId, event.target.files);
    }
    // Allow re-selecting the same file if removed and added again
    event.target.value = '';
  };

  const handleRemoveFile = (categoryId: DocumentCategoryId, fileIndex: number) => {
    setErrorMessage(null);
    setFilesByCategory((prev) => ({
      ...prev,
      [categoryId]: prev[categoryId].filter((_, idx) => idx !== fileIndex),
    }));
  };

  const handleDragOver = (categoryId: DocumentCategoryId, event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (dragOverCategory !== categoryId) {
      setDragOverCategory(categoryId);
    }
  };

  const handleDragLeave = (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setDragOverCategory(null);
  };

  const handleDrop = (categoryId: DocumentCategoryId, event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setDragOverCategory(null);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      addFilesToCategory(categoryId, event.dataTransfer.files);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setErrorMessage('Bitte geben Sie Ihren Vor- und Nachnamen ein.');
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Bitte geben Sie eine gültige E-Mail-Adresse ein.');
      return;
    }

    if (totalFileCount === 0) {
      setErrorMessage('Bitte hinterlegen Sie mindestens eine Datei in den oben genannten Kategorien.');
      return;
    }

    if (isOverSizeLimit) {
      setErrorMessage(
        `Die Gesamtgröße Ihrer Dateien (${formatFileSize(totalBytes)}) überschreitet das Limit von 25 MB pro Übermittlung. Bitte senden Sie größere Unterlagen in zwei Schritten.`
      );
      return;
    }

    if (!privacyAccepted) {
      setErrorMessage('Bitte bestätigen Sie die Datenschutzhinweise, um Ihre Unterlagen zu übermitteln.');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('_subject', `Kundenportal Unterlagen: ${trimmedName} – Rhein-Finanz`);
      formData.append('_replyto', trimmedEmail);
      formData.append('_captcha', 'false');
      formData.append('_template', 'table');
      formData.append('Name', trimmedName);
      formData.append('Email', trimmedEmail);
      formData.append('Anzahl_Dateien', `${totalFileCount} Datei(en) (${formatFileSize(totalBytes)})`);
      formData.append('Datenschutz_Zustimmung', 'Ja, zur Kenntnis genommen');

      // Structured category overview for quick review in inbox
      DOCUMENT_CATEGORIES.forEach((cat) => {
        const catFiles = filesByCategory[cat.id];
        formData.append(
          cat.title,
          catFiles.length > 0 ? catFiles.map((f) => f.name).join(', ') : 'Keine Datei hochgeladen'
        );
      });

      // Attach every file with a unique field key & category-prefixed filename so all arrive as real attachments
      DOCUMENT_CATEGORIES.forEach((cat) => {
        filesByCategory[cat.id].forEach((file, index) => {
          const safeFilename = `${cat.filePrefix}_${file.name}`;
          formData.append(`${cat.filePrefix}_${index + 1}`, file, safeFilename);
        });
      });

      const response = await fetch('/api/kundenportal/upload', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || 'Die Übermittlung konnte momentan nicht abgeschlossen werden.'
        );
      }

      setSubmittedSummary({ name: trimmedName, totalFiles: totalFileCount });
      setIsSubmitted(true);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Verbindungsfehler bei der Übermittlung.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForMoreUploads = () => {
    setFilesByCategory({
      personalausweis: [],
      gehaltsabrechnungen: [],
      kontoauszuege: [],
      weitere_unterlagen: [],
    });
    setIsSubmitted(false);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#1E2229] flex flex-col">
      {/* Subtle Top Utility Strip (keeps portal card clean and focused) */}
      <div className="w-full max-w-[600px] mx-auto px-4 pt-5 pb-2 flex items-center justify-between text-xs font-medium text-[#5C6575]">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1.5 text-[#1E2229]/75 hover:text-[#1E2229] transition-colors cursor-pointer py-1.5"
        >
          <ArrowLeft className="w-4 h-4 text-[#B89524]" />
          <span>Zur Startseite</span>
        </button>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handleCopyPortalLink}
            className="inline-flex items-center gap-1.5 text-[#1E2229]/80 hover:text-[#1E2229] transition-colors cursor-pointer py-1.5"
            title="Direkten Link zum Kundenportal kopieren"
          >
            {linkCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">Link kopiert</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5 text-[#B89524]" />
                <span>Link kopieren</span>
              </>
            )}
          </button>

          <span aria-hidden="true" className="text-[#D4D0C5]">
            ·
          </span>

          <a
            href="tel:022258305776"
            className="inline-flex items-center gap-1.5 text-[#1E2229]/75 hover:text-[#1E2229] transition-colors py-1.5 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#B89524]" />
            <span>02225 8305776</span>
          </a>
        </div>
      </div>

      {/* Main Centered Portal Card (Matching mobile & web reference format) */}
      <main className="grow flex items-start sm:items-center justify-center px-3.5 sm:px-6 pt-2 pb-10 sm:py-8">
        <div className="w-full max-w-[540px] bg-white rounded-[28px] border border-[#E8E4DA] shadow-[0_10px_40px_rgba(30,34,41,0.05)] px-5 py-8 sm:px-10 sm:py-10">
          {/* Gold-White Emblem Logo Header */}
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center mb-5 bg-white shadow-[0_4px_20px_rgba(196,163,35,0.16)] ring-1 ring-[#E9DFC0]">
              <img
                src="/logo.svg"
                alt="Rhein-Finanz Emblem"
                className="w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <h1
              className="text-[22px] sm:text-[26px] font-bold tracking-tight text-[#1E2229] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              Willkommen in Ihrem Kundenportal
            </h1>
            <p className="mt-1.5 text-sm sm:text-[15px] text-[#5C6575] font-normal">
              Ihre Finanzierung. Einfach und digital.
            </p>
          </div>

          {/* Signature Golden Hairline Divider */}
          <div className="my-6 sm:my-7 h-[1.5px] w-full bg-gradient-to-r from-[#D4B650]/30 via-[#C4A323]/80 to-[#D4B650]/30" />

          {isSubmitted && submittedSummary ? (
            <div className="py-4 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#FAF6E8] border border-[#E6D69C] text-[#B89524] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1E2229] tracking-tight">
                  Unterlagen erfolgreich übermittelt
                </h2>
                <p className="text-sm text-[#5C6575] leading-relaxed max-w-md mx-auto">
                  Vielen Dank, <strong className="text-[#1E2229]">{submittedSummary.name}</strong>.
                  Wir haben Ihre{' '}
                  <strong className="text-[#1E2229] tabular-nums">
                    {submittedSummary.totalFiles}{' '}
                    {submittedSummary.totalFiles === 1 ? 'Datei' : 'Dateien'}
                  </strong>{' '}
                  sicher an <strong className="text-[#1E2229]">info@rheinfinanz.com</strong>{' '}
                  weitergeleitet. Herr Hamo Hussein prüft Ihre Finanzierungsunterlagen zeitnah und
                  meldet sich persönlich bei Ihnen.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetForMoreUploads}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm text-white bg-[#C4A323] hover:bg-[#B3921B] transition-colors cursor-pointer"
                >
                  Weitere Unterlagen nachreichen
                </button>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm text-[#1E2229] bg-[#F7F6F2] hover:bg-[#EFECE4] border border-[#E5E1D6] transition-colors cursor-pointer"
                >
                  Zurück zur Website
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} encType="multipart/form-data" noValidate className="space-y-6">
              {/* Section 1: Persönliche Angaben */}
              <div className="space-y-4">
                <h2 className="text-[17px] sm:text-lg font-bold text-[#1E2229] tracking-tight">
                  Persönliche Angaben
                </h2>

                <div>
                  <label
                    htmlFor="portal-fullname"
                    className="block text-sm font-medium text-[#2C323C] mb-1.5"
                  >
                    Vor- und Nachname
                  </label>
                  <input
                    id="portal-fullname"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Bitte Namen eingeben"
                    className="w-full px-4 py-3 rounded-xl border border-[#E2E0D9] bg-white text-base sm:text-[15px] text-[#1E2229] placeholder:text-[#989EA8] focus:outline-hidden focus:border-[#C4A323] focus:ring-2 focus:ring-[#C4A323]/20 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="portal-email"
                    className="block text-sm font-medium text-[#2C323C] mb-1.5"
                  >
                    E-Mail-Adresse
                  </label>
                  <input
                    id="portal-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Bitte E-Mail-Adresse eingeben"
                    className="w-full px-4 py-3 rounded-xl border border-[#E2E0D9] bg-white text-base sm:text-[15px] text-[#1E2229] placeholder:text-[#989EA8] focus:outline-hidden focus:border-[#C4A323] focus:ring-2 focus:ring-[#C4A323]/20 transition-all"
                  />
                </div>
              </div>

              {/* Section 2: Ihre Finanzierungsunterlagen */}
              <div className="space-y-3.5 pt-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-[17px] sm:text-lg font-bold text-[#1E2229] tracking-tight">
                    Ihre Finanzierungsunterlagen
                  </h2>
                  {totalFileCount > 0 && (
                    <span
                      className={`text-xs font-medium tabular-nums ${
                        isOverSizeLimit ? 'text-red-600' : 'text-[#5C6575]'
                      }`}
                    >
                      {totalFileCount} {totalFileCount === 1 ? 'Datei' : 'Dateien'} ·{' '}
                      {formatFileSize(totalBytes)} / 25 MB
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  {DOCUMENT_CATEGORIES.map((category) => {
                    const attachedFiles = filesByCategory[category.id];
                    const hasFiles = attachedFiles.length > 0;
                    const isDraggedOver = dragOverCategory === category.id;

                    return (
                      <div
                        key={category.id}
                        onDragOver={(e) => handleDragOver(category.id, e)}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(category.id, e)}
                        className={`rounded-2xl border transition-all duration-150 ${
                          isDraggedOver
                            ? 'border-[#C4A323] bg-[#FCF9EE]'
                            : hasFiles
                            ? 'border-[#C4A323]/60 bg-[#FFFEFA]'
                            : 'border-[#E6E3DC] bg-white hover:border-[#D3B95F]'
                        }`}
                      >
                        {/* Hidden Multi-File Input */}
                        <input
                          ref={(el) => {
                            fileInputRefs.current[category.id] = el;
                          }}
                          id={`upload-${category.id}`}
                          type="file"
                          multiple
                          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                          onChange={(e) => handleFileChange(category.id, e)}
                          className="sr-only"
                        />

                        {/* Main Clickable Row (Matches exact screenshot layout) */}
                        <button
                          type="button"
                          onClick={() => fileInputRefs.current[category.id]?.click()}
                          className="w-full px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3.5 text-left cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C4A323] rounded-2xl"
                          aria-label={`${category.title} hochladen (${category.subtitle})`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-[#B89524]">
                              <FileText className="w-5 h-5 stroke-[1.8]" />
                            </div>
                            <div className="min-w-0">
                              <span className="block text-[15px] sm:text-base font-semibold text-[#1E2229] leading-snug truncate">
                                {category.title}
                              </span>
                              <span className="block text-xs sm:text-[13px] text-[#6B7280] mt-0.5">
                                {hasFiles
                                  ? `${attachedFiles.length} ${
                                      attachedFiles.length === 1 ? 'Datei' : 'Dateien'
                                    } hinterlegt · Weitere hinzufügen`
                                  : category.subtitle}
                              </span>
                            </div>
                          </div>

                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              hasFiles
                                ? 'bg-[#C4A323] text-white'
                                : 'bg-[#FAF6E8] text-[#B89524]'
                            }`}
                          >
                            {hasFiles ? (
                              <Plus className="w-5 h-5 stroke-[2.2]" />
                            ) : (
                              <Upload className="w-[18px] h-[18px] stroke-[2]" />
                            )}
                          </div>
                        </button>

                        {/* Attached Files List inside the Category Row */}
                        {hasFiles && (
                          <div className="px-4 pb-3.5 sm:px-5 sm:pb-4 pt-0 space-y-1.5">
                            <div className="h-px bg-[#EFECE3] mb-2.5" />
                            {attachedFiles.map((file, idx) => (
                              <div
                                key={`${file.name}-${file.size}-${idx}`}
                                className="flex items-center justify-between gap-2.5 py-1.5 px-3 rounded-lg bg-[#F8F7F3] text-xs"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B89524] shrink-0" />
                                  <span className="font-medium text-[#1E2229] truncate">
                                    {file.name}
                                  </span>
                                  <span className="text-[#6B7280] shrink-0 tabular-nums">
                                    ({formatFileSize(file.size)})
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveFile(category.id, idx)}
                                  className="p-1 text-[#6B7280] hover:text-red-600 rounded-md transition-colors cursor-pointer shrink-0"
                                  aria-label={`${file.name} entfernen`}
                                  title="Datei entfernen"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Validation / Submission Error Feedback */}
              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Datenschutz Checkbox */}
              <div className="flex items-start gap-3 pt-1">
                <input
                  id="portal-privacy"
                  type="checkbox"
                  checked={privacyAccepted}
                  onChange={(e) => {
                    setPrivacyAccepted(e.target.checked);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  required
                  className="mt-0.5 w-4 h-4 rounded-sm border-gray-300 text-[#C4A323] focus:ring-[#C4A323] accent-[#C4A323] cursor-pointer shrink-0"
                />
                <label
                  htmlFor="portal-privacy"
                  className="text-sm text-[#2C323C] leading-snug cursor-pointer select-none"
                >
                  Ich habe die{' '}
                  <button
                    type="button"
                    onClick={() => onOpenModal('datenschutz')}
                    className="underline decoration-[#C4A323] underline-offset-2 font-medium text-[#1E2229] hover:text-[#B89524] transition-colors cursor-pointer"
                  >
                    Datenschutzhinweise
                  </button>{' '}
                  zur Kenntnis genommen.
                </label>
              </div>

              {/* Primary Submit Button */}
              <div className="space-y-3.5 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 sm:py-4 px-6 rounded-xl font-semibold text-base text-white bg-[#C5A235] hover:bg-[#B39128] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-[0_4px_14px_rgba(197,162,53,0.28)] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Unterlagen werden übermittelt...</span>
                    </>
                  ) : (
                    <span>Unterlagen übermitteln</span>
                  )}
                </button>

                {/* Trust Line: Diskret · Persönlich · Vertraulich */}
                <div className="flex items-center justify-center gap-2 text-xs sm:text-[13px] text-[#5C6575]">
                  <ShieldCheck className="w-4 h-4 text-[#B89524] shrink-0" />
                  <span>Diskret</span>
                  <span aria-hidden="true">·</span>
                  <span>Persönlich</span>
                  <span aria-hidden="true">·</span>
                  <span>Vertraulich</span>
                </div>
              </div>
            </form>
          )}

          {/* Bottom Card Hairline & Rhein-Finanz Legal Footer */}
          <div className="mt-7 pt-6 border-t border-[#ECE9E1] text-center space-y-2.5">
            <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#5C6575]">
              RHEIN-FINANZ <span className="mx-1 text-[#C4A323]">|</span> Ihr Finanzpartner
            </p>
            <div className="flex items-center justify-center gap-4 text-xs text-[#6B7280]">
              <button
                type="button"
                onClick={() => onOpenModal('impressum')}
                className="hover:text-[#1E2229] underline-offset-4 hover:underline transition-colors cursor-pointer"
              >
                Impressum
              </button>
              <span aria-hidden="true" className="text-[#D4D0C5]">
                ·
              </span>
              <button
                type="button"
                onClick={() => onOpenModal('datenschutz')}
                className="hover:text-[#1E2229] underline-offset-4 hover:underline transition-colors cursor-pointer"
              >
                Datenschutz
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
