import Mark from "./Mark";

export default function Background() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-parchment">
      <div
        className="absolute -top-1/3 right-[-10%] h-[60rem] w-[60rem] animate-drift rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(177,116,31,0.22), rgba(177,116,31,0) 70%)",
        }}
      />
      <div
        className="absolute bottom-[-20%] left-[-10%] h-[48rem] w-[48rem] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(91,106,76,0.16), rgba(91,106,76,0) 70%)",
        }}
      />
      <Mark className="absolute -right-24 top-24 h-[34rem] w-[34rem] text-ink opacity-[0.05]" />
      <div className="noise-overlay absolute inset-0 opacity-60 mix-blend-overlay" />
    </div>
  );
}
