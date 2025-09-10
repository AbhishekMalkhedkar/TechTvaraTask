import express from 'express';
import supabase from '../config/db.js';
import { log } from 'console';

const InterviewRouter = express.Router();

InterviewRouter.get('/getData', async (req,res) => {
    try{

        const { data, error } = await supabase
                            .from('Interview_Tests')
                            .select('*');

        res.json({data : data})

    }catch(err){
        console.log(err);
        res.status(500).json({message : 'Something went wrong'})
        
    }
});

InterviewRouter.post('/addData', async (req,res) => {
    try{

        const {name, field_1, field_2, field_3} = req.body;

        const { error } = await supabase
                                .from('countries')
                                .insert({ name, field_1, field_2, field_3 });

        if(error.status === 201 ){ res.json({message : statusText}) }
        else{
            console.log(error);
            
        }
        
    }catch(err){
        console.log(err);
        res.status(500).json({message : 'Something went wrong'})
        
    }
})

export default InterviewRouter;
