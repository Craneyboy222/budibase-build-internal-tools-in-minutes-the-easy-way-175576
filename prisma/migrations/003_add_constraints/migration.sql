ALTER TABLE Users ADD CONSTRAINT chk_email CHECK (email LIKE '%@%.%');
ALTER TABLE Components ADD CONSTRAINT fk_datasources FOREIGN KEY (data_source_id) REFERENCES DataSources(id) ON DELETE SET NULL;
ALTER TABLE Templates ADD CONSTRAINT fk_projects FOREIGN KEY (project_id) REFERENCES Projects(id) ON DELETE CASCADE;