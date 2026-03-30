import { Router } from "express";
import { RolDeAutorizacion } from "../middlewares/autorizacion.js"; // <-- usa el nombre que definiste
import { createProduct, updateProduct, deleteProduct, getProducts } from "../controllers/products.controllers.js";

const router = Router();

router.get("/", getProducts);

// Sólo admin puede crear, actualizar y eliminar productos
router.post("/", RolDeAutorizacion("admin"), createProduct);
router.put("/:pid", RolDeAutorizacion("admin"), updateProduct);
router.delete("/:pid", RolDeAutorizacion("admin"), deleteProduct);

export default router;