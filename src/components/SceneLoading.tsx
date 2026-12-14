export default function SceneLoading({ message = "Preparing the roast" }: { message?: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <span className="h-10 w-10 animate-spin rounded-full border border-champagne/25 border-t-champagne motion-reduce:animate-none" aria-hidden="true" />
        <span className="text-xs tracking-[0.3em] text-steam">{message}</span>
      </div>
    </div>
  );
}
