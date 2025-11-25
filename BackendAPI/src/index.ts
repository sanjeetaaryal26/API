import express,{Application,Request,Response} from 'express';
const app:Application=express();
const port:number=3000;

app.get('/',(req:Request,res:Response)=>{
    res.send('Hello, World!');
});

app.get('/api/data',(req:Request,res:Response)=>{
    const books =[{id:'B-1',name:'Harry Potter'}]
    return res.status(200).json(books);
}
);
app.listen(
    port,
    ()=>{
        console.log(`Server is running at http://localhost:${port}`);
    }
);
