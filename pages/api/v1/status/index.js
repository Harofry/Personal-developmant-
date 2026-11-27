import database from "infra/database.js";

async function status(request, response) {
  const updatedAt = new Date().toISOString();

  const databaseVersionResult = await database.query("SHOW server_version();");
  const databaseVersion = databaseVersionResult.rows[0].server.version;
  const databaseMaxConectionsResult = await database.query("SHOW max_connections;");
  const databaseMaxConnectionsValue = databaseMaxConectionsResult.rows[0].max_connections;
  const databaseOpenConnectionsResult = await database.query("SELECT count(*)::int FROM pg_stat_activity WHERE datname = 'localdb';");
  const databaseOpenConnectionsValue = databaseOpenConnectionsResult.rows.[0].count;

  response.status(200).json({
    Update_at: updatedAt,
    dependencies: {
      database: {
        version: databaseVersion,
        max_connections: parseInt(databaseMaxConnectionsValue),
        opened_connections: databaseOpenConnectionsValue,
  });
}
export default status;
