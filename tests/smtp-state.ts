import type { SMTPServer } from "smtp-server";

let server: SMTPServer | undefined;

export function setSmtpServer(value: SMTPServer | undefined) {
  server = value;
}

export function getSmtpServer() {
  return server;
}
