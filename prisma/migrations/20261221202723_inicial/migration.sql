-- CreateTable
CREATE TABLE "Descuento" (
    "id" TEXT NOT NULL,
    "cedulaHash" TEXT NOT NULL,
    "marca" TEXT NOT NULL,
    "porcentaje" INTEGER NOT NULL,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "venceEn" TIMESTAMP(3) NOT NULL,
    "canjeadoEn" TIMESTAMP(3),
    "intentosClave" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "Descuento_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Descuento_cedulaHash_key" ON "Descuento"("cedulaHash");

-- CreateIndex
CREATE INDEX "Descuento_venceEn_idx" ON "Descuento"("venceEn");
