import { Request, Response } from 'express';
import userService from '../services/userService';

const login = async (req: Request, res: Response): Promise<Response> => {
  const { username, password } = req.body;
  const response = await userService.verifyLogin({ username, password });

  if (response.status === 'INVALID_DATA') return res.status(400).json(response.data);

  if (response.status === 'UNAUTHORIZED') return res.status(401).json(response.data);

  return res.status(200).json(response.data);
};

export default {
  login,
};