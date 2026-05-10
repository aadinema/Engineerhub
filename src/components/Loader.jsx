const Loader = ({ fullScreen = false }) => {
  return (
    <div
      className={`${fullScreen ? 'fixed inset-0 z-[90]' : 'w-full'} flex items-center justify-center bg-background/95 backdrop-blur-sm`}
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4 py-10">
        <div className="relative h-14 w-14">
          <span className="absolute inset-0 rounded-full border-4 border-primary/20"></span>
          <span className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></span>
        </div>
        <p className="text-sm tracking-wide text-muted-foreground uppercase">Loading...</p>
      </div>
    </div>
  )
}

export default Loader
