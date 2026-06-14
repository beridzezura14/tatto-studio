export default function Loading() {
  return (
    <div className="grid min-h-[calc(100vh-88px)] place-items-center bg-[#030303] px-6 text-[#f5f1ea]">
      <div className="flex flex-col items-center">
        <div className="relative grid h-32 w-32 place-items-center">
          <div className="absolute inset-0 animate-spin rounded-full border border-white/10 border-t-white/80" />
          <div className="absolute inset-5 animate-[spin_1.8s_linear_infinite_reverse] rounded-full border border-white/10 border-b-white/70" />
        </div>
        <p className="mt-8 text-xs font-black uppercase tracking-[0.45em] text-white/45">
          INK/NOIR
        </p>
      </div>
    </div>
  );
}
