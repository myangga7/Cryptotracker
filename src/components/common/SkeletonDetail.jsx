const SkeletonDetail = () => {
  return (
    <div className="container mx-auto px-4 py-8 animate-pulse">
      {/* Back button skeleton */}
      <div className="h-6 w-24 bg-slate-800 rounded mb-6"></div>

      {/* Header skeleton */}
      <div className="bg-slate-800 rounded-lg p-6 mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-slate-700 rounded-full"></div>
          <div>
            <div className="h-8 w-48 bg-slate-700 rounded mb-2"></div>
            <div className="h-6 w-24 bg-slate-700 rounded"></div>
          </div>
        </div>

        {/* Price cards skeleton */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-slate-700 rounded-lg p-4">
              <div className="h-4 w-20 bg-slate-600 rounded mb-2"></div>
              <div className="h-6 w-32 bg-slate-600 rounded"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Chart skeleton */}
      <div className="bg-slate-800 rounded-lg p-4 h-64 mb-6">
        <div className="h-4 w-32 bg-slate-700 rounded mb-4"></div>
        <div className="h-48 w-full bg-slate-700 rounded"></div>
      </div>

      {/* Info cards skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-slate-800 rounded-lg p-4">
            <div className="h-4 w-16 bg-slate-700 rounded mb-2"></div>
            <div className="h-6 w-24 bg-slate-700 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkeletonDetail;
