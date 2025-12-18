import { Router } from "express";
import * as mediaController from "../controllers/media.controller";
const router = Router()

// Group:Media
router.post("/", (req, res) => {
    /* #swagger.tags = ['Media']
        #swagger.summary = Upload Media'
      
    */
    mediaController.uploadMedia(req, res);
});

router.get("/", (req, res) => {
    /* #swagger.tags = ['Media']
        #swagger.summary = All Media'
      
    */
    mediaController.getAllMedia(req, res);
});

router.get("/:id", (req, res) => {
    /* #swagger.tags = ['Media']
        #swagger.summary = Get Media By ID'
      
    */
    mediaController.updateMedia(req, res);
});

router.patch("/:id", (req, res) => {
    /* #swagger.tags = ['Media']
        #swagger.summary = Update Media'
      
    */
    mediaController.updateMedia(req, res);
});
router.delete("/:id", (req, res) => {
    /* #swagger.tags = ['Media']
        #swagger.summary = Delete Media'
      
    */
    mediaController.updateMedia(req, res);
});


export default router;