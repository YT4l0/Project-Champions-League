import { PlayerModel } from "../models/player-model";
import { statisticsModel } from "../models/statistic-model";

const database: PlayerModel[] = [
  {
    id: 1,
    name: "Lionel Messi",
    club: "Inter Miami",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 93,
      Pace: 85,
      Shooting: 92,
      Passing: 91,
      Dribbling: 96,
      Defending: 40,
      Physical: 65,
    },
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    club: "Al Nassr",
    nationality: "Portugal",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 87,
      Shooting: 94,
      Passing: 82,
      Dribbling: 88,
      Defending: 38,
      Physical: 78,
    },
  },
  {
    id: 3,
    name: "Neymar Jr",
    club: "Al Hilal",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 89,
      Pace: 91,
      Shooting: 85,
      Passing: 87,
      Dribbling: 94,
      Defending: 35,
      Physical: 65,
    },
  },
  {
    id: 4,
    name: "Kylian Mbappé",
    club: "PSG",
    nationality: "France",
    position: "Forward",
    statistics: {
      Overall: 92,
      Pace: 97,
      Shooting: 90,
      Passing: 82,
      Dribbling: 92,
      Defending: 36,
      Physical: 77,
    },
  },
  {
    id: 5,
    name: "Kevin De Bruyne",
    club: "Manchester City",
    nationality: "Belgium",
    position: "Midfielder",
    statistics: {
      Overall: 91,
      Pace: 74,
      Shooting: 86,
      Passing: 93,
      Dribbling: 87,
      Defending: 64,
      Physical: 78,
    },
  },
  {
    id: 6,
    name: "Robert Lewandowski",
    club: "Barcelona",
    nationality: "Poland",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 78,
      Shooting: 93,
      Passing: 80,
      Dribbling: 85,
      Defending: 44,
      Physical: 82,
    },
  },
  {
    id: 7,
    name: "Erling Haaland",
    club: "Manchester City",
    nationality: "Norway",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 89,
      Shooting: 94,
      Passing: 72,
      Dribbling: 82,
      Defending: 45,
      Physical: 88,
    },
  },
  {
    id: 8,
    name: "Virgil van Dijk",
    club: "Liverpool",
    nationality: "Netherlands",
    position: "Defender",
    statistics: {
      Overall: 90,
      Pace: 76,
      Shooting: 60,
      Passing: 72,
      Dribbling: 70,
      Defending: 92,
      Physical: 86,
    },
  },
  {
    id: 9,
    name: "Luka Modrić",
    club: "Real Madrid",
    nationality: "Croatia",
    position: "Midfielder",
    statistics: {
      Overall: 88,
      Pace: 73,
      Shooting: 78,
      Passing: 90,
      Dribbling: 89,
      Defending: 72,
      Physical: 67,
    },
  },
  {
    id: 10,
    name: "Sadio Mané",
    club: "Al Nassr",
    nationality: "Senegal",
    position: "Forward",
    statistics: {
      Overall: 88,
      Pace: 91,
      Shooting: 84,
      Passing: 79,
      Dribbling: 87,
      Defending: 44,
      Physical: 76,
    },
  },
  {
    id: 11,
    name: "Mohamed Salah",
    club: "Liverpool",
    nationality: "Egypt",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 93,
      Shooting: 88,
      Passing: 81,
      Dribbling: 89,
      Defending: 45,
      Physical: 75,
    },
  },
  {
    id: 12,
    name: "Harry Kane",
    club: "Bayern Munich",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 71,
      Shooting: 94,
      Passing: 84,
      Dribbling: 83,
      Defending: 47,
      Physical: 84,
    },
  },
  {
    id: 13,
    name: "Karim Benzema",
    club: "Al Ittihad",
    nationality: "France",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 78,
      Shooting: 91,
      Passing: 83,
      Dribbling: 87,
      Defending: 43,
      Physical: 79,
    },
  },
  {
    id: 14,
    name: "Joshua Kimmich",
    club: "Bayern Munich",
    nationality: "Germany",
    position: "Midfielder",
    statistics: {
      Overall: 89,
      Pace: 70,
      Shooting: 76,
      Passing: 89,
      Dribbling: 84,
      Defending: 82,
      Physical: 77,
    },
  },
  {
    id: 15,
    name: "Casemiro",
    club: "Manchester United",
    nationality: "Brazil",
    position: "Midfielder",
    statistics: {
      Overall: 89,
      Pace: 65,
      Shooting: 73,
      Passing: 78,
      Dribbling: 75,
      Defending: 90,
      Physical: 88,
    },
  },
  {
    id: 16,
    name: "Toni Kroos",
    club: "Real Madrid",
    nationality: "Germany",
    position: "Midfielder",
    statistics: {
      Overall: 88,
      Pace: 52,
      Shooting: 82,
      Passing: 91,
      Dribbling: 81,
      Defending: 70,
      Physical: 67,
    },
  },
  {
    id: 17,
    name: "Vinícius Júnior",
    club: "Real Madrid",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 89,
      Pace: 95,
      Shooting: 84,
      Passing: 80,
      Dribbling: 92,
      Defending: 35,
      Physical: 72,
    },
  },
  {
    id: 18,
    name: "Jude Bellingham",
    club: "Real Madrid",
    nationality: "England",
    position: "Midfielder",
    statistics: {
      Overall: 88,
      Pace: 82,
      Shooting: 78,
      Passing: 85,
      Dribbling: 87,
      Defending: 75,
      Physical: 84,
    },
  },
  {
    id: 19,
    name: "David Beckham",
    club: "Retired",
    nationality: "England",
    position: "Midfielder",
    statistics: {
      Overall: 85,
      Pace: 76,
      Shooting: 82,
      Passing: 90,
      Dribbling: 84,
      Defending: 70,
      Physical: 72,
    },
  },
  {
    id: 20,
    name: "Pelé",
    club: "Retired",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 95,
      Pace: 93,
      Shooting: 95,
      Passing: 90,
      Dribbling: 96,
      Defending: 50,
      Physical: 85,
    },
  },
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerbyId = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const inserPlayer = async (player: PlayerModel) => {
  database.push(player);
};

export const deleteOnePlayer = async (id: number) => {
  const index = database.findIndex((p) => p.id === id);

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  } else {

    return false;
    
  }
};

export const findAndModifyPlayer = async (
  id: number,
  statistics: statisticsModel
): Promise<PlayerModel> => {
  const playerindex = database.findIndex((p) => p.id === id);

  if (playerindex !== -1) {
    database[playerindex].statistics = statistics;
  }

  return database[playerindex];
};
