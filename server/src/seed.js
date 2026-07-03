import dotenv from 'dotenv'
dotenv.config()

import { pool } from './config/db.js'

const MOCK_USERS = [
  ['Emily', 'Johnson', 'emily.johnson@x.dummyjson.com', '+81 965-431-3024', 'Dooley, Kozey and Cronin', 'Sales Manager', 'United States', 'https://dummyjson.com/icon/emilys/128'],
  ['Michael', 'Williams', 'michael.williams@x.dummyjson.com', '+49 258-627-6644', 'Spinka - Dickinson', 'Support Specialist', 'United States', 'https://dummyjson.com/icon/michaelw/128'],
  ['Sophia', 'Brown', 'sophia.brown@x.dummyjson.com', '+81 210-652-2785', 'Schiller - Zieme', 'Accountant', 'United States', 'https://dummyjson.com/icon/sophiab/128'],
  ['James', 'Davis', 'james.davis@x.dummyjson.com', '+49 614-958-9364', 'Pagac and Sons', 'Research Analyst', 'United States', 'https://dummyjson.com/icon/jamesd/128'],
  ['Emma', 'Miller', 'emma.miller@x.dummyjson.com', '+91 759-776-1614', 'Graham - Gulgowski', 'Quality Assurance Engineer', 'United States', 'https://dummyjson.com/icon/emmaj/128'],
  ['Olivia', 'Wilson', 'olivia.wilson@x.dummyjson.com', '+91 607-295-6448', 'Pfannerstill Inc', 'Research Analyst', 'United States', 'https://dummyjson.com/icon/oliviaw/128'],
  ['Alexander', 'Jones', 'alexander.jones@x.dummyjson.com', '+61 260-824-4986', 'Dickens - Beahan', 'Web Developer', 'United States', 'https://dummyjson.com/icon/alexanderj/128'],
  ['Ava', 'Taylor', 'ava.taylor@x.dummyjson.com', '+1 458-853-7877', 'Nikolaus Inc', 'Chief Executive Officer', 'United States', 'https://dummyjson.com/icon/avat/128'],
  ['Ethan', 'Martinez', 'ethan.martinez@x.dummyjson.com', '+92 933-608-5081', 'Gorczany - Gottlieb', 'Legal Counsel', 'United States', 'https://dummyjson.com/icon/ethanm/128'],
  ['Isabella', 'Anderson', 'isabella.anderson@x.dummyjson.com', '+49 770-658-4885', 'Pollich - Hilpert', 'Chief Financial Officer', 'United States', 'https://dummyjson.com/icon/isabellad/128'],
  ['Liam', 'Garcia', 'liam.garcia@x.dummyjson.com', '+92 870-217-6201', 'Considine - Torp', 'Web Developer', 'United States', 'https://dummyjson.com/icon/liamg/128'],
  ['Mia', 'Rodriguez', 'mia.rodriguez@x.dummyjson.com', '+49 989-461-8403', 'Miller, Schowalter and Wisozk', 'Business Analyst', 'United States', 'https://dummyjson.com/icon/miar/128'],
  ['Noah', 'Hernandez', 'noah.hernandez@x.dummyjson.com', '+49 393-605-6968', 'Botsford, Marquardt and Roberts', 'Database Administrator', 'United States', 'https://dummyjson.com/icon/noahh/128'],
  ['Charlotte', 'Lopez', 'charlotte.lopez@x.dummyjson.com', '+44 373-953-5028', 'Zulauf and Sons', 'Chief Executive Officer', 'United States', 'https://dummyjson.com/icon/charlottem/128'],
  ['William', 'Gonzalez', 'william.gonzalez@x.dummyjson.com', '+81 905-252-7319', 'Spinka - Dickinson', 'Software Architect', 'United States', 'https://dummyjson.com/icon/williamg/128'],
  ['Avery', 'Perez', 'avery.perez@x.dummyjson.com', '+61 731-431-3457', 'Herzog Inc', 'Database Administrator', 'United States', 'https://dummyjson.com/icon/averyp/128'],
  ['Evelyn', 'Sanchez', 'evelyn.sanchez@x.dummyjson.com', '+1 623-880-6871', 'Predovic - Johns', 'Chief Financial Officer', 'United States', 'https://dummyjson.com/icon/evelyns/128'],
  ['Logan', 'Torres', 'logan.torres@x.dummyjson.com', '+81 507-434-8733', 'Jast - Nader', 'Data Analyst', 'United States', 'https://dummyjson.com/icon/logant/128'],
  ['Abigail', 'Rivera', 'abigail.rivera@x.dummyjson.com', '+91 228-363-7806', 'Prohaska - Thiel', 'Business Analyst', 'United States', 'https://dummyjson.com/icon/abigailr/128'],
  ['Jackson', 'Evans', 'jackson.evans@x.dummyjson.com', '+44 468-628-6686', 'Kuhlman LLC', 'Web Developer', 'United States', 'https://dummyjson.com/icon/jacksone/128'],
  ['Madison', 'Collins', 'madison.collins@x.dummyjson.com', '+81 259-957-5711', 'Mayer - Smitham', 'Chief Technology Officer', 'United States', 'https://dummyjson.com/icon/madisonc/128'],
  ['Elijah', 'Stewart', 'elijah.stewart@x.dummyjson.com', '+44 468-357-7872', 'Langworth Group', 'Business Analyst', 'United States', 'https://dummyjson.com/icon/elijahs/128'],
  ['Chloe', 'Morales', 'chloe.morales@x.dummyjson.com', '+92 468-541-7133', 'Grady LLC', 'Database Administrator', 'United States', 'https://dummyjson.com/icon/chloem/128'],
  ['Mateo', 'Nguyen', 'mateo.nguyen@x.dummyjson.com', '+1 341-597-6694', 'Spinka LLC', 'Business Analyst', 'United States', 'https://dummyjson.com/icon/mateon/128'],
  ['Harper', 'Kelly', 'harper.kelly@x.dummyjson.com', '+92 518-863-2863', 'Leffler, Rolfson and Becker', 'Business Development Manager', 'United States', 'https://dummyjson.com/icon/harpere/128'],
  ['Evelyn', 'Gonzalez', 'evelyn.gonzalez@x.dummyjson.com', '+61 708-508-4638', 'Tromp, Gaylord and Weber', 'Project Manager', 'United States', 'https://dummyjson.com/icon/evelyng/128'],
  ['Daniel', 'Cook', 'daniel.cook@x.dummyjson.com', '+44 254-761-6843', 'Morissette, Baumbach and Auer', 'Legal Counsel', 'United States', 'https://dummyjson.com/icon/danielc/128'],
  ['Lily', 'Lee', 'lily.lee@x.dummyjson.com', '+1 808-757-9867', 'Cremin Inc', 'Quality Assurance Engineer', 'United States', 'https://dummyjson.com/icon/lilyb/128'],
  ['Henry', 'Hill', 'henry.hill@x.dummyjson.com', '+1 240-833-4680', 'Gerlach, Funk and Schoen', 'Sales Manager', 'United States', 'https://dummyjson.com/icon/henryh/128'],
  ['Addison', 'Wright', 'addison.wright@x.dummyjson.com', '+1 514-384-3300', 'Kreiger Inc', 'Human Resources Manager', 'United States', 'https://dummyjson.com/icon/addisonw/128'],
]

const seed = async () => {
  try {
    console.log(`Seeding ${MOCK_USERS.length} users...`)


    const insertSql = `
      INSERT INTO users (first_name, last_name, email, phone, company_name, role, country, image)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        first_name = VALUES(first_name),
        last_name = VALUES(last_name)
    `

    for (const user of MOCK_USERS) {
      await pool.query(insertSql, user)
    }

    console.log('✅ Seed complete')
    process.exit(0)
  } catch (err) {
    console.error('❌ Seed failed:', err.message)
    process.exit(1)
  }
}

seed()
