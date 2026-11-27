import { env } from './env/index.js';
import fastify from 'fastify';
import { ZodError } from 'zod';

export const app = fastify();

//Error Handler Global

app.setErrorHandler((error, _, replay) => {
  if(error instanceof ZodError){
    return replay.status(400).send({
      message: 'Validation Error',
      issues: error.format()
    })
  }

  if(env.NODE_ENV !== 'production'){
    console.error(error);
  }else{
    //We should log to external tool like: DataDog etc....
  }

  console.log(env.NODE_ENV);

  return replay.status(500).send({message: 'Internal Server Error'});
})
