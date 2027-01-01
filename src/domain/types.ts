export type Station = { id: string; name: string };

export type Line = {
  id: string;
  name: string;
  color: string;
  /** Station ids in travel order. */
  stationIds: string[];
  /** For a branch: the station where it leaves the main line. Its trains also run the shared part. */
  branchesAt?: string;
  /** Where the data came from and when it was last checked. */
  source: { urls: string[]; checkedOn: string };
};

export type City = {
  id: string;
  name: string;
  stations: Station[];
  lines: Line[];
};
