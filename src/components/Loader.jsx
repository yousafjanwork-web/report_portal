export default function Loader({ fullPage = false, text = "Loading data..." }) {
  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        <SpinnerCard text={text} />
      </div>
    );
  }

  // If not fullPage, just show inline inside the component
  return (
    <div className="flex items-center justify-center py-16">
      <SpinnerCard text={text} />
    </div>
  );
}

// The actual spinner UI — separated so both modes share the same design
function SpinnerCard({ text }) {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Outer ring — the spinning circle */}
      {/* animate-spin = Tailwind class that rotates element 360deg continuously */}
      <div className="relative w-16 h-16">
        {/* Background circle — always visible, gray */}
        <div className="absolute inset-0 rounded-full border-4 border-slate-200" />

        <div
          className="absolute inset-0 rounded-full border-4 border-transparent
                        border-t-blue-600 animate-spin"
        />

        {/* Z logo in the center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-blue-600 font-bold text-lg">Z</span>
        </div>
      </div>

      {/* Text below spinner */}
      <div className="text-center">
        <p className="text-slate-700 font-medium text-sm">{text}</p>
        {/* Animated dots to show "something is happening" */}
        <p className="text-slate-400 text-xs mt-1 flex items-center justify-center gap-1">
          <span
            className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </p>
      </div>
    </div>
  );
}
