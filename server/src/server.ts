import app from "./app";
import { testDatabaseConnection } from "./config/database";
import { env } from "./config/env";

async function bootstrap(): Promise<void> {
  try {
    await testDatabaseConnection();

    app.listen(env.port, () => {
      console.log(
        `✓ Villa Platane API running on port ${env.port} [${env.nodeEnv}]`,
      );
    });
  } catch (error) {
    console.error("Unable to start Villa Platane API:", error);
    process.exit(1);
  }
}

void bootstrap();