-- +goose Up
CREATE TABLE blogs_blogpost (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title VARCHAR(200) NOT NULL,
    text TEXT NOT NULL,
    date_added DATETIME NOT NULL,
    owner_id INTEGER NOT NULL REFERENCES auth_user(id) ON DELETE CASCADE
);

CREATE INDEX blogs_blogpost_owner_id ON blogs_blogpost(owner_id);

-- +goose Down
DROP TABLE blogs_blogpost;
