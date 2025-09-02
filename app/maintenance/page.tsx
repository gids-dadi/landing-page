export default function MaintenancePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      
      <h1 className="text-5xl font-bold">{process.env.NEXT_PUBLIC_MAINTENANCE_HEADER}</h1>
      <p className="mt-4 text-lg text-gray-300">
        {process.env.NEXT_PUBLIC_MAINTENANCE_MESSAGE}
      </p>
    </div>
  );
}
