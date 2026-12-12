import { readdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import concurrently from "concurrently";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const datosDir = path.join(rootDir, "datos");

// Buscar archivos .json en datos/
const archivos = readdirSync(datosDir).filter(f => f.endsWith(".json"));

if (archivos.length === 0) {
  console.error("❌ No se encontró ningún archivo .json en la carpeta 'datos/'.");
  console.error("   Asegúrate de colocar tu archivo JSON ahí.");
  process.exit(1);
}

if (archivos.length > 1) {
  console.error("❌ Hay más de un .json en 'datos/'. Deja solo el tuyo:");
  archivos.forEach(a => console.error(`   - ${a}`));
  process.exit(1);
}

const jsonFile = path.join(datosDir, archivos[0]);
console.log(`Usando: datos/${archivos[0]}`);

concurrently([
  { name: "vite", command: "vite", prefixColor: "cyan" },
  { name: "api", command: `json-server --watch "${jsonFile}" --port 3000`, prefixColor: "green" }
]);
