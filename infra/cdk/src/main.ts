import "source-map-support/register.js";
import * as cdk from "aws-cdk-lib";
import { ChromeExtBackendStack } from "./stack.js";

const app = new cdk.App();

new ChromeExtBackendStack(app, "ChromeExtBackendStack", {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION
  }
});
