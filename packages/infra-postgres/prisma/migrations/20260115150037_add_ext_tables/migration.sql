-- AlterTable
ALTER TABLE "Lote" ADD COLUMN     "typeOfRPA" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "Address" (
    "id" TEXT NOT NULL,
    "typeOfAddress" INTEGER NOT NULL,
    "street" TEXT NOT NULL,
    "addressNumber" INTEGER NOT NULL,
    "complement" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "county" TEXT NOT NULL,
    "zipcode" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Address_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Phone" (
    "id" TEXT NOT NULL,
    "typeOfPhone" INTEGER NOT NULL,
    "dDI" INTEGER NOT NULL,
    "dDD" INTEGER NOT NULL,
    "phoneNumber" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Phone_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "President" (
    "id" TEXT NOT NULL,
    "dOB" TIMESTAMP(3) NOT NULL,
    "addressId" TEXT NOT NULL,
    "phoneId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "President_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Party" (
    "id" TEXT NOT NULL,
    "ssn" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "number" INTEGER NOT NULL,
    "sphere" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Party_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BankData" (
    "id" TEXT NOT NULL,
    "bankAccount" TEXT NOT NULL,
    "bankStatementDocumentNumber" TEXT NOT NULL,
    "bank" TEXT NOT NULL,
    "agency" INTEGER NOT NULL,
    "agencyDigit" INTEGER NOT NULL,
    "currentAccount" INTEGER NOT NULL,
    "currentAccountDigit" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BankData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cost" (
    "id" TEXT NOT NULL,
    "bankId" TEXT NOT NULL,
    "accountType" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Cost_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProviderData" (
    "id" TEXT NOT NULL,
    "typeOfProvider" INTEGER NOT NULL,
    "sSN" INTEGER NOT NULL,
    "personName" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProviderData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocumentData" (
    "id" TEXT NOT NULL,
    "typeOfDocument" INTEGER NOT NULL,
    "description" TEXT NOT NULL,
    "documentNumber" TEXT NOT NULL,
    "dateOfEmission" TIMESTAMP(3) NOT NULL,
    "totalDocumentAmount" DOUBLE PRECISION NOT NULL,
    "aIDFNumber" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DocumentData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExpenseClassification" (
    "id" TEXT NOT NULL,
    "expenseDescription" TEXT NOT NULL,
    "sPCAExpenseDescription" TEXT NOT NULL,
    "expenseValue" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExpenseClassification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExpenseDetail" (
    "id" TEXT NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "beneficiarysName" TEXT NOT NULL,
    "positionPoliticalParty" TEXT NOT NULL,
    "vehicleLicensePlate" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "itemValue" DOUBLE PRECISION NOT NULL,
    "finality" TEXT NOT NULL,
    "fillBeneficiary" BOOLEAN NOT NULL,
    "fillFinality" BOOLEAN NOT NULL,
    "fillQuantity" BOOLEAN NOT NULL,
    "expenseClassificationId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExpenseDetail_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PaymentRegister" (
    "id" TEXT NOT NULL,
    "paymentDate" TIMESTAMP(3) NOT NULL,
    "originOfResource" INTEGER NOT NULL,
    "natureOfResource" INTEGER NOT NULL,
    "typeOfPayment" INTEGER NOT NULL,
    "typeOfTransfer" INTEGER NOT NULL,
    "paymentDocumentNumber" TEXT NOT NULL,
    "amountOfPaymentDocument" DOUBLE PRECISION NOT NULL,
    "discount" DOUBLE PRECISION NOT NULL,
    "fees" DOUBLE PRECISION NOT NULL,
    "penalty" DOUBLE PRECISION NOT NULL,
    "launchNumber" TEXT NOT NULL,
    "bankDataId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PaymentRegister_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "QualificationFlow" (
    "id" TEXT NOT NULL,
    "loteId" TEXT NOT NULL,
    "partyId" TEXT NOT NULL,
    "exercise" INTEGER NOT NULL,
    "periodOfAccountabilityFrom" TIMESTAMP(3) NOT NULL,
    "periodOfAccountabilityTo" TIMESTAMP(3) NOT NULL,
    "qualificationType" TEXT NOT NULL,
    "presidentId" TEXT NOT NULL,
    "activateKey" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "QualificationFlow_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RegisterUser" (
    "id" TEXT NOT NULL,
    "loteId" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "accountabilityPeriodFrom" TEXT NOT NULL,
    "accountabilityPeriodTo" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "partyId" TEXT NOT NULL,
    "presidentId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RegisterUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SourceResource" (
    "id" TEXT NOT NULL,
    "loteId" TEXT NOT NULL,
    "releaseType" INTEGER NOT NULL,
    "entryDate" TIMESTAMP(3) NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,
    "originOfResource" INTEGER NOT NULL,
    "natureOfResource" INTEGER NOT NULL,
    "typeOfSourceResource" INTEGER NOT NULL,
    "ssnOrEin" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "revenueClassification" TEXT NOT NULL,
    "voterRegistrationCard" TEXT NOT NULL,
    "donationReceiptNo" TEXT NOT NULL,
    "typeOfResource" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "bankDataId" TEXT NOT NULL,
    "exercise" INTEGER NOT NULL,
    "accountProvider" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SourceResource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExpenseData" (
    "id" TEXT NOT NULL,
    "loteId" TEXT NOT NULL,
    "externalId" INTEGER NOT NULL,
    "presidentId" TEXT NOT NULL,
    "accountant" TEXT NOT NULL,
    "accountantYear" INTEGER NOT NULL,
    "receipt" TEXT NOT NULL,
    "documentDataId" TEXT NOT NULL,
    "expenseCostId" TEXT NOT NULL,
    "providerDataId" TEXT NOT NULL,
    "expenseClassificationId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExpenseData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DonationData" (
    "id" TEXT NOT NULL,
    "loteId" TEXT NOT NULL,
    "externalId" INTEGER NOT NULL,
    "presidentId" TEXT NOT NULL,
    "accountant" TEXT NOT NULL,
    "accountantYear" INTEGER NOT NULL,
    "receipt" TEXT NOT NULL,
    "documentDataId" TEXT NOT NULL,
    "donationCostId" TEXT NOT NULL,
    "providerDataId" TEXT NOT NULL,
    "expenseClassificationId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DonationData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExpenseDonationPaymentRegister" (
    "expenseDataId" TEXT NOT NULL,
    "donationDataId" TEXT NOT NULL,
    "paymentRegisterId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExpenseDonationPaymentRegister_pkey" PRIMARY KEY ("expenseDataId","donationDataId","paymentRegisterId")
);

-- CreateTable
CREATE TABLE "Originating" (
    "id" TEXT NOT NULL,
    "loteId" TEXT NOT NULL,
    "transaction" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sSN" INTEGER NOT NULL,
    "forward" INTEGER NOT NULL,
    "receipt" TEXT NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,
    "invoice" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Originating_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserEnable" (
    "id" TEXT NOT NULL,
    "loteId" TEXT NOT NULL,
    "exercise" INTEGER NOT NULL,
    "presidentId" TEXT NOT NULL,
    "partyId" TEXT NOT NULL,
    "sSN" INTEGER NOT NULL,
    "voterId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "profile" TEXT NOT NULL,
    "activateKey" TEXT NOT NULL,
    "oldPassword" TEXT NOT NULL,
    "newPassword" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "alternativeEmail" TEXT NOT NULL,
    "dOB" TIMESTAMP(3) NOT NULL,
    "addressId" TEXT NOT NULL,
    "phoneId" TEXT NOT NULL,
    "pDFPath" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserEnable_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "President" ADD CONSTRAINT "President_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "President" ADD CONSTRAINT "President_phoneId_fkey" FOREIGN KEY ("phoneId") REFERENCES "Phone"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cost" ADD CONSTRAINT "Cost_bankId_fkey" FOREIGN KEY ("bankId") REFERENCES "BankData"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseDetail" ADD CONSTRAINT "ExpenseDetail_expenseClassificationId_fkey" FOREIGN KEY ("expenseClassificationId") REFERENCES "ExpenseClassification"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PaymentRegister" ADD CONSTRAINT "PaymentRegister_bankDataId_fkey" FOREIGN KEY ("bankDataId") REFERENCES "BankData"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QualificationFlow" ADD CONSTRAINT "QualificationFlow_loteId_fkey" FOREIGN KEY ("loteId") REFERENCES "Lote"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QualificationFlow" ADD CONSTRAINT "QualificationFlow_partyId_fkey" FOREIGN KEY ("partyId") REFERENCES "Party"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QualificationFlow" ADD CONSTRAINT "QualificationFlow_presidentId_fkey" FOREIGN KEY ("presidentId") REFERENCES "President"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegisterUser" ADD CONSTRAINT "RegisterUser_loteId_fkey" FOREIGN KEY ("loteId") REFERENCES "Lote"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegisterUser" ADD CONSTRAINT "RegisterUser_partyId_fkey" FOREIGN KEY ("partyId") REFERENCES "Party"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegisterUser" ADD CONSTRAINT "RegisterUser_presidentId_fkey" FOREIGN KEY ("presidentId") REFERENCES "President"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SourceResource" ADD CONSTRAINT "SourceResource_loteId_fkey" FOREIGN KEY ("loteId") REFERENCES "Lote"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SourceResource" ADD CONSTRAINT "SourceResource_bankDataId_fkey" FOREIGN KEY ("bankDataId") REFERENCES "BankData"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseData" ADD CONSTRAINT "ExpenseData_loteId_fkey" FOREIGN KEY ("loteId") REFERENCES "Lote"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseData" ADD CONSTRAINT "ExpenseData_presidentId_fkey" FOREIGN KEY ("presidentId") REFERENCES "President"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseData" ADD CONSTRAINT "ExpenseData_documentDataId_fkey" FOREIGN KEY ("documentDataId") REFERENCES "DocumentData"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseData" ADD CONSTRAINT "ExpenseData_expenseCostId_fkey" FOREIGN KEY ("expenseCostId") REFERENCES "Cost"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseData" ADD CONSTRAINT "ExpenseData_providerDataId_fkey" FOREIGN KEY ("providerDataId") REFERENCES "ProviderData"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseData" ADD CONSTRAINT "ExpenseData_expenseClassificationId_fkey" FOREIGN KEY ("expenseClassificationId") REFERENCES "ExpenseClassification"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DonationData" ADD CONSTRAINT "DonationData_loteId_fkey" FOREIGN KEY ("loteId") REFERENCES "Lote"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DonationData" ADD CONSTRAINT "DonationData_presidentId_fkey" FOREIGN KEY ("presidentId") REFERENCES "President"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DonationData" ADD CONSTRAINT "DonationData_documentDataId_fkey" FOREIGN KEY ("documentDataId") REFERENCES "DocumentData"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DonationData" ADD CONSTRAINT "DonationData_donationCostId_fkey" FOREIGN KEY ("donationCostId") REFERENCES "Cost"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DonationData" ADD CONSTRAINT "DonationData_providerDataId_fkey" FOREIGN KEY ("providerDataId") REFERENCES "ProviderData"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DonationData" ADD CONSTRAINT "DonationData_expenseClassificationId_fkey" FOREIGN KEY ("expenseClassificationId") REFERENCES "ExpenseClassification"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseDonationPaymentRegister" ADD CONSTRAINT "ExpenseDonationPaymentRegister_expenseDataId_fkey" FOREIGN KEY ("expenseDataId") REFERENCES "ExpenseData"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseDonationPaymentRegister" ADD CONSTRAINT "ExpenseDonationPaymentRegister_donationDataId_fkey" FOREIGN KEY ("donationDataId") REFERENCES "DonationData"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseDonationPaymentRegister" ADD CONSTRAINT "ExpenseDonationPaymentRegister_paymentRegisterId_fkey" FOREIGN KEY ("paymentRegisterId") REFERENCES "PaymentRegister"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Originating" ADD CONSTRAINT "Originating_loteId_fkey" FOREIGN KEY ("loteId") REFERENCES "Lote"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserEnable" ADD CONSTRAINT "UserEnable_loteId_fkey" FOREIGN KEY ("loteId") REFERENCES "Lote"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserEnable" ADD CONSTRAINT "UserEnable_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserEnable" ADD CONSTRAINT "UserEnable_phoneId_fkey" FOREIGN KEY ("phoneId") REFERENCES "Phone"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserEnable" ADD CONSTRAINT "UserEnable_partyId_fkey" FOREIGN KEY ("partyId") REFERENCES "Party"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserEnable" ADD CONSTRAINT "UserEnable_presidentId_fkey" FOREIGN KEY ("presidentId") REFERENCES "President"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
