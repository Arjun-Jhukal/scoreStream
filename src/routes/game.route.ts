import { Router } from "express";
import * as gameController from "../controllers/game.controller";
const router = Router();

// Group: Games
router.post("/", (req, res) => {
    /* #swagger.tags = ['Games']
        #swagger.summary = 'Create a new game'
        #swagger.description = 'Creates a new game entry.'
    */
    gameController.addNewGame(req, res);

});
router.post("/:identifier", (req, res) => {
    /* #swagger.tags = ['Games']
        #swagger.summary = 'Update a game'
        #swagger.description = 'Updates a game entry by its ID or SLUG.'
    */
    gameController.updateGameByIdentifier(req, res);
});
router.get("/:identifier", (req, res) => {
    /* #swagger.tags = ['Games']
        #swagger.summary = 'Get a game by ID or SLUG'
        #swagger.description = 'Retrieves a game entry by its ID or SLUG.'
    */
    gameController.getGameByIdentifier(req, res);
});
router.delete("/:identifier", (req, res) => {
    /* #swagger.tags = ['Games']
        #swagger.summary = 'Delete a game by ID or SLUG'
        #swagger.description = 'Deletes a game entry by its ID or SLUG.'
    */
    gameController.deleteGame(req, res);
});
router.get("/", (req, res) => {
    /* #swagger.tags = ['Games']
        #swagger.summary = 'Get all games'
        #swagger.description = 'Retrieves all game entries.'
    */
    gameController.getAllGames(req, res);
});


export default router;