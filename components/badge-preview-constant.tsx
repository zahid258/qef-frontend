const BadgePreviewConstant = () => {
  return (
    <div className="flex h-[85vh] w-96 flex-col items-center justify-center space-y-4 rounded-lg bg-gray-800 p-6 text-center text-white">
      {/* Role/Category Buttons */}
      <div className="flex space-x-2">
        <button className="rounded-md bg-gray-400 px-4 py-2 text-black">
          SER
        </button>
        <button className="rounded-md bg-teal-500 px-4 py-2 text-black">
          IT
        </button>
        <button className="rounded-md bg-green-500 px-4 py-2 text-black">
          CR
        </button>
      </div>

      {/* Profile Image with ID and Badge */}
      <div className="relative">
        <img
          src="https://via.placeholder.com/150"
          alt="Profile"
          className="h-40 w-32 rounded-lg object-cover"
        />
        <div className="mt-2 flex w-full justify-between text-xs text-gray-400">
          <span>ID: 0123456789</span>
          <span>BADGE #8</span>
        </div>
      </div>

      {/* User Details */}
      <div className="space-y-1">
        <h1 className="text-lg font-bold">DEMETRIA VIRGOE</h1>
        <p className="text-sm">NOVALABS</p>
        <p className="text-sm font-semibold">JUNIOR IT TECHNICIAN</p>
        <p className="text-xs text-gray-400">IT Support</p>
        <p className="text-xs text-gray-400">NovaLabs</p>
      </div>
    </div>
  );
};

export default BadgePreviewConstant;
