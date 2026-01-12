const fs = require('fs');
const express = require('express');
const morgan = require('morgan');
const tourRouter = require('project/routes/tourRoutes.js');
const userRouter = require('project/routes/userRoutes.js');

const app = express();
//middlewares
app.use(morgan('dev'));
app.use(express.json());

app.use((req, res, next) => {
  console.log('Hello from the middleware ');
  next();
});

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});

const getAllTour = (req, res) => {
  console.log(req.requestTime);
  res.status(200).json({
    status: 'success',
    requestedAt: req.requestTime,
    results: tours.length,
    data: {
      tours,
    },
  });
};
const creatTour = (req, res) => {
  const newID = tours[tours.length - 1].id + 1;
  const newTour = Object.assign({ id: newID }, req.body);
  tours.push(newTour);
  fs.writeFile(
    `${__dirname}/dev-data/data/tours-simple.json`,
    JSON.stringify(tours),
    (err) => {
      res.status(201).json({
        status: 'success',
        data: {
          tour: newTour,
        },
      });
    }
  );
};

//Routes

app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);

// We start the server
const port = 3000;

app.listen(port, () => {
  console.log(`app running on port${port}...`);
});
