import postgres from "postgres";

const sql = postgres(process.env.DB_STRING);
export default sql