import { publicRobotCatalog } from './robot-catalog';
import { robotDetails } from './robot-details';

export const robotTypeFilters = [
  { value: 'all', label: 'All robots' },
  { value: 'arm', label: 'Desktop arms' },
  { value: 'mobile', label: 'Mobile robots' },
] as const;
export function getRobotType(value: string | null) {
  return robotTypeFilters.find(filter => filter.value === value)?.value ?? 'all';
}
export function filterRobots(value: string | null) {
  const type = getRobotType(value);
  return publicRobotCatalog.filter(robot => type === 'all' || robotDetails[robot.slug].type === type);
}
