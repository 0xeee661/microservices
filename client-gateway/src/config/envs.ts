import { config } from "dotenv"
import * as joi from "joi"

config()

interface EnvVars {
  PORT: number
  PRODUCT_SERVICE_HOST: string
  PRODUCT_SERVICE_PORT: number
}

const envSchema = joi.object({
  PORT: joi.number().required(),
  PRODUCT_SERVICE_HOST: joi.string().required(),
  PRODUCT_SERVICE_PORT: joi.number().required(),
}).unknown(true)

const { error, value } = envSchema.validate(process.env)

if (error) {
  throw new Error(`Config validation error: ${error.message}`)
}

const envVars: EnvVars = value

export const envs = {
  ...envVars,
}
