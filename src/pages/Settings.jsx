import { useState } from "react";
import UnitSelector from "../components/UnitSelector";

const Settings = ({ timeFormat, setTimeFormat, setTemperature, temperature, windSpeed, setWindSpeed, pressure, setPressure, precipitation, setPrecipitation, distance, setDistance }) => {

  return (
    <div className="flex flex-col gap-6 text-white">
      <h2 className="text-xl font-semibold">Settings</h2>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Left Section */}
        <div className="xl:col-span-3 flex flex-col gap-6">
          <section className="bg-slate-800 rounded-2xl p-5">
            <h3 className="text-lg font-semibold mb-5">Units</h3>

            <UnitSelector
              title="TEMPERATURE"
              value={temperature}
              options={["Celsius", "Fahrenheit"]}
              onChange={setTemperature}
            />
            <UnitSelector
              title="WIND SPEED"
              value={windSpeed}
              options={["km/h", "m/s", "Knots"]}
              onChange={setWindSpeed}
            />

            <UnitSelector
              title="PRESSURE"
              value={pressure}
              options={["hPa", "Inches", "kPa", "mm"]}
              onChange={setPressure}
            />

            <UnitSelector
              title="PRECIPITATION"
              value={precipitation}
              options={["Millimeters", "Inches"]}
              onChange={setPrecipitation}
            />

            <UnitSelector
              title="DISTANCE"
              value={distance}
              options={["Kilometers", "Miles"]}
              onChange={setDistance}
            />
          </section>


          <section className="bg-slate-800 rounded-2xl p-5">
            <h3 className="text-lg font-semibold mb-5">General</h3>

            <UnitSelector
              title="TIME FORMAT"
              value={timeFormat}
              options={["12-hour", "24-hour"]}
              onChange={setTimeFormat}
            />
          </section>
        </div>

        {/* Right Section */}
        <div className="xl:col-span-2 flex flex-col gap-5">
          <section className="bg-slate-800 rounded-2xl p-6">
            <h2 className="text-3xl font-bold mb-4">Advanced</h2>

            {/* Advanced content will be added here */}
          </section>

          <section className="bg-slate-800 rounded-2xl p-6">
            <h3 className="text-xl font-semibold">
              Never forget your umbrella!
            </h3>

            {/* Newsletter will be added here */}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Settings;
