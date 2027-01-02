import { PrismaMariaDb } from "@prisma/adapter-mariadb";

import { serverConfig } from "../config";
import { PrismaClient } from "../src/generated/prisma/client";


const adapter = new PrismaMariaDb(serverConfig.DATABASE_URL)

export const prismaClient = new PrismaClient({adapter})


