export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* The animate-pulse class gives it that shimmering skeleton effect */}
      <div className="max-w-4xl mx-auto animate-pulse">
        
        {/* Skeleton Header (Matches the Welcome Bar) */}
        <header className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="flex items-center gap-4">
            {/* Avatar Skeleton */}
            <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
            
            {/* Text Skeletons */}
            <div>
              <div className="h-6 bg-gray-200 rounded w-48 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-32"></div>
            </div>
          </div>
          
          {/* Sign Out Button Skeleton */}
          <div className="w-24 h-10 bg-gray-200 rounded-lg"></div>
        </header>

        {/* Skeleton Content Area (Matches the Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Main Activity Card Skeleton */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 col-span-2 h-40 flex flex-col justify-center">
            <div className="h-5 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
          
          {/* Side Details Card Skeleton */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-40 flex flex-col justify-center">
            <div className="h-5 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
          </div>

        </div>
      </div>
    </div>
  );
}