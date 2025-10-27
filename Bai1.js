const express = require('express');
const app = express();

const todoRouter = require('./routers/todos');
const userRouter = require('./routers/users');

app.use(express.json());
app.use('/todos', todoRouter);
app.use('/users', userRouter);

app.listen(3000, function() {
  console.log("Ready to connect on port 3000");
});
