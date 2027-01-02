import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";
import { serverConfig } from "../config";


const adapter = new PrismaMariaDb(serverConfig.DATABASE_URL)

export const prismaClient = new PrismaClient({adapter})


