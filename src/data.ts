export type Team = {
  id: string
  name: string
  short: string
  city: string
  founded: number
  titles: number
  color: string
  secondary: string
  venue: string
  website: string
  note: string
  records: { label: string; value: string }[]
}

export type Player = {
  id: string
  name: string
  team: string
  role: string
  nationality: string
  batting: string
  bowling: string
  initials: string
  headline: string
  stats: { matches: number; runs: number; wickets: number; average: string; strikeRate: string; high: string }
  seasons: { season: string; runs: number; wickets: number }[]
}

export type Match = {
  id: string
  season: string
  stage: string
  date: string
  venue: string
  teamA: string
  teamB: string
  result: string
  status: 'Completed' | 'Upcoming'
  scores: [string, string]
  playerOfMatch: string
  overs: number[]
}

export type Season = {
  year: string
  champion: string
  runnerUp: string
  orangeCap: string
  purpleCap: string
  final: string
  note: string
  points: { team: string; played: number; won: number; lost: number; nr: number; points: number; nrr: string }[]
}

export const teams: Team[] = [
  { id: 'csk', name: 'Chennai Super Kings', short: 'CSK', city: 'Chennai', founded: 2008, titles: 5, color: '#F5C400', secondary: '#1B4D8F', venue: 'M. A. Chidambaram Stadium', website: 'chennaisuperkings.com', note: 'Consistency, composure and a yellow tide that has shaped the modern IPL.', records: [{ label: 'IPL titles', value: '5' }, { label: 'Finals', value: '10' }, { label: 'Best season', value: '2010–2011' }] },
  { id: 'mi', name: 'Mumbai Indians', short: 'MI', city: 'Mumbai', founded: 2008, titles: 5, color: '#0A55A5', secondary: '#D7A82B', venue: 'Wankhede Stadium', website: 'mumbaiindians.com', note: 'A five-time champion built around elite pace, tactical depth and big-match nerve.', records: [{ label: 'IPL titles', value: '5' }, { label: 'Finals', value: '6' }, { label: 'Best season', value: '2013–2015' }] },
  { id: 'rcb', name: 'Royal Challengers Bengaluru', short: 'RCB', city: 'Bengaluru', founded: 2008, titles: 0, color: '#C8102E', secondary: '#111111', venue: 'M. Chinnaswamy Stadium', website: 'royalchallengers.com', note: 'An expressive franchise whose identity has been carried by iconic batting and a restless fanbase.', records: [{ label: 'Finals', value: '3' }, { label: 'Highest score', value: '263/5' }, { label: 'Icon', value: 'Virat Kohli' }] },
  { id: 'kkr', name: 'Kolkata Knight Riders', short: 'KKR', city: 'Kolkata', founded: 2008, titles: 3, color: '#3B1F66', secondary: '#D5A825', venue: 'Eden Gardens', website: 'kkr.in', note: 'A theatrical, adaptable side with a history of mystery spin and fearless batting.', records: [{ label: 'IPL titles', value: '3' }, { label: 'Finals', value: '4' }, { label: 'Home', value: 'Eden Gardens' }] },
  { id: 'rr', name: 'Rajasthan Royals', short: 'RR', city: 'Jaipur', founded: 2008, titles: 1, color: '#EA1B4C', secondary: '#17479E', venue: 'Sawai Mansingh Stadium', website: 'rajasthanroyals.com', note: 'The first champions, known for uncovering talent and making cricket feel inventive.', records: [{ label: 'IPL titles', value: '1' }, { label: 'Finals', value: '2' }, { label: 'Debut', value: '2008' }] },
  { id: 'srh', name: 'Sunrisers Hyderabad', short: 'SRH', city: 'Hyderabad', founded: 2013, titles: 1, color: '#F26522', secondary: '#000000', venue: 'Rajiv Gandhi Intl. Stadium', website: 'sunrisershyderabad.in', note: 'A pace-led franchise with a powerful, uncompromising modern batting identity.', records: [{ label: 'IPL titles', value: '1' }, { label: 'Finals', value: '3' }, { label: 'Highest score', value: '287/3' }] },
  { id: 'dc', name: 'Delhi Capitals', short: 'DC', city: 'Delhi', founded: 2008, titles: 0, color: '#17479E', secondary: '#EF1B2D', venue: 'Arun Jaitley Stadium', website: 'delhicapitals.in', note: 'A young-core franchise that blends daring batting with an increasingly strong bowling unit.', records: [{ label: 'Finals', value: '1' }, { label: 'Playoffs', value: '6' }, { label: 'Home', value: 'Delhi' }] },
  { id: 'pbks', name: 'Punjab Kings', short: 'PBKS', city: 'Mullanpur', founded: 2008, titles: 0, color: '#D71920', secondary: '#C8A45D', venue: 'Maharaja Yadavindra Singh Stadium', website: 'punjabkingsipl.in', note: 'A fearless batting franchise looking for a sustained playoff breakthrough.', records: [{ label: 'Finals', value: '1' }, { label: 'Highest chase', value: '262/2' }, { label: 'Founded', value: '2008' }] },
  { id: 'gt', name: 'Gujarat Titans', short: 'GT', city: 'Ahmedabad', founded: 2022, titles: 1, color: '#1B4A9B', secondary: '#B8C6D1', venue: 'Narendra Modi Stadium', website: 'gujarattitansipl.com', note: 'An immediate contender whose debut title was built on clarity and all-round balance.', records: [{ label: 'IPL titles', value: '1' }, { label: 'Finals', value: '2' }, { label: 'Debut', value: '2022' }] },
  { id: 'lsg', name: 'Lucknow Super Giants', short: 'LSG', city: 'Lucknow', founded: 2022, titles: 0, color: '#00AEEF', secondary: '#EF5A28', venue: 'Ekana Cricket Stadium', website: 'lucknowsupergiants.in', note: 'A data-aware new entrant with a compact identity and a strong tactical spine.', records: [{ label: 'Playoffs', value: '2' }, { label: 'Debut', value: '2022' }, { label: 'Home', value: 'Lucknow' }] },
]

export const players: Player[] = [
  { id: 'kohli', name: 'Virat Kohli', team: 'RCB', role: 'Batter', nationality: 'India', batting: 'Right-hand bat', bowling: 'Right-arm medium', initials: 'VK', headline: 'The tournament’s defining run-maker.', stats: { matches: 252, runs: 8004, wickets: 4, average: '38.11', strikeRate: '139.04', high: '113*' }, seasons: [{ season: '2020', runs: 466, wickets: 0 }, { season: '2021', runs: 405, wickets: 0 }, { season: '2022', runs: 341, wickets: 0 }, { season: '2023', runs: 639, wickets: 0 }, { season: '2024', runs: 741, wickets: 0 }] },
  { id: 'dhoni', name: 'MS Dhoni', team: 'CSK', role: 'Wicketkeeper', nationality: 'India', batting: 'Right-hand bat', bowling: 'Right-arm medium', initials: 'MSD', headline: 'Captain, finisher, and the calm at the center of a dynasty.', stats: { matches: 264, runs: 5243, wickets: 0, average: '39.13', strikeRate: '137.45', high: '84*' }, seasons: [{ season: '2020', runs: 200, wickets: 0 }, { season: '2021', runs: 114, wickets: 0 }, { season: '2022', runs: 232, wickets: 0 }, { season: '2023', runs: 104, wickets: 0 }, { season: '2024', runs: 161, wickets: 0 }] },
  { id: 'rohit', name: 'Rohit Sharma', team: 'MI', role: 'Batter', nationality: 'India', batting: 'Right-hand bat', bowling: 'Right-arm off-break', initials: 'RS', headline: 'An elegant opener with a rare appetite for towering innings.', stats: { matches: 257, runs: 6628, wickets: 15, average: '29.72', strikeRate: '131.14', high: '109*' }, seasons: [{ season: '2020', runs: 332, wickets: 0 }, { season: '2021', runs: 381, wickets: 0 }, { season: '2022', runs: 268, wickets: 0 }, { season: '2023', runs: 332, wickets: 0 }, { season: '2024', runs: 417, wickets: 0 }] },
  { id: 'bumrah', name: 'Jasprit Bumrah', team: 'MI', role: 'Bowler', nationality: 'India', batting: 'Right-hand bat', bowling: 'Right-arm fast', initials: 'JB', headline: 'A pace bowler who changes the geometry of every phase.', stats: { matches: 133, runs: 68, wickets: 165, average: '22.50', strikeRate: '20.18', high: '16*' }, seasons: [{ season: '2020', runs: 5, wickets: 27 }, { season: '2021', runs: 16, wickets: 21 }, { season: '2022', runs: 0, wickets: 0 }, { season: '2023', runs: 16, wickets: 20 }, { season: '2024', runs: 0, wickets: 20 }] },
  { id: 'russell', name: 'Andre Russell', team: 'KKR', role: 'All-rounder', nationality: 'West Indies', batting: 'Right-hand bat', bowling: 'Right-arm fast', initials: 'AR', headline: 'A match-winner whose power has redefined the late overs.', stats: { matches: 127, runs: 2488, wickets: 109, average: '29.28', strikeRate: '174.05', high: '88*' }, seasons: [{ season: '2020', runs: 117, wickets: 6 }, { season: '2021', runs: 227, wickets: 11 }, { season: '2022', runs: 335, wickets: 17 }, { season: '2023', runs: 227, wickets: 7 }, { season: '2024', runs: 222, wickets: 19 }] },
  { id: 'gaikwad', name: 'Ruturaj Gaikwad', team: 'CSK', role: 'Batter', nationality: 'India', batting: 'Right-hand bat', bowling: 'Right-arm off-break', initials: 'RG', headline: 'A composed opener with an instinct for measured acceleration.', stats: { matches: 65, runs: 2380, wickets: 0, average: '40.33', strikeRate: '136.86', high: '99*' }, seasons: [{ season: '2020', runs: 204, wickets: 0 }, { season: '2021', runs: 635, wickets: 0 }, { season: '2022', runs: 368, wickets: 0 }, { season: '2023', runs: 590, wickets: 0 }, { season: '2024', runs: 583, wickets: 0 }] },
  { id: 'buttler', name: 'Jos Buttler', team: 'RR', role: 'Wicketkeeper', nationality: 'England', batting: 'Right-hand bat', bowling: '—', initials: 'JB', headline: 'A destructive opener who can turn a chase into a procession.', stats: { matches: 107, runs: 3583, wickets: 0, average: '39.37', strikeRate: '147.53', high: '124' }, seasons: [{ season: '2020', runs: 328, wickets: 0 }, { season: '2021', runs: 254, wickets: 0 }, { season: '2022', runs: 863, wickets: 0 }, { season: '2023', runs: 392, wickets: 0 }, { season: '2024', runs: 359, wickets: 0 }] },
  { id: 'narine', name: 'Sunil Narine', team: 'KKR', role: 'All-rounder', nationality: 'West Indies', batting: 'Left-hand bat', bowling: 'Right-arm off-break', initials: 'SN', headline: 'Mystery spinner, explosive opener, and the ultimate tactical wildcard.', stats: { matches: 177, runs: 1534, wickets: 180, average: '16.84', strikeRate: '164.89', high: '109' }, seasons: [{ season: '2020', runs: 121, wickets: 5 }, { season: '2021', runs: 62, wickets: 16 }, { season: '2022', runs: 71, wickets: 9 }, { season: '2023', runs: 160, wickets: 11 }, { season: '2024', runs: 488, wickets: 17 }] },
  { id: 'warner', name: 'David Warner', team: 'DC', role: 'Batter', nationality: 'Australia', batting: 'Left-hand bat', bowling: 'Right-arm leg-break', initials: 'DW', headline: 'An opening force whose IPL impact arrived at full intensity.', stats: { matches: 184, runs: 6565, wickets: 0, average: '41.54', strikeRate: '139.77', high: '126' }, seasons: [{ season: '2020', runs: 548, wickets: 0 }, { season: '2021', runs: 195, wickets: 0 }, { season: '2022', runs: 432, wickets: 0 }, { season: '2023', runs: 516, wickets: 0 }, { season: '2024', runs: 0, wickets: 0 }] },
  { id: 'pant', name: 'Rishabh Pant', team: 'DC', role: 'Wicketkeeper', nationality: 'India', batting: 'Left-hand bat', bowling: '—', initials: 'RP', headline: 'A fearless left-hander who has made improvisation a batting language.', stats: { matches: 111, runs: 3284, wickets: 0, average: '35.25', strikeRate: '148.93', high: '128*' }, seasons: [{ season: '2020', runs: 343, wickets: 0 }, { season: '2021', runs: 419, wickets: 0 }, { season: '2022', runs: 340, wickets: 0 }, { season: '2023', runs: 0, wickets: 0 }, { season: '2024', runs: 446, wickets: 0 }] },
  { id: 'shami', name: 'Mohammed Shami', team: 'GT', role: 'Bowler', nationality: 'India', batting: 'Right-hand bat', bowling: 'Right-arm fast', initials: 'MS', headline: 'A seam bowler whose control has defined pressure at both ends.', stats: { matches: 110, runs: 74, wickets: 127, average: '26.54', strikeRate: '19.89', high: '21' }, seasons: [{ season: '2020', runs: 0, wickets: 20 }, { season: '2021', runs: 0, wickets: 19 }, { season: '2022', runs: 0, wickets: 20 }, { season: '2023', runs: 0, wickets: 28 }, { season: '2024', runs: 0, wickets: 0 }] },
  { id: 'gill', name: 'Shubman Gill', team: 'GT', role: 'Batter', nationality: 'India', batting: 'Right-hand bat', bowling: 'Right-arm off-break', initials: 'SG', headline: 'A technically fluent opener with a growing appetite for the biggest stage.', stats: { matches: 91, runs: 3216, wickets: 0, average: '38.76', strikeRate: '134.00', high: '129' }, seasons: [{ season: '2020', runs: 440, wickets: 0 }, { season: '2021', runs: 478, wickets: 0 }, { season: '2022', runs: 483, wickets: 0 }, { season: '2023', runs: 890, wickets: 0 }, { season: '2024', runs: 426, wickets: 0 }] },
  { id: 'rahul', name: 'KL Rahul', team: 'LSG', role: 'Wicketkeeper', nationality: 'India', batting: 'Right-hand bat', bowling: '—', initials: 'KLR', headline: 'A high-quality accumulator who has often set the tempo from the top.', stats: { matches: 132, runs: 4683, wickets: 0, average: '45.47', strikeRate: '134.60', high: '132*' }, seasons: [{ season: '2020', runs: 670, wickets: 0 }, { season: '2021', runs: 626, wickets: 0 }, { season: '2022', runs: 616, wickets: 0 }, { season: '2023', runs: 274, wickets: 0 }, { season: '2024', runs: 520, wickets: 0 }] },
  { id: 'maxwell', name: 'Glenn Maxwell', team: 'PBKS', role: 'All-rounder', nationality: 'Australia', batting: 'Right-hand bat', bowling: 'Right-arm off-break', initials: 'GM', headline: 'A boundary-hitting all-rounder built for sudden momentum shifts.', stats: { matches: 134, runs: 2771, wickets: 31, average: '25.42', strikeRate: '156.35', high: '95' }, seasons: [{ season: '2020', runs: 108, wickets: 3 }, { season: '2021', runs: 513, wickets: 5 }, { season: '2022', runs: 301, wickets: 6 }, { season: '2023', runs: 400, wickets: 6 }, { season: '2024', runs: 52, wickets: 6 }] },
  { id: 'head', name: 'Travis Head', team: 'SRH', role: 'Batter', nationality: 'Australia', batting: 'Left-hand bat', bowling: 'Right-arm off-break', initials: 'TH', headline: 'An assertive opener who turns the powerplay into a statement.', stats: { matches: 30, runs: 1025, wickets: 2, average: '37.96', strikeRate: '162.99', high: '102' }, seasons: [{ season: '2020', runs: 0, wickets: 0 }, { season: '2021', runs: 0, wickets: 0 }, { season: '2022', runs: 0, wickets: 0 }, { season: '2023', runs: 108, wickets: 0 }, { season: '2024', runs: 567, wickets: 0 }] },
]

export const matches: Match[] = [
  { id: '2024-final', season: '2024', stage: 'Final', date: '26 May 2024', venue: 'M. A. Chidambaram Stadium', teamA: 'SRH', teamB: 'KKR', result: 'Kolkata Knight Riders won by 8 wickets', status: 'Completed', scores: ['113', '114/2'], playerOfMatch: 'Mitchell Starc', overs: [16, 23, 29, 37, 45, 50, 57, 66, 73, 80, 90, 97, 104, 113, 114] },
  { id: '2024-q2', season: '2024', stage: 'Qualifier 2', date: '24 May 2024', venue: 'M. A. Chidambaram Stadium', teamA: 'SRH', teamB: 'RR', result: 'Sunrisers Hyderabad won by 36 runs', status: 'Completed', scores: ['175/9', '139/7'], playerOfMatch: 'Shahbaz Ahmed', overs: [8, 18, 26, 40, 51, 64, 78, 91, 108, 121, 138, 151, 163, 171, 175] },
  { id: '2024-q1', season: '2024', stage: 'Qualifier 1', date: '21 May 2024', venue: 'Narendra Modi Stadium', teamA: 'KKR', teamB: 'SRH', result: 'Kolkata Knight Riders won by 8 wickets', status: 'Completed', scores: ['159', '164/2'], playerOfMatch: 'Mitchell Starc', overs: [10, 17, 27, 40, 52, 65, 77, 89, 103, 118, 131, 143, 151, 159, 164] },
  { id: '2024-rcb-csk', season: '2024', stage: 'League', date: '18 May 2024', venue: 'M. Chinnaswamy Stadium', teamA: 'RCB', teamB: 'CSK', result: 'Royal Challengers Bengaluru won by 27 runs', status: 'Completed', scores: ['218/5', '191/7'], playerOfMatch: 'Faf du Plessis', overs: [14, 28, 43, 57, 73, 87, 105, 120, 135, 149, 165, 179, 197, 209, 218] },
  { id: '2023-final', season: '2023', stage: 'Final', date: '29 May 2023', venue: 'Narendra Modi Stadium', teamA: 'CSK', teamB: 'GT', result: 'Chennai Super Kings won by 5 wickets (DLS)', status: 'Completed', scores: ['214/4', '171/5'], playerOfMatch: 'Devon Conway', overs: [12, 27, 42, 58, 77, 92, 110, 126, 142, 161, 177, 190, 201, 209, 214] },
  { id: '2022-final', season: '2022', stage: 'Final', date: '29 May 2022', venue: 'Narendra Modi Stadium', teamA: 'RR', teamB: 'GT', result: 'Gujarat Titans won by 7 wickets', status: 'Completed', scores: ['130/9', '133/3'], playerOfMatch: 'Hardik Pandya', overs: [7, 13, 22, 36, 49, 58, 67, 78, 90, 101, 111, 118, 125, 130, 133] },
  { id: '2021-final', season: '2021', stage: 'Final', date: '15 Oct 2021', venue: 'Dubai Intl. Cricket Stadium', teamA: 'CSK', teamB: 'KKR', result: 'Chennai Super Kings won by 27 runs', status: 'Completed', scores: ['192/3', '165/9'], playerOfMatch: 'Faf du Plessis', overs: [10, 24, 37, 50, 66, 81, 96, 112, 128, 142, 153, 164, 176, 185, 192] },
  { id: '2020-final', season: '2020', stage: 'Final', date: '10 Nov 2020', venue: 'Dubai Intl. Cricket Stadium', teamA: 'DC', teamB: 'MI', result: 'Mumbai Indians won by 5 wickets', status: 'Completed', scores: ['156/7', '157/5'], playerOfMatch: 'Trent Boult', overs: [7, 17, 27, 41, 57, 70, 84, 99, 113, 124, 137, 146, 153, 156, 157] },
]

export const seasons: Season[] = [
  { year: '2024', champion: 'KKR', runnerUp: 'SRH', orangeCap: 'Virat Kohli', purpleCap: 'Harshal Patel', final: 'KKR won by 8 wickets', note: 'A dominant Kolkata campaign ended in a commanding final at Chennai.', points: [{ team: 'KKR', played: 14, won: 9, lost: 3, nr: 2, points: 20, nrr: '+1.428' }, { team: 'SRH', played: 14, won: 8, lost: 5, nr: 1, points: 17, nrr: '+0.414' }, { team: 'RR', played: 14, won: 8, lost: 5, nr: 1, points: 17, nrr: '+0.273' }, { team: 'RCB', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '+0.459' }, { team: 'CSK', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '+0.392' }, { team: 'DC', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '-0.377' }, { team: 'LSG', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '-0.667' }, { team: 'GT', played: 14, won: 5, lost: 7, nr: 2, points: 12, nrr: '-1.063' }, { team: 'PBKS', played: 14, won: 5, lost: 9, nr: 0, points: 10, nrr: '-0.353' }, { team: 'MI', played: 14, won: 4, lost: 10, nr: 0, points: 8, nrr: '-0.318' }] },
  { year: '2023', champion: 'CSK', runnerUp: 'GT', orangeCap: 'Shubman Gill', purpleCap: 'Mohammed Shami', final: 'CSK won by 5 wickets (DLS)', note: 'A rain-delayed final became a last-ball statement for Chennai.', points: [{ team: 'GT', played: 14, won: 10, lost: 4, nr: 0, points: 20, nrr: '+0.809' }, { team: 'CSK', played: 14, won: 8, lost: 5, nr: 1, points: 17, nrr: '+0.652' }, { team: 'LSG', played: 14, won: 8, lost: 5, nr: 1, points: 17, nrr: '+0.284' }, { team: 'MI', played: 14, won: 8, lost: 6, nr: 0, points: 16, nrr: '-0.044' }, { team: 'RR', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '+0.148' }, { team: 'RCB', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '+0.135' }, { team: 'KKR', played: 14, won: 6, lost: 8, nr: 0, points: 12, nrr: '-0.239' }, { team: 'PBKS', played: 14, won: 6, lost: 8, nr: 0, points: 12, nrr: '-0.304' }, { team: 'DC', played: 14, won: 5, lost: 9, nr: 0, points: 10, nrr: '-0.808' }, { team: 'SRH', played: 14, won: 4, lost: 10, nr: 0, points: 8, nrr: '-0.590' }] },
  { year: '2022', champion: 'GT', runnerUp: 'RR', orangeCap: 'Jos Buttler', purpleCap: 'Yuzvendra Chahal', final: 'GT won by 7 wickets', note: 'Gujarat’s debut season ended with a title in Ahmedabad.', points: [{ team: 'GT', played: 14, won: 10, lost: 4, nr: 0, points: 20, nrr: '+0.316' }, { team: 'RR', played: 14, won: 9, lost: 5, nr: 0, points: 18, nrr: '+0.298' }, { team: 'LSG', played: 14, won: 9, lost: 5, nr: 0, points: 18, nrr: '+0.251' }, { team: 'RCB', played: 14, won: 8, lost: 6, nr: 0, points: 16, nrr: '-0.253' }, { team: 'DC', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '+0.204' }, { team: 'PBKS', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '+0.126' }, { team: 'KKR', played: 14, won: 6, lost: 8, nr: 0, points: 12, nrr: '+0.146' }, { team: 'SRH', played: 14, won: 6, lost: 8, nr: 0, points: 12, nrr: '-0.379' }, { team: 'CSK', played: 14, won: 4, lost: 10, nr: 0, points: 8, nrr: '-0.203' }, { team: 'MI', played: 14, won: 4, lost: 10, nr: 0, points: 8, nrr: '-0.506' }] },
  { year: '2021', champion: 'CSK', runnerUp: 'KKR', orangeCap: 'Ruturaj Gaikwad', purpleCap: 'Harshal Patel', final: 'CSK won by 27 runs', note: 'Chennai restored their balance and completed a fourth title.', points: [{ team: 'DC', played: 14, won: 10, lost: 4, nr: 0, points: 20, nrr: '+0.481' }, { team: 'CSK', played: 14, won: 9, lost: 5, nr: 0, points: 18, nrr: '+0.455' }, { team: 'RCB', played: 14, won: 9, lost: 5, nr: 0, points: 18, nrr: '-0.140' }, { team: 'KKR', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '+0.587' }, { team: 'MI', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '+0.116' }, { team: 'PBKS', played: 14, won: 6, lost: 8, nr: 0, points: 12, nrr: '-0.001' }, { team: 'RR', played: 14, won: 5, lost: 9, nr: 0, points: 10, nrr: '-0.993' }, { team: 'SRH', played: 14, won: 3, lost: 11, nr: 0, points: 6, nrr: '-0.545' }] },
  { year: '2020', champion: 'MI', runnerUp: 'DC', orangeCap: 'KL Rahul', purpleCap: 'Rabada', final: 'MI won by 5 wickets', note: 'Mumbai became the first team to defend the IPL title in the T20 era.', points: [{ team: 'MI', played: 14, won: 9, lost: 5, nr: 0, points: 18, nrr: '+1.107' }, { team: 'DC', played: 14, won: 8, lost: 6, nr: 0, points: 16, nrr: '-0.109' }, { team: 'SRH', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '+0.608' }, { team: 'RCB', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '-0.172' }, { team: 'KKR', played: 14, won: 7, lost: 7, nr: 0, points: 14, nrr: '-0.214' }, { team: 'PBKS', played: 14, won: 6, lost: 8, nr: 0, points: 12, nrr: '-0.162' }, { team: 'CSK', played: 14, won: 6, lost: 8, nr: 0, points: 12, nrr: '+0.455' }, { team: 'RR', played: 14, won: 6, lost: 8, nr: 0, points: 12, nrr: '-0.569' }] },
]

export const venues = [
  { id: 'wankhede', name: 'Wankhede Stadium', city: 'Mumbai', capacity: '33,108', team: 'MI', matches: 115, avg: 174, high: '235/1', low: '67' },
  { id: 'chinnaswamy', name: 'M. Chinnaswamy Stadium', city: 'Bengaluru', capacity: '40,000', team: 'RCB', matches: 95, avg: 181, high: '263/5', low: '82' },
  { id: 'eden', name: 'Eden Gardens', city: 'Kolkata', capacity: '68,000', team: 'KKR', matches: 93, avg: 168, high: '235/4', low: '49' },
  { id: 'chepauk', name: 'M. A. Chidambaram Stadium', city: 'Chennai', capacity: '38,200', team: 'CSK', matches: 89, avg: 166, high: '246/5', low: '70' },
  { id: 'modi', name: 'Narendra Modi Stadium', city: 'Ahmedabad', capacity: '132,000', team: 'GT', matches: 38, avg: 181, high: '233/3', low: '89' },
  { id: 'rajiv', name: 'Rajiv Gandhi International Stadium', city: 'Hyderabad', capacity: '55,000', team: 'SRH', matches: 83, avg: 172, high: '287/3', low: '80' },
]

export const rivalries = [
  { id: 'mi-csk', teamA: 'MI', teamB: 'CSK', label: 'The El Clasico', matches: 38, winsA: 20, winsB: 17, nr: 1, high: '219/6', close: 'MI won by 1 run (2019)', note: 'The IPL’s defining rivalry: two dynasties, five titles each, and a shared appetite for pressure.' },
  { id: 'rcb-csk', teamA: 'RCB', teamB: 'CSK', label: 'Southern Fire', matches: 33, winsA: 12, winsB: 21, nr: 0, high: '218/5', close: 'RCB won by 1 run (2019)', note: 'A long-running clash shaped by star batting and Chennai’s historic edge.' },
  { id: 'mi-rcb', teamA: 'MI', teamB: 'RCB', label: 'Coastal Collision', matches: 34, winsA: 19, winsB: 15, nr: 0, high: '235/1', close: 'MI won by 6 runs (2017)', note: 'A rivalry built around Mumbai’s control and Bengaluru’s explosive batting.' },
  { id: 'kkr-rcb', teamA: 'KKR', teamB: 'RCB', label: 'The Purple Red Rivalry', matches: 35, winsA: 20, winsB: 14, nr: 1, high: '222/3', close: 'KKR won by 4 wickets (2016)', note: 'Two intense fan cultures and a history of dramatic run chases.' },
  { id: 'rr-pbks', teamA: 'RR', teamB: 'PBKS', label: 'The Desert Duel', matches: 29, winsA: 16, winsB: 13, nr: 0, high: '226/6', close: 'RR won by 3 wickets (2021)', note: 'A close matchup whose moments have often arrived in the final overs.' },
]

export const records = [
  { category: 'Batting', label: 'Most runs', value: 'Virat Kohli', detail: '8,004 runs', source: 'Career snapshot · 2024' },
  { category: 'Batting', label: 'Highest individual score', value: 'Chris Gayle', detail: '175*', source: 'RCB v PWI · 2013' },
  { category: 'Batting', label: 'Most sixes', value: 'Chris Gayle', detail: '357', source: 'Career snapshot · 2024' },
  { category: 'Bowling', label: 'Most wickets', value: 'Yuzvendra Chahal', detail: '205', source: 'Career snapshot · 2024' },
  { category: 'Bowling', label: 'Best bowling figures', value: 'Alzarri Joseph', detail: '6/12', source: 'MI v SRH · 2019' },
  { category: 'Fielding', label: 'Most catches', value: 'Virat Kohli', detail: '110+', source: 'Career snapshot · 2024' },
  { category: 'Team', label: 'Highest team total', value: 'SRH', detail: '287/3', source: 'SRH v RCB · 2024' },
  { category: 'Team', label: 'Lowest team total', value: 'RCB', detail: '49', source: 'RCB v KKR · 2017' },
  { category: 'Historical', label: 'Most IPL titles', value: 'MI / CSK', detail: '5 each', source: 'Through 2024' },
]

export const teamById = (id: string) => teams.find((team) => team.id === id)
export const teamByShort = (short: string) => teams.find((team) => team.short === short)
export const playerById = (id: string) => players.find((player) => player.id === id)
