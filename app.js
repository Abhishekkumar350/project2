const fs = require('fs');
const express = require('express');

const app = express();
app.use(express.json());
//routing in express and http methods
//app.get('/', (req, res) => {
//  res.status(200).send('Hello from the server side!');
//});

//app.post('/', (req, res) => {
// res.send('You can post here');
//});
const tours = JSON.parse(
  fs.readFileSync(`${__dirname}/dev-data/data/tours-simple.json`)
);
app.get('/api/v1/tours/:id?', (req, res) => {
  const id = req.params.id * 1;
  const tour = tours.find((el) => el.id === id);
  console.log(req.params);
  res.status(200).json({
    status: 'success',

    data: {
      tour,
    },
  });
});

app.post('/api/v1/tours', (req, res) => {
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
});
const port = 3000;

app.listen(port, () => {
  console.log(`app running on port${port}...`);
});
