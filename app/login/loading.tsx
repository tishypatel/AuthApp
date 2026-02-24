export default function LoginLoading() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="p-8 bg-white rounded-lg shadow-md w-96 animate-pulse">
        {/* Title Skeleton */}
        <div className="h-8 bg-gray-200 rounded w-24 mx-auto mb-6"></div>

        {/* OAuth Buttons Skeletons */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="h-10 bg-gray-200 rounded w-full"></div>
          <div className="h-10 bg-gray-200 rounded w-full"></div>
        </div>

        {/* Divider Skeleton */}
        <div className="flex items-center justify-center mb-6">
          <div className="h-px bg-gray-200 w-full"></div>
          <div className="h-4 bg-gray-200 w-32 rounded mx-4"></div>
          <div className="h-px bg-gray-200 w-full"></div>
        </div>

        {/* Form Inputs Skeletons */}
        <div className="mb-4">
          <div className="h-4 bg-gray-200 rounded w-12 mb-1"></div>
          <div className="h-10 bg-gray-200 rounded w-full"></div>
        </div>

        <div className="mb-6">
          <div className="h-4 bg-gray-200 rounded w-20 mb-1"></div>
          <div className="h-10 bg-gray-200 rounded w-full"></div>
        </div>

        {/* Submit Button Skeleton */}
        <div className="h-10 bg-gray-200 rounded w-full"></div>
      </div>
    </div>
  );
}