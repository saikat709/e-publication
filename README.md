## Commands Used in Project Setup
```bash
npm install express ejs express-session sequelize pg pg-hstore passport passport-local passport-google-oauth20 bcryptjs dotenv connect-flash express-validator

npm install --save-dev typescript ts-node nodemon @types/node @types/express @types/bcryptjs @types/passport @types/passport-local @types/passport-google-oauth20 @types/express-session @types/connect-flash

// setup typescript
npx tsc --init


// Setup Sequelize with PostgreSQL
npm install --save-dev sequelize-cli
npx sequelize-cli init
npx sequelize-cli model:generate --name User --attributes name:string,email:string,password:string,googleId:string
npx sequelize-cli db:migrate

```


### tsconfig.json
```json
{
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "moduleResolution": "node",
    "esModuleInterop": true,
    "strict": true
  }
}
```

### Generate Webpush-valid keys
```bash
npm install --save web-push
npx web-push generate-vapid-keys --json
```
<!-- // npx ts-node src/index.ts -->