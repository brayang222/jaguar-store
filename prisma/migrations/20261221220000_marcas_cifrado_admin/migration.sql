-- AlterTable (sin filas previas: la tabla estaba vacía)
ALTER TABLE "Descuento" ADD COLUMN "cedulaCifrada" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Marca" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "porcentaje" INTEGER NOT NULL,
    "condicion" TEXT,
    "activa" BOOLEAN NOT NULL DEFAULT true,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Marca_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdminAcceso" (
    "id" INTEGER NOT NULL,
    "intentos" INTEGER NOT NULL DEFAULT 0,
    "bloqueadoHasta" TIMESTAMP(3),

    CONSTRAINT "AdminAcceso_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Marca_nombre_key" ON "Marca"("nombre");

-- Datos iniciales. Solo se insertan aquí: un nuevo despliegue nunca los pisa.
INSERT INTO "Marca" ("id", "nombre", "porcentaje", "condicion") VALUES
  (gen_random_uuid()::text, 'Adidas', 5, NULL),
  (gen_random_uuid()::text, 'Nike', 10, NULL),
  (gen_random_uuid()::text, 'Puma', 10, NULL),
  (gen_random_uuid()::text, 'Americanino', 20, 'Llevando 3 prendas o más'),
  (gen_random_uuid()::text, 'Chevignon', 20, 'Llevando 3 prendas o más'),
  (gen_random_uuid()::text, 'Clemont', 25, 'Llevando 2 prendas o más'),
  (gen_random_uuid()::text, 'Monastery', 30, 'Llevando 2 prendas o más'),
  (gen_random_uuid()::text, 'Girbaud', 25, 'Llevando 2 prendas o más'),
  (gen_random_uuid()::text, 'Vélez', 10, NULL),
  (gen_random_uuid()::text, 'Tennis', 7, NULL),
  (gen_random_uuid()::text, 'Totto', 8, NULL);
