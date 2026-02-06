import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.deleteMany();

    await prisma.food.createMany({
        data: [
            {
                name: 'pizza',
                description:
                    'prato de origem italiana composto por um disco de massa fermentada, assado geralmente em forno a lenha, coberto com molho de tomate, queijo e diversos ingredientes como embutidos, vegetais e ervas',
                price: 45.9,
                category: 'prato principal',
                available: true,
            },
            {
                name: 'Pastel',
                description:
                    'iguaria brasileira icônica, caracterizada por uma massa fina e crocante à base de farinha de trigo, frita por imersão ou assada',
                price: 8,
                category: 'prato principal',
                available: true,
            },
            {
                name: 'batata frita',
                description:
                    'batatas cortadas em tiras fritadas',
                price: 12,
                category: 'entrada',
                available: true,
            },
            {
                name: 'pitaya',
                description:
                    'fruta dragão',
                price: 8,
                category: 'entrada',
                available: false,
            },
            {
                name: 'donut',
                description:
                    'rosquinha com cobertura',
                price: 10,
                category: 'prato principal',
                available: true,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
