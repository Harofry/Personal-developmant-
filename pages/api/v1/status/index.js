import database from "infra/database.js";

async function status(request, response) {
  const updatedAt = new Date().toISOString();

  const databaseVersionResult = await database.query("SHOW server_version();");
  const databaseVersion = databaseVersionResult.rows[0].server.version;

  response.status(200).json({
    Update_at: updatedAt,
    dependencies: {
      database: {
        version: databaseVersion,
  });
}
export default status;
