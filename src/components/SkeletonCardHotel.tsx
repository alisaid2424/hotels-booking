const SkeletonCardHotel = () => {
  return (
    <div className="bg-slate-50 py-20 padding-x">
      <div className="max-w-xl mx-auto text-center space-y-3">
        <div className="h-8 w-56 mx-auto rounded bg-gray-200 animate-pulse" />
        <div className="h-4 w-full rounded bg-gray-200 animate-pulse" />
        <div className="h-4 w-3/4 mx-auto rounded bg-gray-200 animate-pulse" />
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-20">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="h-80 rounded-xl bg-gray-200 animate-pulse"
          />
        ))}
      </div>

      <div className="h-9 w-40 mx-auto my-16 rounded bg-gray-200 animate-pulse" />
    </div>
  );
};

export default SkeletonCardHotel;
