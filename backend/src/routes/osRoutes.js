import { Router } from "express";
import { listar, buscarPorId, criar, atualizar, atualizarStatus, excluir, STATUS_OPCOES } from "../controllers/osController.js";

const router = Router();

router.get("/status-opcoes", (req, res) => res.json(STATUS_OPCOES));
router.get("/", listar);
router.get("/:id", buscarPorId);
router.post("/", criar);
router.put("/:id", atualizar);
router.patch("/:id/status", atualizarStatus);
router.delete("/:id", excluir);

export default router;
