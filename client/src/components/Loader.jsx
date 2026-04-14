const Loader = ({ label = "Loading..." }) => (
  <div className="flex min-h-[200px] items-center justify-center">
    <div className="rounded-full border-4 border-brand-100 border-t-brand-500 p-6 animate-spin" />
    <span className="ml-4 text-sm font-medium text-slate-600">{label}</span>
  </div>
);

export default Loader;
