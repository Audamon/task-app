import { NextFunction, Request, Response } from "express";

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {

    if(err?.name === 'ZodError'){
        return res.status(400).json({errors: err.console.error});
    }
    console.error(err);
    return res.status(500).json({message: 'Internal Server Error'});
}