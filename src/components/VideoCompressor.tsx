import React, { useState, useRef, useEffect } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL, fetchFile } from '@ffmpeg/util';
import { 
  Upload, 
  FileVideo, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  RefreshCw, 
  Settings2,
  Zap,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/utils';

type CompressionQuality = 'high' | 'medium' | 'max';

interface FileInfo {
  name: string;
  size: number;
  type: string;
  url: string;
}

export default function VideoCompressor() {
  const [ffmpeg, setFfmpeg] = useState<FFmpeg | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);
  const [quality, setQuality] = useState<CompressionQuality>('medium');
  const [isCompressing, setIsCompressing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ url: string; size: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadingRef = useRef(false);

  useEffect(() => {
    if (!loadingRef.current) {
      loadFFmpeg();
    }
  }, []);

  const loadFFmpeg = async () => {
    if (isLoaded || loadingRef.current) return;
    
    try {
      loadingRef.current = true;
      const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm';
      const ffmpegInstance = new FFmpeg();
      
      ffmpegInstance.on('log', ({ message }) => {
        console.log(message);
      });

      ffmpegInstance.on('progress', ({ progress }) => {
        setProgress(Math.round(progress * 100));
      });

      await ffmpegInstance.load({
        coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
        wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
      });

      setFfmpeg(ffmpegInstance);
      setIsLoaded(true);
      loadingRef.current = false;
    } catch (err) {
      console.error('Falha ao carregar FFmpeg:', err);
      setError('Não foi possível carregar o processador de vídeo. Verifique sua conexão e tente novamente.');
      loadingRef.current = false;
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (!['video/mp4', 'video/quicktime', 'video/webm'].includes(selectedFile.type)) {
        setError('Por favor, selecione um arquivo MP4, MOV ou WEBM.');
        return;
      }
      processSelectedFile(selectedFile);
    }
  };

  const processSelectedFile = (selectedFile: File) => {
    setFile(selectedFile);
    setFileInfo({
      name: selectedFile.name,
      size: selectedFile.size,
      type: selectedFile.type,
      url: URL.createObjectURL(selectedFile)
    });
    setResult(null);
    setError(null);
    setProgress(0);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const compressVideo = async () => {
    if (!ffmpeg || !file) return;

    try {
      setIsCompressing(true);
      setProgress(0);
      setError(null);

      const inputName = 'input.' + file.name.split('.').pop();
      const outputName = 'output.mp4';

      await ffmpeg.writeFile(inputName, await fetchFile(file));

      // Configurações de qualidade baseadas no CRF (Constant Rate Factor)
      // Menor CRF = Melhor qualidade, arquivo maior.
      // 18-28 é o range comum. 18 é visualmente lossless.
      let crf = '28';
      let preset = 'medium';

      if (quality === 'high') {
        crf = '23';
        preset = 'slow';
      } else if (quality === 'max') {
        crf = '32';
        preset = 'veryfast';
      }

      await ffmpeg.exec([
        '-i', inputName,
        '-vcodec', 'libx264',
        '-crf', crf,
        '-preset', preset,
        '-acodec', 'aac',
        '-b:a', '128k',
        outputName
      ]);

      const data = await ffmpeg.readFile(outputName);
      const blob = new Blob([data], { type: 'video/mp4' });
      const url = URL.createObjectURL(blob);

      setResult({
        url,
        size: blob.size
      });
      setIsCompressing(false);
    } catch (err) {
      console.error('Erro na compressão:', err);
      setError('Ocorreu um erro durante a compressão do vídeo.');
      setIsCompressing(false);
    }
  };

  const reset = () => {
    setFile(null);
    setFileInfo(null);
    setResult(null);
    setProgress(0);
    setError(null);
  };

  const calculateSavings = () => {
    if (!fileInfo || !result) return '0%';
    const savings = ((fileInfo.size - result.size) / fileInfo.size) * 100;
    return savings.toFixed(1) + '%';
  };

  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
        <RefreshCw className="w-12 h-12 text-blue-500 animate-spin mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">Preparando o compactador...</h3>
        <p className="text-gray-400 max-w-sm">
          Estamos carregando as ferramentas necessárias para processar o vídeo localmente no seu navegador.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-12" id="compressor">
      <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl p-6 lg:p-10 shadow-2xl">
        {!fileInfo ? (
          <div 
            className="group relative cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              const droppedFile = e.dataTransfer.files?.[0];
              if (droppedFile) processSelectedFile(droppedFile);
            }}
          >
            <div className="border-2 border-dashed border-zinc-700 group-hover:border-blue-500/50 transition-colors rounded-2xl p-12 lg:p-20 text-center bg-zinc-800/30">
              <div className="bg-blue-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Upload className="w-10 h-10 text-blue-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Arraste seu vídeo aqui</h3>
              <p className="text-gray-400 mb-6">Ou clique para selecionar um arquivo</p>
              <div className="flex flex-wrap justify-center gap-3 text-xs text-gray-500 font-medium uppercase tracking-wider">
                <span className="px-3 py-1 bg-zinc-800 rounded-full">MP4</span>
                <span className="px-3 py-1 bg-zinc-800 rounded-full">MOV</span>
                <span className="px-3 py-1 bg-zinc-800 rounded-full">WEBM</span>
              </div>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="video/mp4,video/quicktime,video/webm" 
              className="hidden" 
            />
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Original Preview & Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-zinc-400 mb-2">
                  <FileVideo className="w-5 h-5 text-blue-500" />
                  <span className="font-semibold text-white">Vídeo Original</span>
                </div>
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-zinc-800">
                  <video src={fileInfo.url} controls className="w-full h-full object-contain" />
                </div>
                <div className="p-4 bg-zinc-800/50 rounded-xl space-y-2 border border-zinc-700/50">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Nome:</span>
                    <span className="text-zinc-200 truncate max-w-[150px] font-medium">{fileInfo.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Tamanho Atual:</span>
                    <span className="text-blue-400 font-bold">{formatSize(fileInfo.size)}</span>
                  </div>
                </div>
              </div>

              {/* Settings or Result */}
              <div className="space-y-4">
                {!result ? (
                  <>
                    <div className="flex items-center gap-2 text-zinc-400 mb-2">
                      <Settings2 className="w-5 h-5 text-blue-500" />
                      <span className="font-semibold text-white">Opções de Compactação</span>
                    </div>
                    <div className="space-y-4">
                      <QualityOption 
                        id="high"
                        icon={<Zap className="w-5 h-5" />}
                        title="Alta Qualidade"
                        description="Mantém o máximo de detalhes."
                        active={quality === 'high'}
                        onClick={() => setQuality('high')}
                      />
                      <QualityOption 
                        id="medium"
                        icon={<RefreshCw className="w-5 h-5" />}
                        title="Equilibrado (Recomendado)"
                        description="Ótimo balanço entre tamanho e qualidade."
                        active={quality === 'medium'}
                        onClick={() => setQuality('medium')}
                      />
                      <QualityOption 
                        id="max"
                        icon={<Smartphone className="w-5 h-5" />}
                        title="Máxima Compressão"
                        description="Ideal para compartilhamento rápido."
                        active={quality === 'max'}
                        onClick={() => setQuality('max')}
                      />
                    </div>
                    
                    <button 
                      onClick={compressVideo}
                      disabled={isCompressing}
                      className={cn(
                        "w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20",
                        isCompressing 
                          ? "bg-zinc-800 text-zinc-500 cursor-not-allowed" 
                          : "bg-blue-600 hover:bg-blue-500 text-white active:scale-[0.98]"
                      )}
                    >
                      {isCompressing ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          Compactando... {progress}%
                        </>
                      ) : (
                        <>Compactar Agora</>
                      )}
                    </button>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-zinc-400 mb-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className="font-semibold text-white">Resultado Final</span>
                    </div>
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-green-500/30">
                      <video src={result.url} controls className="w-full h-full object-contain" />
                      <div className="absolute top-4 right-4 bg-green-500 py-1 px-3 rounded-full text-xs font-bold text-white shadow-lg">
                        -{calculateSavings()}
                      </div>
                    </div>
                    <div className="p-4 bg-zinc-800/50 rounded-xl space-y-2 border border-zinc-700/50">
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-400">Novo Tamanho:</span>
                        <span className="text-green-400 font-bold">{formatSize(result.size)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-400">Economia:</span>
                        <span className="text-green-400 font-bold">{calculateSavings()}</span>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <a 
                        href={result.url} 
                        download={`compactado_${fileInfo.name}`}
                        className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/20 active:scale-[0.98]"
                      >
                        <Download className="w-5 h-5" /> Baixar Vídeo
                      </a>
                      <button 
                        onClick={reset}
                        className="bg-zinc-800 hover:bg-zinc-700 text-white p-4 rounded-xl transition-all active:scale-[0.98]"
                        title="Compactar outro"
                      >
                        <RefreshCw className="w-5 h-5" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {isCompressing && (
              <div className="space-y-3">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-zinc-400">Processando vídeo...</span>
                  <span className="text-blue-500">{progress}%</span>
                </div>
                <div className="h-3 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                  />
                </div>
                <p className="text-xs text-zinc-500 italic text-center">
                  Dica: Este processo usa o poder do seu navegador. Mantenha a aba aberta.
                </p>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <div className="pt-6 border-t border-zinc-800 flex items-center justify-center gap-4 text-zinc-500 text-xs text-center">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>Seu vídeo é processado localmente. Nenhum arquivo é enviado para nossos servidores.</span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function QualityOption({ id, icon, title, description, active, onClick }: { 
  id: string; 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  active: boolean; 
  onClick: () => void 
}) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-start gap-4 p-4 rounded-xl border transition-all text-left group",
        active 
          ? "bg-blue-600/10 border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.1)]" 
          : "bg-zinc-800/30 border-zinc-700 hover:border-zinc-500"
      )}
    >
      <div className={cn(
        "p-2 rounded-lg transition-colors shrink-0",
        active ? "bg-blue-500 text-white" : "bg-zinc-700 text-zinc-400 group-hover:text-zinc-200"
      )}>
        {icon}
      </div>
      <div>
        <h4 className={cn(
          "font-bold text-sm",
          active ? "text-white" : "text-zinc-300 group-hover:text-white"
        )}>{title}</h4>
        <p className="text-xs text-zinc-500 mt-0.5">{description}</p>
      </div>
    </button>
  );
}
