const SkeletonCard = () => {
  return (
    <div className="bg-slate-800 rounded-lg p-4 animate-pulse">
      <div className="flex items-center space-x-4">
        {/* Circle skeleton untuk gambar */}
        <div className="w-12 h-12 bg-slate-700 rounded-full"></div>

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              {/* Text skeleton untuk nama coin */}
              <div className="h-5 w-24 bg-slate-700 rounded"></div>
              {/* Text skeleton untuk symbol */}
              <div className="h-4 w-12 bg-slate-700 rounded"></div>
            </div>
            <div className="text-right space-y-2">
              {/* Text skeleton untuk harga */}
              <div className="h-5 w-20 bg-slate-700 rounded"></div>
              {/* Text skeleton untuk persentase */}
              <div className="h-4 w-16 bg-slate-700 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
