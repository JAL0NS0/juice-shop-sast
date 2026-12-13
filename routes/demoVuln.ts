import { type Request, type Response } from 'express'

// VULNERABLE (demo): eval() con parametro de la peticion
export function demoEval () {
  return (req: Request, res: Response) => {
    const result = eval(req.query.expr as string)
    res.json({ result })
  }
}