import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ImagePlus, Loader2, Upload, X } from 'lucide-react'
import { fileToDataUrl } from '../../utils/fileToDataUrl'
import { parseTags } from '../../utils/parseTags'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export default function UploadZone({ onAddImage }) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [pendingFile, setPendingFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [title, setTitle] = useState('')
  const [tagsInput, setTagsInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function clearPending() {
    if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
    setPendingFile(null)
    setPreviewUrl(null)
    setTitle('')
    setTagsInput('')
    setIsDragging(false)
    setIsSubmitting(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  function handleFile(file) {
    if (!file || !ACCEPTED_TYPES.includes(file.type)) return

    if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl)

    const url = URL.createObjectURL(file)
    const baseName = file.name.replace(/\.[^.]+$/, '')

    setPendingFile(file)
    setPreviewUrl(url)
    setTitle(baseName)
    setTagsInput('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!pendingFile || !title.trim() || isSubmitting) return

    setIsSubmitting(true)

    try {
      const dataUrl = await fileToDataUrl(pendingFile)

      onAddImage({
        id: `upload-${crypto.randomUUID()}`,
        url: dataUrl,
        title: title.trim(),
        tags: parseTags(tagsInput),
        onCanvas: false,
      })

      clearPending()
    } catch {
      setIsSubmitting(false)
    }
  }

  function handleDrop(event) {
    event.preventDefault()
    setIsDragging(false)
    handleFile(event.dataTransfer.files[0])
  }

  return (
    <section aria-label="Upload">
      <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-neutral-400">
        <Upload className="size-3.5" strokeWidth={1.75} />
        Upload
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        className="hidden"
        onChange={(event) => handleFile(event.target.files[0])}
      />

      <AnimatePresence mode="wait">
        {!pendingFile ? (
          <motion.button
            key="dropzone"
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            onClick={() => inputRef.current?.click()}
            onDragOver={(event) => {
              event.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`interactive-btn flex w-full flex-col items-center justify-center rounded-xl border border-dashed px-4 py-8 text-center transition-colors duration-200 ${
              isDragging
                ? 'border-neutral-400 bg-neutral-100/80'
                : 'border-neutral-300 bg-neutral-50/50 hover:border-neutral-400 hover:bg-neutral-50'
            }`}
          >
            <ImagePlus
              className="mb-2.5 size-5 text-neutral-400 transition-colors duration-200"
              strokeWidth={1.5}
            />
            <p className="text-sm font-medium text-neutral-600">
              Drop an image here
            </p>
            <p className="mt-1 text-xs text-neutral-400">or click to browse</p>
          </motion.button>
        ) : (
          <motion.form
            key="upload-form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"
          >
            <div className="relative">
              <img
                src={previewUrl}
                alt="Upload preview"
                className="h-32 w-full object-cover"
              />
              <button
                type="button"
                onClick={clearPending}
                className="interactive-btn absolute right-2 top-2 rounded-full border border-neutral-200/80 bg-white/90 p-1 text-neutral-500 backdrop-blur-sm transition-colors duration-200 hover:text-neutral-800"
                aria-label="Cancel upload"
              >
                <X className="size-3.5" strokeWidth={2} />
              </button>
            </div>

            <div className="space-y-3 p-4">
              <div>
                <label
                  htmlFor="upload-title"
                  className="mb-1 block text-xs font-medium text-neutral-500"
                >
                  Title
                </label>
                <input
                  id="upload-title"
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Give your image a name"
                  required
                  className="input-field px-3 py-2"
                />
              </div>

              <div>
                <label
                  htmlFor="upload-tags"
                  className="mb-1 block text-xs font-medium text-neutral-500"
                >
                  Tags
                </label>
                <input
                  id="upload-tags"
                  type="text"
                  value={tagsInput}
                  onChange={(event) => setTagsInput(event.target.value)}
                  placeholder="e.g. minimal, nature, mood"
                  className="input-field px-3 py-2"
                />
                <p className="mt-1 text-[11px] text-neutral-400">
                  Comma-separated
                </p>
              </div>

              <button
                type="submit"
                disabled={!title.trim() || isSubmitting}
                className="interactive-btn flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-900 py-2 text-sm font-medium text-white transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" strokeWidth={2} />
                    Saving…
                  </>
                ) : (
                  'Add to library'
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  )
}
