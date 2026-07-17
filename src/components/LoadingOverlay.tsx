interface Props {
  text?: string;
}

function LoadingOverlay({ text = "Processing receipt with AI..." }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-sm">
      <div className="flex w-full max-w-md flex-col items-center rounded-2xl border border-slate-800 bg-slate-900 p-10 shadow-2xl">
        {/* Spinner */}

        <div className="h-16 w-16 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />

        {/* Title */}

        <h2 className="mt-8 text-3xl font-bold text-white">BillPilot AI</h2>

        {/* Description */}

        <p className="mt-3 text-center text-slate-400">{text}</p>

        {/* Progress */}

        <div className="mt-8 h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-500" />
        </div>

        <p className="mt-4 text-sm text-slate-500">
          This usually takes a few seconds...
        </p>
      </div>
    </div>
  );
}

export default LoadingOverlay;
