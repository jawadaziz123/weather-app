
import cities from "../assets/icons/cities.svg";
import setting from "../assets/icons/setting.png";
import weatherIcon from "../assets/icons/weatherIcon.png";

const Sidebar = ({
  onCitiesClick,
  onWeatherClick,
  onSettingsClick,
  showCities,
  showSettings,
}) => {
  const activeClass = "border-b-2 border-blue-400 pb-2";
  const inactiveClass = "border-b-2 border-transparent pb-2 hover:border-slate-500";

  return (
    <div className="sidebar flex flex-col items-center gap-8 w-20 min-h-[95vh] bg-slate-800 rounded-2xl py-6 ml-4 mt-4">

      {/* Weather */}
      <div
        onClick={onWeatherClick}
        className={`flex flex-col items-center gap-2 cursor-pointer transition ${
          !showCities && !showSettings
            ? activeClass
            : inactiveClass
        }`}
      >
        <img
          src={weatherIcon}
          alt="Weather Icon"
          className="w-6 h-6 object-contain"
        />
        <span className="text-sm text-white font-medium">Weather</span>
      </div>

      {/* Cities */}
      <div
        onClick={onCitiesClick}
        className={`flex flex-col items-center gap-2 cursor-pointer transition ${
          showCities ? activeClass : inactiveClass
        }`}
      >
        <img src={cities} alt="Cities" className="w-6 h-6 object-contain" />
        <span className="text-sm text-white font-medium">Cities</span>
      </div>

      {/* Settings */}
      <div
        onClick={onSettingsClick}
        className={`flex flex-col items-center gap-2 cursor-pointer transition ${
          showSettings ? activeClass : inactiveClass
        }`}
      >
        <img src={setting} alt="Settings" className="w-9 h-9 object-contain" />
        <span className="text-sm text-white font-medium">Settings</span>
      </div>

    </div>
  );
};

export default Sidebar;
