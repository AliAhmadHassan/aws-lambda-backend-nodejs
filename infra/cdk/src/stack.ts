import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as apigwv2 from "aws-cdk-lib/aws-apigatewayv2";
import * as apigwv2Integrations from "aws-cdk-lib/aws-apigatewayv2-integrations";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as path from "path";
import * as secretsmanager from "aws-cdk-lib/aws-secretsmanager";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import { Duration } from "aws-cdk-lib";

export class ChromeExtBackendStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const dbUrlSecret = secretsmanager.Secret.fromSecretNameV2(
      this,
      "DatabaseUrlSecret",
      "essent-rpa/prod/DATABASE_URL"
    );

    const vpc = ec2.Vpc.fromLookup(this, "ExistingVpc", {
      vpcId: "vpc-08b5cb6f",
    });

    const subnetA = ec2.Subnet.fromSubnetId(this, "SubnetA", "subnet-925dabc9");
    const subnetB = ec2.Subnet.fromSubnetId(this, "SubnetB", "subnet-53e00b35");

    const lambdaSg = ec2.SecurityGroup.fromSecurityGroupId(
      this,
      "LambdaSg",
      "sg-02c133f61d65f801f",
      { mutable: false }
    );

    const adminFn = new NodejsFunction(this, "AdminApiFn", {
      runtime: lambda.Runtime.NODEJS_20_X,
      entry: path.join(process.cwd(), "../../apps/api-admin/src/handler.ts"),
      handler: "handler",
      timeout: Duration.seconds(30),
      memorySize: 512,
      vpc,
      vpcSubnets: { subnets: [subnetA, subnetB] },
      securityGroups: [lambdaSg],
      allowPublicSubnet: true,
      bundling: {
        target: "node20",
        sourceMap: true,

        // KEY: copy prisma binaries + client into the output
        commandHooks: {
          beforeBundling() {
            return [];
          },
          beforeInstall() {
            return [];
          },
          afterBundling(inputDir: string, outputDir: string) {
            return [
              `node "${inputDir}/infra/cdk/scripts/copy-prisma-assets.cjs" "${inputDir}" "${outputDir}"`,
            ];
          },
        },
      },
    });

    const getScriptFn = new NodejsFunction(this, "GetScriptFn", {
      runtime: lambda.Runtime.NODEJS_20_X,
      entry: path.join(
        process.cwd(),
        "../../apps/api-get-script/src/handler.ts"
      ),
      handler: "handler",
      bundling: { target: "node20", sourceMap: true },
    });

    dbUrlSecret.grantRead(adminFn);
    dbUrlSecret.grantRead(getScriptFn);

    adminFn.addEnvironment(
      "PRISMA_QUERY_ENGINE_LIBRARY",
      "/var/task/.prisma/client/libquery_engine-rhel-openssl-3.0.x.so.node"
    );

    adminFn.addEnvironment(
      "DATABASE_URL",
      dbUrlSecret.secretValue.unsafeUnwrap()
    );

    adminFn.addEnvironment("AWS_NODEJS_CONNECTION_REUSE_ENABLED", "1");

    getScriptFn.addEnvironment(
      "DATABASE_URL",
      dbUrlSecret.secretValue.unsafeUnwrap()
    );

    getScriptFn.addEnvironment("AWS_NODEJS_CONNECTION_REUSE_ENABLED", "1");

    const httpApi = new apigwv2.HttpApi(this, "HttpApi", {
      apiName: "chrome-ext-backend",
    });

    httpApi.addRoutes({
      path: "/script",
      methods: [apigwv2.HttpMethod.GET],
      integration: new apigwv2Integrations.HttpLambdaIntegration(
        "GetScriptIntegration",
        getScriptFn
      ),
    });

    // IMPORTANT: add routes to API Gateway
    httpApi.addRoutes({
      path: "/admin/{proxy+}",
      methods: [apigwv2.HttpMethod.ANY],
      integration: new apigwv2Integrations.HttpLambdaIntegration(
        "AdminApiIntegration",
        adminFn
      ),
    });

    // Optional but helpful: also match exactly /admin (without trailing /something)
    httpApi.addRoutes({
      path: "/admin",
      methods: [apigwv2.HttpMethod.ANY],
      integration: new apigwv2Integrations.HttpLambdaIntegration(
        "AdminApiIntegrationRoot",
        adminFn
      ),
    });

    new cdk.CfnOutput(this, "ApiUrl", { value: httpApi.apiEndpoint });
  }
}
