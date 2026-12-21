Here we use Sequelize ORM
mysql2 is driver which orm used to communicate with DB 

npm i sequelize mysql2 
npm i -D sequelize-cli to generate most of things using cli
npx sequelize-cli init

it create 4 folders config models migrations seeders 
config = which database we are connecting all the logic written there
models = Write the Representation(Classes) of our tables or write a code of how are database table look like in DB
seeders = in the folder we can write to code to put dummy/seed data in our tables
migrations = is used to create versions of our db 
Migration only change structure of DB not the data
