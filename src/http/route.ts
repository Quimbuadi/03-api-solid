import { FastifyInstance } from 'fastify';
import { register } from '@/http/controllers/register.controller.js';


export function appRoute(app: FastifyInstance){

  app.post('/users', register);
}
