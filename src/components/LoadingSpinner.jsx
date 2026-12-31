const Spinner = () => {
  return (
    <div className="flex flex-1 items-center justify-center min-h-[400px] rounded-lg">
      <div className="w-[50px] h-[50px] rounded-full border-4 border-gray-600 border-t-blue-500 animate-spin"></div>
    </div>
  );
};

export default Spinner;