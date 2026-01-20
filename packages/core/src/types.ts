export type ScriptRequest = {
  url: string;
  userId?: string;
};

export type ScriptResponse = {
  url: string;
  js: string;
  version: string;
};
