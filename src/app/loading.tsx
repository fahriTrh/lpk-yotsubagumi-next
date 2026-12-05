export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#DAD9D0] border-t-[#2A8A24]" />
        <p className="text-sm font-medium tracking-wide text-[#5B665D]">
          Memuat&hellip;
        </p>
      </div>
    </div>
  );
}
