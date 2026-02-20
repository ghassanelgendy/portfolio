-- Migration: Insert certifications
-- Date: 2026-02-20
-- Description: Adds certifications with badge images
-- Note: You may need to adjust issuer, issue_date, expires_at, and verify_url fields as needed

-- Insert certifications (only if they don't already exist)
INSERT INTO certs (name, issuer, badge_url, status, sort_order, tags)
SELECT 
    'Huawei Certified Cloud Developer Associate – Big Data',
    'Huawei',
    'https://ghassans-portfolio-assets.s3.us-east-1.amazonaws.com/portfolio/experience/certs/hbigdata.jpeg',
    'published',
    1,
    ARRAY['Huawei', 'Cloud', 'Big Data', 'Developer']
WHERE NOT EXISTS (
    SELECT 1 FROM certs WHERE name = 'Huawei Certified Cloud Developer Associate – Big Data'
);

INSERT INTO certs (name, issuer, badge_url, status, sort_order, tags)
SELECT 
    'Huawei Certified Cloud Developer Associate – IT Essentials',
    'Huawei',
    'https://ghassans-portfolio-assets.s3.us-east-1.amazonaws.com/portfolio/experience/certs/htechessentials.jpeg',
    'published',
    2,
    ARRAY['Huawei', 'Cloud', 'IT Essentials', 'Developer']
WHERE NOT EXISTS (
    SELECT 1 FROM certs WHERE name = 'Huawei Certified Cloud Developer Associate – IT Essentials'
);

INSERT INTO certs (name, issuer, badge_url, status, sort_order, tags)
SELECT 
    'DevOps Foundations Summer Camp NTI',
    'NTI',
    'https://ghassans-portfolio-assets.s3.us-east-1.amazonaws.com/portfolio/experience/certs/sprintsdevops.jpeg',
    'published',
    3,
    ARRAY['NTI', 'DevOps', 'Foundations']
WHERE NOT EXISTS (
    SELECT 1 FROM certs WHERE name = 'DevOps Foundations Summer Camp NTI'
);

INSERT INTO certs (name, issuer, badge_url, status, sort_order, tags)
SELECT 
    'Cloud Services Management and Operation',
    'NTI',
    'https://ghassans-portfolio-assets.s3.us-east-1.amazonaws.com/portfolio/experience/certs/nticloudmanagement.jpeg',
    'published',
    4,
    ARRAY['NTI', 'Cloud', 'Management', 'Operations']
WHERE NOT EXISTS (
    SELECT 1 FROM certs WHERE name = 'Cloud Services Management and Operation'
);
