import type { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from "aws-lambda";
import { generateScript } from "@ext/script-engine";

export async function handler(event: APIGatewayProxyEventV2): Promise<APIGatewayProxyResultV2> {
  const url = event.queryStringParameters?.url;

  if (!url) {
    return json(400, { error: "Missing required query param: url" });
  }

  const result = generateScript({ url });

  // You may want to return as plain JS instead of JSON:
  // return { statusCode: 200, headers: { "content-type": "application/javascript" }, body: result.js };

  return json(200, result);
}

function json(statusCode: number, body: unknown): APIGatewayProxyResultV2 {
  return {
    statusCode,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store"
    },
    body: JSON.stringify(body)
  };
}
