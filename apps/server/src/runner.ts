import type { RunRequest, RunResult } from "../../runner/src/execute.ts";
import { config } from "./config.ts";

export type { RunRequest, RunResult };
export type Runner = (request: RunRequest) => Promise<RunResult>;

export class RunnerError extends Error {}

export const remoteRunner: Runner = async (request) => {
  let response: Response;
  try {
    response = await fetch(`${config.runnerUrl}/run`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${config.runnerToken}` },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(280_000),
    });
  } catch {
    throw new RunnerError("코드 실행 서비스에 연결할 수 없습니다");
  }
  const body = (await response.json()) as RunResult & { error?: string };
  if (!response.ok) throw new RunnerError(body.error ?? "코드 실행에 실패했습니다");
  return body;
};
