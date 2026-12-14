import { getSmtpServer, setSmtpServer } from "./smtp-state";

export default async function globalTeardown() {
  const server = getSmtpServer();
  if (!server) return;
  await new Promise<void>((resolve) => server.close(() => resolve()));
  setSmtpServer(undefined);
}
