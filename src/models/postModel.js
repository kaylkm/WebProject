const db = require("../db");

exports.getAll = async () => {
  const { rows } = await db.query(
    `SELECT id, title, description, author, created_at, updated_at
     FROM posts
     ORDER BY created_at DESC`
  );
  return rows;
};

exports.getById = async (id) => {
  const { rows } = await db.query(
    `SELECT id, title, description, author, created_at, updated_at
     FROM posts
     WHERE id = $1`,
    [id]
  );
  return rows[0];
};

exports.create = async ({ title, description, author }) => {
  const { rows } = await db.query(
    `INSERT INTO posts (title, description, author)
     VALUES ($1, $2, $3)
     RETURNING id, title, description, author, created_at, updated_at`,
    [title, description, author]
  );
  return rows[0];
};

exports.update = async (id, { title, description, author }) => {
  const { rows } = await db.query(
    `UPDATE posts
     SET title = $1, description = $2, author = $3
     WHERE id = $4
     RETURNING id, title, description, author, created_at, updated_at`,
    [title, description, author, id]
  );
  return rows[0];
};

exports.remove = async (id) => {
  const { rowCount } = await db.query(
    `DELETE FROM posts WHERE id = $1`,
    [id]
  );
  return rowCount;
};
