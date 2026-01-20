-- DropForeignKey
ALTER TABLE "President" DROP CONSTRAINT "President_addressId_fkey";

-- DropForeignKey
ALTER TABLE "President" DROP CONSTRAINT "President_phoneId_fkey";

-- AlterTable
ALTER TABLE "Address" ALTER COLUMN "complement" DROP NOT NULL,
ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "BankData" ALTER COLUMN "bankAccount" DROP NOT NULL,
ALTER COLUMN "bankStatementDocumentNumber" DROP NOT NULL,
ALTER COLUMN "bank" DROP NOT NULL;

-- AlterTable
ALTER TABLE "DocumentData" ALTER COLUMN "dateOfEmission" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Login" ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Lote" ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Party" ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Phone" ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "President" ALTER COLUMN "dOB" DROP NOT NULL,
ALTER COLUMN "addressId" DROP NOT NULL,
ALTER COLUMN "phoneId" DROP NOT NULL,
ALTER COLUMN "updatedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "QualificationFlow" ALTER COLUMN "periodOfAccountabilityFrom" DROP NOT NULL,
ALTER COLUMN "periodOfAccountabilityTo" DROP NOT NULL,
ALTER COLUMN "activateKey" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "President" ADD CONSTRAINT "President_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "President" ADD CONSTRAINT "President_phoneId_fkey" FOREIGN KEY ("phoneId") REFERENCES "Phone"("id") ON DELETE SET NULL ON UPDATE CASCADE;
