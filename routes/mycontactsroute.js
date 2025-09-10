// const express = require('express');
// const {getAllData , getSingleData , postData , putData , deleteData} = require('../controllers/contactController')
// const router = express.Router();

// router.get("/", getAllData)

// router.get('/:id' , getSingleData)

// router.post("/",postData)

// router.put('/:id',putData)

// router.delete('/:id',deleteData)

// module.exports = router;



const express = require('express');
const { getAllData, getSingleData, postData, putData, deleteData } = require('../controllers/contactController');
const router = express.Router();

router.get("/",getAllData)

router.get('/:id' , getSingleData)

router.post("/", postData);

router.put("/:id",putData)

router.delete('/:id' , deleteData)

module.exports = router;
