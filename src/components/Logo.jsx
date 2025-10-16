export function Logo() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        {/* Base logo inspired design */}
        <div className="w-12 h-12 bg-base-blue rounded-full flex items-center justify-center">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-base-blue rounded-full"></div>
          </div>
        </div>
        {/* Badge indicator */}
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
      </div>
    </div>
  )
}