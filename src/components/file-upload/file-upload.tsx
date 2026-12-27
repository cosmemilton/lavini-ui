'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { Check, CircleX, CloudUpload, FileText, Image as Picture, X } from 'lucide-react';
import { cx } from '../../internal/cx';
import { useControllable } from '../../internal/use-controllable';
import { useFormReset } from '../../internal/use-form-reset';
import { LaviniButton } from '../button';
import { LaviniIcon } from '../icon';
import { LaviniIconBadge } from '../icon-badge';

export type LaviniFileUploadRejection = { file: File; reason: 'type' | 'size' | 'count' };
export type LaviniFileUploadStatus = { progress?: number; error?: string };

export type LaviniFileUploadProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> & {
  accept?: string;
  ariaLabel?: string;
  defaultValue?: File[];
  disabled?: boolean;
  form?: string;
  getStatus?: (file: File) => LaviniFileUploadStatus | undefined;
  hint?: ReactNode;
  label?: ReactNode;
  maxFiles?: number;
  maxSize?: number;
  multiple?: boolean;
  name?: string;
  onChange?: (files: File[]) => void;
  onReject?: (rejections: LaviniFileUploadRejection[]) => void;
  onUpload?: (files: File[]) => void;
  showPreview?: boolean;
  value?: File[];
  browseLabel?: string;
  removeLabel?: (file: File) => string;
  rejectLabel?: (rejection: LaviniFileUploadRejection) => string;
  completeLabel?: string;
};

function accepts(file: File, accept: string) {
  const patterns = accept.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  return !patterns.length || patterns.some(pattern => {
    if (pattern === '*/*') return true;
    if (pattern.startsWith('.')) return file.name.toLowerCase().endsWith(pattern);
    if (pattern.endsWith('/*')) return file.type.toLowerCase().startsWith(pattern.slice(0, -1));
    return file.type.toLowerCase() === pattern;
  });
}

function fileSize(bytes: number) {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let i = 0;
  while (bytes >= 1024 && i < units.length - 1) {
    bytes /= 1024;
    i++;
  }
  return bytes.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' ' + units[i];
}

function Preview({ file, show }: { file: File; show: boolean }) {
  const [url, setUrl] = useState('');
  const isImage = file.type.startsWith('image/');
  useEffect(() => {
    if (!show || !isImage) return;
    const source = URL.createObjectURL(file);
    setUrl(source);
    return () => URL.revokeObjectURL(source);
  }, [show, isImage, file]);

  return show && url && isImage
    ? <img className="lavini-file-upload-preview" src={url} alt="" onError={() => setUrl('')} />
    : <LaviniIconBadge aria-hidden="true" icon={isImage ? <Picture /> : <FileText />} />;
}

function FileRow({ file, show, status, remove, removeLabel, completeLabel, disabled }: {
  file: File; show: boolean; status?: LaviniFileUploadStatus; remove: () => void;
  removeLabel: string; completeLabel: string; disabled?: boolean;
}) {
  const error = status?.error;
  const progress = status?.progress == null ? null : Math.round(Math.min(100, Math.max(status.progress, 0)));
  return (
    <li className="lavini-file-upload-row" data-error={!!error || undefined}>
      <Preview file={file} show={show} />
      <div className="lavini-file-upload-info">
        <span className="lavini-file-upload-name">{file.name}</span>
        {error ? <span className="lavini-file-upload-error"><LaviniIcon><CircleX /></LaviniIcon>{error}</span> : (
          <div className="lavini-file-upload-meta">
            <span>{fileSize(file.size)}</span>
            {progress === 100 ? <span className="lavini-file-upload-done"><LaviniIcon><Check /></LaviniIcon>{completeLabel}</span> :
              progress != null && (
                <>
                  <progress value={progress} max={100} aria-label={file.name} />
                  <span aria-hidden="true">{progress}%</span>
                </>
              )}
          </div>
        )}
      </div>
      <LaviniButton icon={<X />} iconOnly size="sm" variant="ghost" shape="circle" disabled={disabled}
        aria-label={removeLabel} title={removeLabel} onClick={remove} />
    </li>
  );
}

export function LaviniFileUpload({
  accept = '', ariaLabel, defaultValue = [], disabled, form, getStatus, hint, label = 'Arraste os arquivos',
  maxFiles = Infinity, maxSize = Infinity, multiple = true, name, onChange, onReject, onUpload,
  showPreview = true, value, browseLabel = 'ou procure no dispositivo', completeLabel = 'Enviado',
  removeLabel = file => 'Remover ' + file.name, rejectLabel, className, ...props
}: LaviniFileUploadProps) {
  const [files, setFiles, resetFiles] = useControllable(value, defaultValue, onChange);
  const [rejections, setRejections] = useState<LaviniFileUploadRejection[]>([]);
  const [dragging, setDragging] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const hintId = useId();
  const limit = multiple ? maxFiles : Math.min(1, maxFiles);

  function syncFiles() {
    if (!input.current || typeof DataTransfer === 'undefined') return;
    const data = new DataTransfer();
    for (const file of files) data.items.add(file);
    input.current.files = data.files;
  }
  useEffect(syncFiles, [files, name]);
  useFormReset(picker, form, () => {
    setRejections([]);
    resetFiles();
    // O navegador limpa o FileList mesmo quando o array controlado não muda.
    if (value !== undefined || files === defaultValue) syncFiles();
  });

  function receive(incoming: FileList | null) {
    if (disabled || !incoming?.length) return;
    const retained = multiple ? files : [];
    const accepted: File[] = [];
    const rejected: LaviniFileUploadRejection[] = [];
    for (const file of incoming) {
      if (!accepts(file, accept)) rejected.push({ file, reason: 'type' });
      else if (file.size > maxSize) rejected.push({ file, reason: 'size' });
      else if (retained.length + accepted.length >= limit) rejected.push({ file, reason: 'count' });
      else accepted.push(file);
    }
    setRejections(rejected);
    if (accepted.length) {
      setFiles([...retained, ...accepted]);
      onUpload?.(accepted);
    }
    if (rejected.length) onReject?.(rejected);
  }

  function rejectionText(rejection: LaviniFileUploadRejection) {
    if (rejectLabel) return rejectLabel(rejection);
    if (rejection.reason === 'type') return 'Formato não permitido';
    if (rejection.reason === 'size') return 'Acima de ' + fileSize(maxSize);
    return limit === 1 ? 'Apenas um arquivo' : 'Limite de ' + limit + ' arquivos';
  }

  return (
    <div {...props} className={cx('lavini-file-upload', className)} data-disabled={disabled || undefined}>
      <input ref={picker} hidden type="file" disabled={disabled} multiple={multiple} accept={accept}
        onChange={event => {
          receive(event.currentTarget.files);
          event.currentTarget.value = '';
        }} />
      {name && <input ref={input} hidden type="file" multiple={multiple} name={name} form={form} disabled={disabled} />}
      <LaviniButton unstyled ref={trigger} className="lavini-file-upload-drop" disabled={disabled}
        aria-label={ariaLabel} aria-describedby={hint ? hintId : undefined}
        data-dragging={!disabled && dragging || undefined}
        onClick={() => picker.current?.click()}
        onDragOver={event => {
          event.preventDefault();
          if (disabled || !event.dataTransfer.types.includes('Files')) return;
          event.dataTransfer.dropEffect = 'copy';
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={event => {
          event.preventDefault();
          setDragging(false);
          receive(event.dataTransfer.files);
        }}>
        <LaviniIconBadge className="lavini-file-upload-icon" icon={<CloudUpload />} aria-hidden="true" />
        <span className="lavini-file-upload-call">
          <span className="lavini-file-upload-title">{label}</span>
          <span className="lavini-file-upload-link">{browseLabel}</span>
        </span>
        {hint && <span id={hintId} className="lavini-file-upload-hint">{hint}</span>}
      </LaviniButton>
      <div aria-live="polite" aria-relevant="additions removals">
        {(files.length > 0 || rejections.length > 0) && (
          <ul className="lavini-file-upload-list">
            {files.map((file, i) => (
              <FileRow key={file.name + '-' + i} file={file} show={showPreview} disabled={disabled}
                status={getStatus?.(file)} removeLabel={removeLabel(file)} completeLabel={completeLabel}
                remove={() => {
                  setFiles(files.filter((_, index) => index !== i));
                  trigger.current?.focus();
                }} />
            ))}
            {rejections.map((rejection, i) => (
              <FileRow key={'rejected-' + i} file={rejection.file} show={false} disabled={disabled}
                status={{ error: rejectionText(rejection) }} removeLabel={removeLabel(rejection.file)}
                completeLabel={completeLabel} remove={() => {
                  setRejections(rejections.filter((_, index) => index !== i));
                  trigger.current?.focus();
                }} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
