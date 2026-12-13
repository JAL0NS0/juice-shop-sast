import { type Request, type Response } from 'express'

// CORREGIDO: sin eval, solo se acepta una suma simple de dos enteros
export function demoEval () {
  return (req: Request, res: Response) => {
    const a = Number(req.query.a)
    const b = Number(req.query.b)
    if (!Number.isInteger(a) || !Number.isInteger(b)) {
      res.status(400).json({ error: 'parametros invalidos' })
      return
    }
    res.json({ result: a + b })
  }
}