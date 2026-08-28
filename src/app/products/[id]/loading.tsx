export default function Loading() {
  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="aspect-square bg-gray-200 rounded-lg animate-pulse" />
        <div className="space-y-4 py-4">
          <div className="h-8 bg-gray-200 rounded animate-pulse w-3/4" />
          <div className="h-6 bg-gray-200 rounded animate-pulse w-1/4" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-full" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6" />
          <div className="h-12 bg-gray-200 rounded animate-pulse w-1/2 mt-6" />
        </div>
      </div>
    </div>
  );
}
