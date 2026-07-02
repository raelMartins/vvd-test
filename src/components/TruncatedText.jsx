export default function TruncatedText({ text, className = '' }) {
  if (!text) return null

  return (
    <p className={`truncate ${className}`} title={text}>
      {text}
    </p>
  )
}
