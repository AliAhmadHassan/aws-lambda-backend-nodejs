import {
  CreateAddressUseCase,
  CreateBankDataUseCase,
  CreateCostUseCase,
  CreateDocumentDataUseCase,
  CreateDonationDataUseCase,
  CreateExpenseClassificationUseCase,
  CreateExpenseDataUseCase,
  CreateExpenseDetailUseCase,
  CreateExpenseDonationPaymentRegisterUseCase,
  CreateLoginUseCase,
  CreateLoteUseCase,
  CreateOriginatingUseCase,
  CreatePartyUseCase,
  CreatePaymentRegisterUseCase,
  CreatePhoneUseCase,
  CreatePresidentUseCase,
  CreateProviderDataUseCase,
  CreateQualificationFlowUseCase,
  CreateRegisterUserUseCase,
  CreateUserEnableUseCase,
  CreateSourceResourceUseCase,
  DeleteAddressUseCase,
  DeleteBankDataUseCase,
  DeleteCostUseCase,
  DeleteDocumentDataUseCase,
  DeleteDonationDataUseCase,
  DeleteExpenseClassificationUseCase,
  DeleteExpenseDataUseCase,
  DeleteExpenseDetailUseCase,
  DeleteExpenseDonationPaymentRegisterByExpenseDataUseCase,
  DeleteExpenseDonationPaymentRegisterByPaymentRegisterUseCase,
  DeleteLoginUseCase,
  DeleteLoteUseCase,
  DeleteOriginatingUseCase,
  DeletePartyUseCase,
  DeletePaymentRegisterUseCase,
  DeletePhoneUseCase,
  DeletePresidentUseCase,
  DeleteProviderDataUseCase,
  DeleteQualificationFlowUseCase,
  DeleteRegisterUserUseCase,
  DeleteUserEnableUseCase,
  DeleteSourceResourceUseCase,
  GetAddressUseCase,
  GetBankDataUseCase,
  GetCostUseCase,
  GetDocumentDataUseCase,
  GetDonationDataUseCase,
  GetExpenseClassificationUseCase,
  GetExpenseDataUseCase,
  GetExpenseDetailUseCase,
  GetExpenseDonationPaymentRegisterByExpenseDataUseCase,
  GetExpenseDonationPaymentRegisterByPaymentRegisterUseCase,
  GetLoginUseCase,
  GetLoteUseCase,
  GetOriginatingUseCase,
  GetPartyUseCase,
  GetPaymentRegisterUseCase,
  GetPhoneUseCase,
  GetPresidentUseCase,
  GetProviderDataUseCase,
  GetQualificationFlowUseCase,
  GetRegisterUserUseCase,
  GetSourceResourceUseCase,
  GetUserEnableUseCase,
  ListAddressesUseCase,
  ListBankDataUseCase,
  ListCostsByBankUseCase,
  ListCostsUseCase,
  ListDocumentDataUseCase,
  ListDonationDataByLoteUseCase,
  ListDonationDataUseCase,
  ListExpenseClassificationsUseCase,
  ListExpenseDataByLoteUseCase,
  ListExpenseDataUseCase,
  ListExpenseDetailByExpenseClassificationUseCase,
  ListExpenseDetailUseCase,
  ListExpenseDonationPaymentRegisterUseCase,
  ListLoginsUseCase,
  ListLotesByClientUseCase,
  ListLotesUseCase,
  ListOriginatingByLoteUseCase,
  ListOriginatingUseCase,
  ListPartiesUseCase,
  ListPaymentRegisterByBankUseCase,
  ListPaymentRegisterUseCase,
  ListPhonesUseCase,
  ListPresidentsUseCase,
  ListProviderDataUseCase,
  ListQualificationFlowsUseCase,
  ListQualificationFlowsByLoteUseCase,
  ListRegisterUsersByLoteUseCase,
  ListRegisterUsersUseCase,
  ListUserEnablesByLoteUseCase,
  ListUserEnablesUseCase,
  ListSourceResourcesByBankDataUseCase,
  ListSourceResourcesByLoteUseCase,
  ListSourceResourcesUseCase,
  UpdateAddressUseCase,
  UpdateBankDataUseCase,
  UpdateCostUseCase,
  UpdateDocumentDataUseCase,
  UpdateDonationDataUseCase,
  UpdateExpenseClassificationUseCase,
  UpdateExpenseDataUseCase,
  UpdateExpenseDetailUseCase,
  UpdateLoginUseCase,
  UpdateLoteUseCase,
  UpdateOriginatingUseCase,
  UpdatePartyUseCase,
  UpdatePaymentRegisterUseCase,
  UpdatePhoneUseCase,
  UpdatePresidentUseCase,
  UpdateProviderDataUseCase,
  UpdateQualificationFlowUseCase,
  UpdateRegisterUserUseCase,
  UpdateUserEnableUseCase,
  UpdateSourceResourceUseCase
} from "@ext/application";
import {
  AddressRepositoryPg,
  BankDataRepositoryPg,
  CostRepositoryPg,
  DocumentDataRepositoryPg,
  DonationDataRepositoryPg,
  ExpenseClassificationRepositoryPg,
  ExpenseDataRepositoryPg,
  ExpenseDetailRepositoryPg,
  ExpenseDonationPaymentRegisterRepositoryPg,
  LoginRepositoryPg,
  LoteRepositoryPg,
  OriginatingRepositoryPg,
  PartyRepositoryPg,
  PaymentRegisterRepositoryPg,
  PhoneRepositoryPg,
  PresidentRepositoryPg,
  ProviderDataRepositoryPg,
  QualificationFlowRepositoryPg,
  RegisterUserRepositoryPg,
  SourceResourceRepositoryPg,
  UserEnableRepositoryPg
} from "@ext/infra-postgres";

export function buildContainer() {
  const bankDataRepo = new BankDataRepositoryPg();
  const addressRepo = new AddressRepositoryPg();
  const costRepo = new CostRepositoryPg();
  const documentDataRepo = new DocumentDataRepositoryPg();
  const donationDataRepo = new DonationDataRepositoryPg();
  const expenseClassificationRepo = new ExpenseClassificationRepositoryPg();
  const expenseDataRepo = new ExpenseDataRepositoryPg();
  const expenseDetailRepo = new ExpenseDetailRepositoryPg();
  const expenseDonationPaymentRegisterRepo = new ExpenseDonationPaymentRegisterRepositoryPg();
  const loginRepo = new LoginRepositoryPg();
  const loteRepo = new LoteRepositoryPg();
  const originatingRepo = new OriginatingRepositoryPg();
  const partyRepo = new PartyRepositoryPg();
  const paymentRegisterRepo = new PaymentRegisterRepositoryPg();
  const phoneRepo = new PhoneRepositoryPg();
  const presidentRepo = new PresidentRepositoryPg();
  const providerDataRepo = new ProviderDataRepositoryPg();
  const qualificationFlowRepo = new QualificationFlowRepositoryPg();
  const registerUserRepo = new RegisterUserRepositoryPg();
  const userEnableRepo = new UserEnableRepositoryPg();
  const sourceResourceRepo = new SourceResourceRepositoryPg();

  return {
    bankData: {
      create: new CreateBankDataUseCase(bankDataRepo),
      get: new GetBankDataUseCase(bankDataRepo),
      list: new ListBankDataUseCase(bankDataRepo),
      update: new UpdateBankDataUseCase(bankDataRepo),
      delete: new DeleteBankDataUseCase(bankDataRepo)
    },
    address: {
      create: new CreateAddressUseCase(addressRepo),
      get: new GetAddressUseCase(addressRepo),
      list: new ListAddressesUseCase(addressRepo),
      update: new UpdateAddressUseCase(addressRepo),
      delete: new DeleteAddressUseCase(addressRepo)
    },
    cost: {
      create: new CreateCostUseCase(costRepo),
      get: new GetCostUseCase(costRepo),
      list: new ListCostsUseCase(costRepo),
      listByBank: new ListCostsByBankUseCase(costRepo),
      update: new UpdateCostUseCase(costRepo),
      delete: new DeleteCostUseCase(costRepo)
    },
    documentData: {
      create: new CreateDocumentDataUseCase(documentDataRepo),
      get: new GetDocumentDataUseCase(documentDataRepo),
      list: new ListDocumentDataUseCase(documentDataRepo),
      update: new UpdateDocumentDataUseCase(documentDataRepo),
      delete: new DeleteDocumentDataUseCase(documentDataRepo)
    },
    donationData: {
      create: new CreateDonationDataUseCase(donationDataRepo),
      get: new GetDonationDataUseCase(donationDataRepo),
      list: new ListDonationDataUseCase(donationDataRepo),
      listByLote: new ListDonationDataByLoteUseCase(donationDataRepo),
      update: new UpdateDonationDataUseCase(donationDataRepo),
      delete: new DeleteDonationDataUseCase(donationDataRepo)
    },
    expenseClassification: {
      create: new CreateExpenseClassificationUseCase(expenseClassificationRepo),
      get: new GetExpenseClassificationUseCase(expenseClassificationRepo),
      list: new ListExpenseClassificationsUseCase(expenseClassificationRepo),
      update: new UpdateExpenseClassificationUseCase(expenseClassificationRepo),
      delete: new DeleteExpenseClassificationUseCase(expenseClassificationRepo)
    },
    expenseData: {
      create: new CreateExpenseDataUseCase(expenseDataRepo),
      get: new GetExpenseDataUseCase(expenseDataRepo),
      list: new ListExpenseDataUseCase(expenseDataRepo),
      listByLote: new ListExpenseDataByLoteUseCase(expenseDataRepo),
      update: new UpdateExpenseDataUseCase(expenseDataRepo),
      delete: new DeleteExpenseDataUseCase(expenseDataRepo)
    },
    expenseDetail: {
      create: new CreateExpenseDetailUseCase(expenseDetailRepo),
      get: new GetExpenseDetailUseCase(expenseDetailRepo),
      list: new ListExpenseDetailUseCase(expenseDetailRepo),
      listByExpenseClassification: new ListExpenseDetailByExpenseClassificationUseCase(expenseDetailRepo),
      update: new UpdateExpenseDetailUseCase(expenseDetailRepo),
      delete: new DeleteExpenseDetailUseCase(expenseDetailRepo)
    },
    expenseDonationPaymentRegister: {
      create: new CreateExpenseDonationPaymentRegisterUseCase(expenseDonationPaymentRegisterRepo),
      list: new ListExpenseDonationPaymentRegisterUseCase(expenseDonationPaymentRegisterRepo),
      getByExpenseData: new GetExpenseDonationPaymentRegisterByExpenseDataUseCase(
        expenseDonationPaymentRegisterRepo
      ),
      getByPaymentRegister: new GetExpenseDonationPaymentRegisterByPaymentRegisterUseCase(
        expenseDonationPaymentRegisterRepo
      ),
      deleteByExpenseData: new DeleteExpenseDonationPaymentRegisterByExpenseDataUseCase(
        expenseDonationPaymentRegisterRepo
      ),
      deleteByPaymentRegister: new DeleteExpenseDonationPaymentRegisterByPaymentRegisterUseCase(
        expenseDonationPaymentRegisterRepo
      )
    },
    login: {
      create: new CreateLoginUseCase(loginRepo),
      get: new GetLoginUseCase(loginRepo),
      list: new ListLoginsUseCase(loginRepo),
      update: new UpdateLoginUseCase(loginRepo),
      delete: new DeleteLoginUseCase(loginRepo)
    },
    lote: {
      create: new CreateLoteUseCase(loteRepo),
      get: new GetLoteUseCase(loteRepo),
      list: new ListLotesUseCase(loteRepo),
      listByClient: new ListLotesByClientUseCase(loteRepo),
      update: new UpdateLoteUseCase(loteRepo),
      delete: new DeleteLoteUseCase(loteRepo)
    },
    originating: {
      create: new CreateOriginatingUseCase(originatingRepo),
      get: new GetOriginatingUseCase(originatingRepo),
      list: new ListOriginatingUseCase(originatingRepo),
      listByLote: new ListOriginatingByLoteUseCase(originatingRepo),
      update: new UpdateOriginatingUseCase(originatingRepo),
      delete: new DeleteOriginatingUseCase(originatingRepo)
    },
    party: {
      create: new CreatePartyUseCase(partyRepo),
      get: new GetPartyUseCase(partyRepo),
      list: new ListPartiesUseCase(partyRepo),
      update: new UpdatePartyUseCase(partyRepo),
      delete: new DeletePartyUseCase(partyRepo)
    },
    paymentRegister: {
      create: new CreatePaymentRegisterUseCase(paymentRegisterRepo),
      get: new GetPaymentRegisterUseCase(paymentRegisterRepo),
      list: new ListPaymentRegisterUseCase(paymentRegisterRepo),
      listByBank: new ListPaymentRegisterByBankUseCase(paymentRegisterRepo),
      update: new UpdatePaymentRegisterUseCase(paymentRegisterRepo),
      delete: new DeletePaymentRegisterUseCase(paymentRegisterRepo)
    },
    phone: {
      create: new CreatePhoneUseCase(phoneRepo),
      get: new GetPhoneUseCase(phoneRepo),
      list: new ListPhonesUseCase(phoneRepo),
      update: new UpdatePhoneUseCase(phoneRepo),
      delete: new DeletePhoneUseCase(phoneRepo)
    },
    president: {
      create: new CreatePresidentUseCase(presidentRepo),
      get: new GetPresidentUseCase(presidentRepo),
      list: new ListPresidentsUseCase(presidentRepo),
      update: new UpdatePresidentUseCase(presidentRepo),
      delete: new DeletePresidentUseCase(presidentRepo)
    },
    providerData: {
      create: new CreateProviderDataUseCase(providerDataRepo),
      get: new GetProviderDataUseCase(providerDataRepo),
      list: new ListProviderDataUseCase(providerDataRepo),
      update: new UpdateProviderDataUseCase(providerDataRepo),
      delete: new DeleteProviderDataUseCase(providerDataRepo)
    },
    qualificationFlow: {
      create: new CreateQualificationFlowUseCase(qualificationFlowRepo),
      get: new GetQualificationFlowUseCase(qualificationFlowRepo),
      list: new ListQualificationFlowsUseCase(qualificationFlowRepo),
      listByLote: new ListQualificationFlowsByLoteUseCase(qualificationFlowRepo),
      update: new UpdateQualificationFlowUseCase(qualificationFlowRepo),
      delete: new DeleteQualificationFlowUseCase(qualificationFlowRepo)
    },
    sourceResource: {
      create: new CreateSourceResourceUseCase(sourceResourceRepo),
      get: new GetSourceResourceUseCase(sourceResourceRepo),
      list: new ListSourceResourcesUseCase(sourceResourceRepo),
      listByLote: new ListSourceResourcesByLoteUseCase(sourceResourceRepo),
      listByBankData: new ListSourceResourcesByBankDataUseCase(sourceResourceRepo),
      update: new UpdateSourceResourceUseCase(sourceResourceRepo),
      delete: new DeleteSourceResourceUseCase(sourceResourceRepo)
    },
    registerUser: {
      create: new CreateRegisterUserUseCase(registerUserRepo),
      get: new GetRegisterUserUseCase(registerUserRepo),
      list: new ListRegisterUsersUseCase(registerUserRepo),
      listByLote: new ListRegisterUsersByLoteUseCase(registerUserRepo),
      update: new UpdateRegisterUserUseCase(registerUserRepo),
      delete: new DeleteRegisterUserUseCase(registerUserRepo)
    },
    userEnable: {
      create: new CreateUserEnableUseCase(userEnableRepo),
      get: new GetUserEnableUseCase(userEnableRepo),
      list: new ListUserEnablesUseCase(userEnableRepo),
      listByLote: new ListUserEnablesByLoteUseCase(userEnableRepo),
      update: new UpdateUserEnableUseCase(userEnableRepo),
      delete: new DeleteUserEnableUseCase(userEnableRepo)
    }
  };
}
