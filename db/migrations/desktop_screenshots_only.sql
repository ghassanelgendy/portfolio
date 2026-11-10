-- Desktop screenshots only (no vertical phone screenshots).
update projects set images = '[{"url":"/projects/lifeos-desktop.jpg","alt":"lifeOS landing page"}]'::jsonb where slug = 'lifeos';
update projects set images = '[{"url":"/projects/sakina-desktop.jpg","alt":"Sakina home screen"}]'::jsonb where slug = 'sakina';
update projects set images = '[{"url":"/projects/servixa-desktop.jpg","alt":"The Servixa IT website"}]'::jsonb where slug = 'servixa-it-platform';
update projects set images = '[{"url":"/projects/tender-radar-desktop.jpg","alt":"The tender radar dashboard"}]'::jsonb where slug = 'tender-radar';
