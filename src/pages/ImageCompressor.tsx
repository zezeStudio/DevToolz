import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Image as ImageIcon, Settings2, Trash2, ArrowRight, Info, HelpCircle, Lightbulb, AlertTriangle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { ToolDetailSection } from '../components/ToolDetailSection';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { incrementToolUsage } from '../lib/toolUsage';

export function ImageCompressor() {
  const { t, i18n } = useTranslation();
  const { lang } = useParams();
  const currentLang = lang || 'en';

  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>('');
  const [compressedUrl, setCompressedUrl] = useState<string>('');
  const [quality, setQuality] = useState<number>(80);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);
  const [outputExt, setOutputExt] = useState<'webp' | 'png' | 'jpg'>('webp');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const formatBytes = (bytes: number, decimals = 2) => {
    if (!+bytes) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg(t('imageCompressor.invalidFile') || 'Please select a valid image file (JPEG, PNG, or WebP).');
      return;
    }

    setErrorMsg(null);
    if (originalUrl) {
      URL.revokeObjectURL(originalUrl);
    }
    setOriginalFile(file);
    setOriginalSize(file.size);
    
    const url = URL.createObjectURL(file);
    setOriginalUrl(url);
  };

  const compressImage = (isCancelled: () => boolean = () => false) => {
    if (!originalUrl || !canvasRef.current || !originalFile) return;

    const img = new Image();
    img.src = originalUrl;
    img.onerror = () => {
      if (isCancelled()) return;
      setCompressedUrl(null);
      setCompressedSize(0);
      setErrorMsg(t('imageCompressor.errorInvalid') || 'Failed to decode the selected image file.');
    };
    img.onload = () => {
      if (isCancelled() || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = img.width;
      canvas.height = img.height;
      
      const isPng = originalFile.type === 'image/png';
      
      if (isPng) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } else {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      let mimeType = 'image/webp';
      let ext: 'webp' | 'png' | 'jpg' = 'webp';
      if (isPng && quality === 100) {
        mimeType = 'image/png';
        ext = 'png';
      } else if (originalFile.type === 'image/jpeg') {
        mimeType = 'image/jpeg';
        ext = 'jpg';
      }

      const actualQuality = quality / 100;
      const dataUrl = canvas.toDataURL(mimeType, actualQuality);
      if (isCancelled()) return;
      const resolvedExt = dataUrl.startsWith('data:image/png')
        ? 'png'
        : dataUrl.startsWith('data:image/jpeg')
          ? 'jpg'
          : ext;
      
      setOutputExt(resolvedExt);
      setCompressedUrl(dataUrl);
      incrementToolUsage('image-compressor', { minIntervalMs: 800 });
      
      const base64str = dataUrl.split(',')[1];
      const decoded = atob(base64str);
      setCompressedSize(decoded.length);
    };
  };

  useEffect(() => {
    let cancelled = false;
    if (originalUrl) {
      compressImage(() => cancelled);
    }
    return () => {
      cancelled = true;
    };
  }, [originalUrl, quality]);

  useEffect(() => {
    return () => {
      if (originalUrl) {
        URL.revokeObjectURL(originalUrl);
      }
    };
  }, [originalUrl]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleClear = () => {
    if (originalUrl) {
      URL.revokeObjectURL(originalUrl);
    }
    setOriginalFile(null);
    setOriginalUrl('');
    setCompressedUrl('');
    setOriginalSize(0);
    setCompressedSize(0);
    setOutputExt('webp');
    setErrorMsg(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const reductionPercentage = originalSize > 0 
    ? Math.round(((originalSize - compressedSize) / originalSize) * 100) 
    : 0;

  return (
    <div className="max-w-5xl mx-auto">
      <SEO 
        title={t('imageCompressor.seoTitle')}
        description={t('imageCompressor.desc')}
        url={`/${currentLang}/image-compressor`}
      />

      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">{t('imageCompressor.title')}</h1>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400">{t('imageCompressor.desc')}</p>
      </div>

      {errorMsg && (
        <div role="alert" className="mb-6 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-3 text-sm text-red-700 dark:text-red-300 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-xs font-semibold underline hover:no-underline shrink-0"
          >
            {t('common.close') || 'Dismiss'}
          </button>
        </div>
      )}

      {!originalFile && (
        <div 
          className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer mb-8 ${
            isDragging 
              ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' 
              : 'border-slate-300 dark:border-slate-800 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={(e) => e.target.files && handleFile(e.target.files[0])} 
            accept="image/*" 
            className="hidden bg-slate-50 dark:bg-black/20 focus:ring-2 focus:ring-emerald-500/50 border border-slate-200 dark:border-white/[0.06]" 
          />
          <div className="bg-white dark:bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-slate-100 dark:border-slate-800">
            <Upload className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{t('imageCompressor.upload')}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t('imageCompressor.dropzone')}</p>
        </div>
      )}
      
      <div className={`space-y-6 transition-all duration-300 ${!originalFile ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
          {/* Controls */}
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 p-4 md:p-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1 w-full">
                <div className="flex items-center justify-between mb-2">
                  <label className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-300">
                    <Settings2 className="w-4 h-4 mr-2" />
                    {t('imageCompressor.quality')}: {quality}%
                  </label>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="100" 
                  value={quality} 
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-emerald-600 bg-slate-50 dark:bg-black/20 focus:ring-2 focus:ring-emerald-500/50 border border-slate-200 dark:border-white/[0.06]"
                />
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-2">
                  <span>Smaller File</span>
                  <span>Better Quality</span>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={handleClear}
                  className="flex items-center justify-center px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-transparent rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  {t('common.clear') || 'Clear'}
                </button>
                <a
                  href={compressedUrl || undefined}
                  aria-disabled={!compressedUrl}
                  onClick={(e) => {
                    if (!compressedUrl) e.preventDefault();
                  }}
                  download={originalFile ? `compressed_${originalFile.name.replace(/\.[^/.]+$/, "")}.${outputExt}` : `compressed_image.${outputExt}`}
                  className={`flex items-center justify-center px-4 py-2 bg-emerald-600 border border-transparent rounded-lg text-sm font-medium text-white transition-colors shadow-sm ${
                    compressedUrl ? 'hover:bg-emerald-700' : 'opacity-50 pointer-events-none cursor-not-allowed'
                  }`}
                >
                  <Download className="h-4 w-4 mr-2" />
                  {t('imageCompressor.download')}
                </a>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold mb-1">{t('imageCompressor.original')} {t('imageCompressor.size')}</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{formatBytes(originalSize)}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold mb-1">{t('imageCompressor.compressed')} {t('imageCompressor.size')}</p>
                <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{formatBytes(compressedSize)}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                <Download className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold mb-1">{t('imageCompressor.reduction')}</p>
                <p className={`text-xl font-bold ${reductionPercentage > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {reductionPercentage > 0 ? '-' : '+'}{Math.abs(reductionPercentage)}%
                </p>
              </div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${reductionPercentage > 0 ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
                <ArrowRight className={`w-5 h-5 ${reductionPercentage > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`} />
              </div>
            </div>
          </div>

          {/* Image Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
              <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-3 text-center">
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{t('imageCompressor.original')}</span>
              </div>
              <div className="p-4 flex-1 flex items-center justify-center bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZTVlN2ViIj48L3JlY3Q+CjxyZWN0IHg9IjQiIHk9IjQiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNlNWU3ZWIiPjwvcmVjdD4KPC9zdmc+')] dark:bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMzc0MTUxIj48L3JlY3Q+CjxyZWN0IHg9IjQiIHk9IjQiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMzNzQxNTEiPjwvcmVjdD4KPC9zdmc+')]">
                {originalUrl ? (
                  <img src={originalUrl} alt="Original" className="max-w-full max-h-[400px] object-contain shadow-md" referrerPolicy="no-referrer" />
                ) : (
                  <div className="flex items-center justify-center h-full w-full opacity-20">
                    <ImageIcon className="w-12 h-12 text-slate-500 dark:text-slate-400" />
                  </div>
                )}
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
              <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-3 text-center">
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{t('imageCompressor.compressed')}</span>
              </div>
              <div className="p-4 flex-1 flex items-center justify-center bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZTVlN2ViIj48L3JlY3Q+CjxyZWN0IHg9IjQiIHk9IjQiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNlNWU3ZWIiPjwvcmVjdD4KPC9zdmc+')] dark:bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMzc0MTUxIj48L3JlY3Q+CjxyZWN0IHg9IjQiIHk9IjQiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMzNzQxNTEiPjwvcmVjdD4KPC9zdmc+')]">
                {compressedUrl ? (
                  <img src={compressedUrl} alt="Compressed" className="max-w-full max-h-[400px] object-contain shadow-md" referrerPolicy="no-referrer" />
                ) : (
                  <div className="flex items-center justify-center h-full w-full">
                    {originalFile ? (
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
                    ) : (
                      <div className="opacity-20"><ImageIcon className="w-12 h-12 text-slate-500 dark:text-slate-400" /></div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      {/* Hidden canvas for processing */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Differentiated In-Depth Guide, Scenarios, Examples, FAQs & Related Tools */}
      <ToolDetailSection toolId="image-compressor" />
    </div>
  );
}
