export interface ResultsObj {
  status: string
  className: string
  splitcontrols: Splitcontrol[]
  results: Result[]
  hash: string
  _filteredResults: Result[]
}

export interface Splitcontrol {
  code: number
  name: string
}

export interface Result {
  place: string
  name: string
  club: string
  result: number
  status: number
  timeplus: number
  progress: number
  start: number
  splits: any
}
