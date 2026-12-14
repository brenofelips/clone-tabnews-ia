import { spawn } from "node:child_process";
import { once } from "node:events";

const nextBin = "node_modules/next/dist/bin/next";

export default async function setup(project) {
  const server = spawn(process.execPath, [nextBin, "start", "-p", "0"], {
    env: { ...process.env, NODE_ENV: "production" },
    stdio: ["ignore", "pipe", "inherit"],
  });
  const exited = once(server, "exit");

  async function stop() {
    server.kill();
    await exited;
  }

  try {
    project.provide("baseUrl", await waitForUrl(server));
  } catch (error) {
    await stop();
    throw error;
  }

  return stop;
}

function waitForUrl(server) {
  return new Promise((resolve, reject) => {
    let output = "";
    const timer = setTimeout(() => reject(new Error(`O servidor não iniciou em 30s:\n${output}`)), 30_000);

    server.stdout.on("data", (chunk) => {
      output += chunk;
      const url = output.match(/http:\/\/localhost:\d+(?=\s)/)?.[0];
      if (url && output.includes("Ready")) {
        clearTimeout(timer);
        resolve(url);
      }
    });

    server.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`O servidor encerrou antes de iniciar (código ${code}):\n${output}`));
    });
  });
}
