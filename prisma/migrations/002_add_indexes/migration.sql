CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_projects_name ON Projects(name);
CREATE INDEX idx_components_name ON Components(name);
CREATE INDEX idx_datasources_name ON DataSources(name);
CREATE INDEX idx_activitylogs_user_id ON ActivityLogs(user_id);