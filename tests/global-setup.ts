import { SMTPServer } from "smtp-server";
import { setSmtpServer } from "./smtp-state";

export default async function globalSetup() {
  const server = new SMTPServer({
    authOptional: true,
    // Local mock only: smtp-server's bundled self-signed certificate has expired,
    // so skip the STARTTLS upgrade instead of failing every send.
    disabledCommands: ["STARTTLS"],
    allowInsecureAuth: true,
    onAuth(auth, _session, callback) {
      callback(null, { user: auth.username });
    },
    onData(stream, _session, callback) {
      let data = "";
      stream.on("data", (chunk: Buffer) => {
        data += chunk.toString("utf8");
      });
      stream.on("end", () => {
        callback(data.includes("FAIL_SUBMIT") ? new Error("Mocked SMTP failure") : null, "OK");
      });
    },
  });

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(2525, "127.0.0.1", () => {
      server.off("error", reject);
      resolve();
    });
  });

  setSmtpServer(server);
}
