import { chromium } from "playwright";

type Device = "mobile" | "desktop";

interface Options {
  count: number;
  url?: string;
  urls: string[];
  device: Device;
  width: number;
  height: number;
}

function getArg(name: string): string | undefined {
  const args = process.argv.slice(2);
  const index = args.indexOf(name);
  if (index === -1) {
    return undefined;
  }

  return args[index + 1];
}

function getArgs(name: string): string[] {
  const args = process.argv.slice(2);
  const index = args.indexOf(name);

  if (index === -1) {
    return [];
  }

  const values: string[] = [];

  for (let i = index + 1; i < args.length; i++) {
    if (args[i].startsWith("--")) {
      break;
    }

    values.push(args[i]);
  }

  return values;
}

function getNumberArg(
  name: string,
  defaultValue: number
): number {
  const value = getArg(name);

  if (!value) {
    return defaultValue;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw new Error(`${name} debe ser un número`);
  }

  return parsed;
}

function getDevice(): Device {
  const device = getArg("--device") ?? "desktop";

  if (device !== "mobile" && device !== "desktop") {
    throw new Error(
      '--device debe ser "mobile" o "desktop"'
    );
  }

  return device;
}

function parseOptions(): Options {
  const device = getDevice();

  const defaultDimensions =
    device === "mobile"
      ? {
        width: 390,
        height: 844,
      }
      : {
        width: 1440,
        height: 900,
      };

  const count = getNumberArg("--count", 1);

  if (!Number.isInteger(count) || count < 1) {
    throw new Error(
      "--count debe ser un número entero mayor a 0"
    );
  }

  const url = getArg("--url");
  const urls = getArgs("--urls");

  if (!url && urls.length === 0) {
    throw new Error(
      "Tenés que especificar --url o --urls"
    );
  }

  if (url && urls.length > 0) {
    throw new Error(
      "Usá --url o --urls, no ambos"
    );
  }

  const width = getNumberArg(
    "--width",
    defaultDimensions.width
  );

  const height = getNumberArg(
    "--height",
    defaultDimensions.height
  );

  if (width <= 0 || height <= 0) {
    throw new Error(
      "--width y --height deben ser mayores a 0"
    );
  }

  return {
    count,
    url,
    urls,
    device,
    width,
    height,
  };
}

function getUrlForBrowser(
  options: Options,
  index: number
): string {
  if (options.url) {
    return options.url;
  }

  if (options.urls[index]) {
    return options.urls[index];
  }

  throw new Error(
    `No existe una URL para el navegador ${index + 1}`
  );
}

async function main() {
  const options = parseOptions();

  console.log("");
  console.log("🚀 Browser Launcher");
  console.log("");
  console.log(`Cantidad: ${options.count}`);
  console.log(`Device: ${options.device}`);
  console.log(
    `Viewport: ${options.width}x${options.height}`
  );
  console.log("");

  const browser = await chromium.launch({
    headless: false,
  });

  const contexts = [];

  for (let i = 0; i < options.count; i++) {
    const context = await browser.newContext({
      viewport: {
        width: options.width,
        height: options.height,
      },
    });

    contexts.push(context);

    const page = await context.newPage();

    const url = getUrlForBrowser(options, i);

    console.log(
      `🌐 Browser ${i + 1} → ${url}`
    );

    await page.goto(url);
  }

  console.log("");
  console.log(
    `✅ ${options.count} navegadores abiertos`
  );
  console.log("");
  console.log(
    "Presioná Ctrl+C para cerrar todos."
  );
  console.log("");

  process.on("SIGINT", async () => {
    console.log("");
    console.log("Cerrando navegadores...");

    await browser.close();

    process.exit(0);
  });

  // Evita que Node termine mientras las ventanas están abiertas.
  await new Promise(() => { });
}

main().catch((error) => {
  console.error("");
  console.error("❌ Error:");
  console.error(error.message);
  process.exit(1);
});