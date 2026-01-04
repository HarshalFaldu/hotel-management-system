# Node Express Mongo Full Stack Structure

​

### 1. Install / Upgrade Node (v22.11.0)

```
sudo apt update
sudo apt install nodejs
sudo apt install npm
```

### 2. Install mongo db (v4.4)

```
curl -fsSL https://www.mongodb.org/static/pgp/server-4.4.asc | sudo apt-key add -
sudo systemctl start mongod
sudo systemctl status mongod
```

For more details: https://www.digitalocean.com/community/tutorials/how-to-install-mongodb-on-ubuntu-18-04-source
​

### 3. Clone repository to your local

git clone https://github.com/HarshalFaldu/hotel-management-system.git

### 4. Set environments

Add following varaibles in env files
​`
Copy env file from .example.env to .env file and set the required variables
​`

### 5. Install Dependencies

To install dependencies, run following command in your terminal.
**Note: Terminal path must be project directory's root path**

```
npm install
```

### 6. SEED Database

To set admin credentials you need to seed the data

```
npm run seed
```

​

### RUN

In your project root open terminal and run following command to run the project

```
npm run start
```
