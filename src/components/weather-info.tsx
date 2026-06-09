import { WeatherData } from "@/types/weather";

export const WeatherInfo = ({
  name,
  sys,
  weather,
  main,
  wind,
}: WeatherData) => {
  return (
    <div className="mt-6 p-6 bg-card text-card-foreground rounded-lg shadow-md max-w-md w-full text-center border border-border/50">
      <h2 className="text-2xl font-bold text-foreground">
        {name}, {sys.country}
      </h2>

      <p className="text-xl text-blue-500 dark:text-blue-400 capitalize mt-2 font-medium">
        {weather[0]?.description}
      </p>

      <div className="text-5xl font-extrabold text-foreground mt-4 tracking-tight">
        {Math.round(main.temp)}°C
      </div>

      <div className="flex justify-around mt-6 text-muted-foreground text-sm font-medium">
        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wider text-muted-foreground/70">
            Độ ẩm
          </span>
          <span className="text-base text-foreground">{main.humidity}%</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wider text-muted-foreground/70">
            Tốc độ gió
          </span>
          <span className="text-base text-foreground">{wind.speed} m/s</span>
        </div>
      </div>
    </div>
  );
};
