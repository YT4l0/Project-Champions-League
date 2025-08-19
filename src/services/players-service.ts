import { PlayerModel } from "../models/player-model";
import { statisticsModel } from "../models/statistic-model";
import * as PlayerRepository from "../repositories/players-repository";
import * as HttpResponse from "../utils/http-helper";

export const getPlayerData = async () => {
  const data = await PlayerRepository.findAllPlayers();
  let response = null;

  if (data) {
    response = await HttpResponse.ok(data);
  } else {
    response = await HttpResponse.noContent();
  }

  return response;
};

export const getPlayerByIdService = async (id: number) => {
  const data = await PlayerRepository.findPlayerbyId(id);
  let response = null;

  if (data) {
    response = await HttpResponse.ok(data);
  } else {
    response = await HttpResponse.noContent();
  }

  return response;
};

export const createPlayerService = async (player: PlayerModel) => {
  let response = null;

  if (Object.keys(player).length !== 0) {
    response = await PlayerRepository.inserPlayer(player);
    response = await HttpResponse.created();
  } else {
    response = HttpResponse.badRequest();
  }

  return response;
};

export const deletePlayerService = async (id: number) => {
  let response = null;
  const isDeleted = await PlayerRepository.deleteOnePlayer(id);

  if (isDeleted === true) {
    await PlayerRepository.deleteOnePlayer(id);
   return response = HttpResponse.ok({ messsage: "deleted" });
  }else{
    return response = HttpResponse.badRequest();
  }


  
  return response;
};

export const udpdatePlayerService = async (
  id: number,
  statistic: statisticsModel
) => {
  const data = await PlayerRepository.findAndModifyPlayer(id, statistic);
  let response = null;

  if (Object.keys(data).length === 0) {
    response = await HttpResponse.badRequest();
  } else {

    response = await HttpResponse.ok(data);

  }

  

  return response;
};
