import { useCallback, useEffect, useRef, useState } from 'react'
import { Camera, CameraOff, Lock, RefreshCw, Upload } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

interface FaceScannerProps {
  onCapture: (blob: Blob) => void
  onClear: () => void
}

type CameraState = 'starting' | 'ready' | 'unavailable'

export function FaceScanner({ onCapture, onClear }: FaceScannerProps) {
  const { t } = useLang()
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [cameraState, setCameraState] = useState<CameraState>('starting')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((tr) => tr.stop())
    streamRef.current = null
  }, [])

  const startCamera = useCallback(async () => {
    setCameraState('starting')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 720 } },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setCameraState('ready')
    } catch {
      setCameraState('unavailable')
    }
  }, [])

  useEffect(() => {
    if (!previewUrl) void startCamera()
    return stopCamera
  }, [previewUrl, startCamera, stopCamera])

  const takePhoto = () => {
    const video = videoRef.current
    if (!video) return
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.translate(canvas.width, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(video, 0, 0)
    canvas.toBlob(
      (blob) => {
        if (!blob) return
        stopCamera()
        setPreviewUrl(URL.createObjectURL(blob))
        onCapture(blob)
      },
      'image/jpeg',
      0.9,
    )
  }

  const handleUpload = (file: File) => {
    stopCamera()
    setPreviewUrl(URL.createObjectURL(file))
    onCapture(file)
  }

  const retake = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
    onClear()
  }

  if (previewUrl) {
    return (
      <div className="flex items-center gap-4 rounded-2xl border-2 border-brand-500 bg-brand-50 p-3">
        <img src={previewUrl} alt={t.selfie_ready} className="h-16 w-16 rounded-xl object-cover" />
        <div className="flex-1">
          <p className="font-semibold text-slate-800">{t.selfie_ready}</p>
          <p className="text-sm text-slate-500">{t.selfie_good}</p>
        </div>
        <button
          type="button"
          onClick={retake}
          aria-label={t.retake}
          className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className="h-4 w-4" /> {t.retake}
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl bg-slate-900" style={{ aspectRatio: '4/3' }}>
        <video ref={videoRef} playsInline muted className="h-full w-full -scale-x-100 object-cover" />
        {cameraState === 'starting' && (
          <p className="absolute inset-0 flex items-center justify-center text-sm text-white/80">
            {t.camera_starting}
          </p>
        )}
        {cameraState === 'unavailable' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center text-white/80">
            <CameraOff className="h-8 w-8" />
            <p className="text-sm">{t.camera_unavailable}</p>
          </div>
        )}
        {cameraState === 'ready' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[20%] inset-y-[10%] rounded-[45%] border-4 border-dashed border-white/60"
          />
        )}
      </div>

      <div className="flex gap-3">
        {cameraState === 'ready' && (
          <button
            type="button"
            onClick={takePhoto}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-brand-600 py-3.5 text-base font-bold text-white transition active:scale-[0.98] hover:bg-brand-700"
          >
            <Camera className="h-5 w-5" /> {t.take_selfie}
          </button>
        )}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 py-3.5 text-base font-semibold text-slate-700 transition active:scale-[0.98] hover:bg-slate-50 ${
            cameraState === 'ready' ? 'px-4' : 'flex-1 px-6'
          }`}
        >
          <Upload className="h-5 w-5" />
          {cameraState !== 'ready' ? t.upload_selfie : ''}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          aria-label={t.upload_selfie}
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleUpload(file)
            e.target.value = ''
          }}
        />
      </div>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
        <Lock aria-hidden="true" className="h-3.5 w-3.5" /> {t.privacy_selfie}
      </p>
    </div>
  )
}
