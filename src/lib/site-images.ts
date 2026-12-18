import heroFlatbed from "@/assets/hero-flatbed.jpg.asset.json";
import accidentCar from "@/assets/accident-car.jpg.asset.json";
import drivewaySedan from "@/assets/driveway-sedan.jpg.asset.json";
import usedSuv from "@/assets/used-suv.jpg.asset.json";
import recyclingYard from "@/assets/recycling-yard.jpg.asset.json";
import towTruckCity from "@/assets/tow-truck-city.jpg.asset.json";

export const siteImages = {
  hero: {
    ...heroFlatbed,
    width: 1536,
    height: 960,
    alt: "Flatbed tow truck loading an older silver sedan on a Toronto street at dusk",
  },
  accident: {
    ...accidentCar,
    width: 1472,
    height: 1104,
    alt: "Accident-damaged grey hatchback parked in a residential driveway",
  },
  driveway: {
    ...drivewaySedan,
    width: 1472,
    height: 1104,
    alt: "Older blue sedan with worn paint parked beside a suburban garage",
  },
  used: {
    ...usedSuv,
    width: 1472,
    height: 1104,
    alt: "Clean dark grey used SUV parked above the Toronto skyline at golden hour",
  },
  recycling: {
    ...recyclingYard,
    width: 1472,
    height: 1104,
    alt: "Organized rows of vehicles in a professional auto recycling yard",
  },
  truckPortrait: {
    ...towTruckCity,
    width: 1152,
    height: 1440,
    alt: "Dark flatbed tow truck carrying a silver car past the Toronto skyline",
  },
} as const;
