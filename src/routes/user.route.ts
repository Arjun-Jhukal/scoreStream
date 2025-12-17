import { Router } from 'express';
import * as userController from '../controllers/user.controller';

const router = Router();

// Group: User
router.get('/', (req, res) => {
    /* #swagger.tags = ['User']
        #swagger.summary = 'Get all users'
    */
    userController.getAllUsers(req, res);
});
router.get('/:id', (req, res) => {
    /* #swagger.tags = ['User']
        #swagger.summary = 'Get user by ID'
    */
    userController.getUserById(req, res);
});
router.put('/:id', (req, res) => {
    /* #swagger.tags = ['User']
        #swagger.summary = 'Update user'
    */
    userController.updateUser(req, res);
});
router.delete('/:id', (req, res) => {
    /* #swagger.tags = ['User']
        #swagger.summary = 'Delete user'
    */
    userController.deleteUser(req, res);
});

export default router;