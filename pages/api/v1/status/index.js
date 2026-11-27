import database from "infra/database.js";

async function status(request, response) {
  const updatedAt = new Date().toISOString();

  const databaseVersionResult = await database.query("SHOW server_version();");
  const databaseVersion = databaseVersionResult.rows[0].server.version;
  const databaseMaxConectionsResult = await database.query("SHOW max_connections;");
  const databaseMaxConnectionsValue = databaseMaxConectionsResult.rows[0].max_connections;

  response.status(200).json({
    Update_at: updatedAt,
    dependencies: {
      database: {
        version: databaseVersion,
        max_connections: parseInt(databaseMaxConnectionsValue),
  });
}
export default status;
