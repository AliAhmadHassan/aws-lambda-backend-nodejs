import { handle } from "hono/aws-lambda";
import { buildContainer } from "./di/container.js";
import { createHttpApp } from "./http.js";
import { addressRoutes } from "./routes/address.routes.js";
import { bankDataRoutes } from "./routes/bank-data.routes.js";
import { costRoutes } from "./routes/cost.routes.js";
import { documentDataRoutes } from "./routes/document-data.routes.js";
import { donationDataRoutes } from "./routes/donation-data.routes.js";
import { expenseClassificationRoutes } from "./routes/expense-classification.routes.js";
import { expenseDataRoutes } from "./routes/expense-data.routes.js";
import { expenseDetailRoutes } from "./routes/expense-detail.routes.js";
import { expenseDonationPaymentRegisterRoutes } from "./routes/expense-donation-payment-register.routes.js";
import { loginRoutes } from "./routes/login.routes.js";
import { loteRoutes } from "./routes/lote.routes.js";
import { originatingRoutes } from "./routes/originating.routes.js";
import { partyRoutes } from "./routes/party.routes.js";
import { paymentRegisterRoutes } from "./routes/payment-register.routes.js";
import { phoneRoutes } from "./routes/phone.routes.js";
import { presidentRoutes } from "./routes/president.routes.js";
import { providerDataRoutes } from "./routes/provider-data.routes.js";
import { qualificationFlowRoutes } from "./routes/qualification-flow.routes.js";
import { registerUserRoutes } from "./routes/register-user.routes.js";
import { userEnableRoutes } from "./routes/user-enable.routes.js";

const app = createHttpApp();
const container = buildContainer();

app.route("/admin/addresses", addressRoutes(container));
app.route("/admin/bank-data", bankDataRoutes(container));
app.route("/admin/costs", costRoutes(container));
app.route("/admin/document-data", documentDataRoutes(container));
app.route("/admin/donation-data", donationDataRoutes(container));
app.route("/admin/expense-classifications", expenseClassificationRoutes(container));
app.route("/admin/expense-data", expenseDataRoutes(container));
app.route("/admin/expense-details", expenseDetailRoutes(container));
app.route(
  "/admin/expense-donation-payment-registers",
  expenseDonationPaymentRegisterRoutes(container)
);
app.route("/admin/logins", loginRoutes(container));
app.route("/admin/lotes", loteRoutes(container));
app.route("/admin/originating", originatingRoutes(container));
app.route("/admin/parties", partyRoutes(container));
app.route("/admin/payment-registers", paymentRegisterRoutes(container));
app.route("/admin/phones", phoneRoutes(container));
app.route("/admin/presidents", presidentRoutes(container));
app.route("/admin/provider-data", providerDataRoutes(container));
app.route("/admin/qualification-flows", qualificationFlowRoutes(container));
app.route("/admin/register-users", registerUserRoutes(container));
app.route("/admin/user-enables", userEnableRoutes(container));

export const handler = handle(app);
