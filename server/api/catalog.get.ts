// Optional snapshot for offline static generation with NUXT_PUBLIC_API=/api.
import catalog from "../../server-api/data.json";
export default defineEventHandler(() => catalog);

