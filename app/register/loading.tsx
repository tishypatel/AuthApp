export default function RegisterLoading() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <div className="p-8 bg-white rounded-xl shadow-lg w-full max-w-md animate-pulse">
        {/* Header Skeletons */}
        <div className="h-8 bg-gray-200 rounded w-48 mx-auto mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-32 mx-auto mb-8"></div>
        
        <div className="space-y-5">
          {/* Name Input Skeleton */}
          <div>
            <div className="h-4 bg-gray-200 rounded w-12 mb-1"></div>
            <div className="h-[42px] bg-gray-200 rounded-lg w-full"></div>
          </div>

          {/* Email Input Skeleton */}
          <div>
            <div className="h-4 bg-gray-200 rounded w-12 mb-1"></div>
            <div className="h-[42px] bg-gray-200 rounded-lg w-full"></div>
          </div>

          {/* Password Input Skeleton */}
          <div>
            <div className="h-4 bg-gray-200 rounded w-20 mb-1"></div>
            <div className="h-[42px] bg-gray-200 rounded-lg w-full"></div>
          </div>

          {/* Submit Button Skeleton */}
          <div className="h-[42px] bg-gray-200 rounded-lg w-full mt-2"></div>
        </div>

        {/* Footer Link Skeleton */}
        <div className="h-4 bg-gray-200 rounded w-48 mx-auto mt-6"></div>
      </div>
    </div>
  );
}