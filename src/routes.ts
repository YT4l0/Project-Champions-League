import { Router } from "express";
import * as PlayerController from  "./controllers/player-controller";
import * as ClubControler from "./controllers/clubs-controller";

const router = Router();

router.get("/players", PlayerController.getPlayer)
router.post("/players", PlayerController.postPlayer)
router.delete("/players/:id", PlayerController.deletePlayer)
router.patch("/players/:id", PlayerController.udpdatePlayer)
router.get("/players/:id", PlayerController.getPlayerById)

router.get("/clubs",  ClubControler.getClubs)


export default router;