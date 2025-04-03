## Connecting to postgresql server
```bash
// enter shell 
psql -U your_username
// connecting to a database
psql -U your_username -d database_name
```

## Starting a postgresql server
```bash

```

## Inside psql, try these commands:

    \l — List all databases
    \c database_name — Connect to a database
    \dt — List all tables in the connected database
    \d table_name — Describe a table
    \q — Exit psql

## Creating a Database and User

To create a database:
```sql
    CREATE DATABASE mydb;
```

To create a user and grant privileges:
```sql
CREATE USER saikat WITH PASSWORD 'saikat_password';
GRANT ALL PRIVILEGES ON DATABASE epublication TO saikat;
```

## Start postgresql server locally
```bash
sudo systemctl status postgresql.service
sudo -u postgres initdb --locale=C.UTF-8 --encoding=UTF8 -D /var/lib/postgres/data
sudo systemctl start postgresql
sudo systemctl enable postgresql
sudo systemctl status postgresql

```

## Entering into the database
```bash
// postgresql shell
sudo -u postgres psql

// specific database
psql -U postgres -d mydb

// remote database
psql -h remote_host -U remote_user -d remote_db
```

## For Public schema permission
```sql
sudo -u postgres psql
\c mydb postgres
--  You are not connected to mydb 
GRANT ALL ON SCHEMA public TO saikat;
```


## Flashing
Passport authentication failure/success direct make a GET request, thus request.body becores empty. So need to get the body before the auth ( in validation ) or add a success method removing successUrl or maybe a failure method ( could not add this one ).