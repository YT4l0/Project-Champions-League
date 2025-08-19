import { Request, response, Response } from "express";
import * as service from "../services/players-service";
import { noContent } from "../utils/http-helper";
import { statisticsModel } from "../models/statistic-model";

export const getPlayer = async (req: Request, res: Response) => {
  const HttpResponse = await service.getPlayerData();

  res.status(HttpResponse.statusCode).json(HttpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const httpResponse = await service.getPlayerByIdService(id);
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postPlayer = async (req: Request, res: Response) => {
  const bodyValue = req.body;
  const httpRespoonse = await service.createPlayerService(bodyValue);

  if (httpRespoonse) {
    res.status(httpRespoonse.statusCode).json(httpRespoonse.body);
  } else {
    const response = await noContent();
    res.status(response.statusCode).json(response.body);
  }

  console.log(bodyValue);
};

export const deletePlayer = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const httpResponse = await service.deletePlayerService(id);

  res.status(httpResponse.statusCode).json(httpResponse.statusCode);
};

export const udpdatePlayer = async (req: Request, res: Response) => {

  const id = parseInt(req.params.id);
  const bodyValue: statisticsModel = req.body;
  const httpResponse = await service.udpdatePlayerService(id, bodyValue);

  res.status(httpResponse.statusCode).json(httpResponse.statusCode);


};
