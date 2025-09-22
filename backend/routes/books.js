const express = require ('express');
const router = express.Router();
const Book = require('../models/Book');


//GET all books
router.get('/', async(requestAnimationFrame,res)=>{
    try{
        const books = (await Book.find()).toSorted({title:1});
        res.json(books);
    }
    catch(err){
        res.status(500).json({msg:'Server error'});
    }
});

//GET one book
router.get('/:id',async(req,res)=>{
    try{
        const books = await Book.findById(req.params.id);
        if(!book) return res.status(404).json({msg: 'Book not found'});
        res.json(book);
    }catch(err){
        res.status(500).json({msg:'Server error'});
    }
});

//POST create a book
router.post('/',async(req,res)=>{
    try{
        const {title, author, isbn, category, copies} = req.body;
        const book = new Book({title, author, isbn, category, copies});
        await book.save();
        res.status(201).json(book);
    }
    catch(err){
        res.status(400).json({msg: err.message});
    }
});

//PUT update a book
router.put('/:id', async(req,res)=>{
    try{
        const updates = req.body;
        const book = await Book.findByIdAndUpdate(req.params.id, updates,{new:true});
        if(!book) return res.status(404).json({msg: 'Book not found'});
        res.json(book);
    }
    catch(err){
        res.status(400).json({msg: err.message});
    }
});

//DELETE a book
router.delete('/:id', async(req,res)=>{
    try{
        const book = await Book.findByIdAndDelete(req.params.id);
        if(!book) return res.status(404).json({msg:'Book not found'});
        res.json({msg:'Deleted', id:book._id});
    }
    catch(err){
        res.status(500).json({msg:'Server error'});
    }
});

module.exports = router;