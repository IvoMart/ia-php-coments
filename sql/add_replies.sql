-- Active: 1791647841198@@127.0.0.1@3306@app_comentarios
USE app_comentarios;

-- Ejecutar una sola vez en bases creadas antes de incorporar respuestas.
ALTER TABLE comments
    ADD COLUMN parent_id INT NULL,
    ADD CONSTRAINT fk_comments_parent
        FOREIGN KEY (parent_id) REFERENCES comments(id) ON DELETE CASCADE;
