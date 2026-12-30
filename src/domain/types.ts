export type Station = { id: string; name: string };

export type Line = {
  id: string;
  name: string;
  color: string;
  /** Station ids in travel order. */
  stationIds: string[];
};

export type City = {
  id: string;
  name: string;
  stations: Station[];
  lines: Line[];
  /** Where the data came from and when it was last checked. */
  source: { url: string; checkedOn: string };
};
