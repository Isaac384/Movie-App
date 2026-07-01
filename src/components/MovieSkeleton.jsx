export default function MovieSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="bg-gray-700 h-72 rounded"></div>

      <div className="mt-2">
        <div className="bg-gray-700 h-4 rounded"></div>
        <div className="bg-gray-700 h-4 rounded mt-2 w-1/2"></div>
      </div>
    </div>
  );
}