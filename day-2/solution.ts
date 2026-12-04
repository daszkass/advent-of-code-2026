
import { readFile } from "node:fs/promises";
const file = await readFile("./day-2/input", { encoding: "utf-8" });

const input = file.split("");
const waypoints = "roygbvroygbv".split("");

const findDistance = (startingPosition: string, waypoint: string) => {
  if (startingPosition === waypoint) {
    return 6;
  } else {
    const waypointFromStart = waypoints.slice(
      waypoints.indexOf(startingPosition),
    );
    const waypointsToEnd = waypointFromStart.slice(
      0,
      waypointFromStart.indexOf(waypoint),
    );
    return waypointsToEnd.length;
  }
};

const countDistance = (program: string[]) => {
  return program.reduce(
    (acc, v, i) => acc + findDistance(i === 0 ? "r" : program[i - 1], v),
    0,
  );
};

const result = countDistance(input);
console.log(result);
