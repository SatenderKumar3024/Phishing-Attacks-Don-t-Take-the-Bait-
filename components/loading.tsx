export default function Loading() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center">
      <div className="w-16 h-16 border-4 border-t-purple-600 border-r-transparent border-b-blue-600 border-l-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-lg text-glow-purple">Loading phishing awareness...</p>
    </div>
  )
}
