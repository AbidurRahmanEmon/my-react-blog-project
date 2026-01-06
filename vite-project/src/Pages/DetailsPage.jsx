import React,{useState,useEffect} from 'react';
import Layout from '../Layout/Layout.jsx';
import { useParams } from 'react-router-dom';
import Loader from '../Component/Loader.jsx';
import { postDetails } from '../APIRequest/APIRequest.js';
import BlogDetails from '../Component/BlogDetails.jsx';


const DetailsPage = () => {
       let {postID} = useParams();
        let [list,setList] = useState(null);
         useEffect(()=>{
             (async()=>{
               let res =await postDetails(postID );
                setList(res);
             })()   
        
            },[postID])



    return (
        <Layout>
            {list===null?<Loader/>:<BlogDetails list={list}/>}
        </Layout>
    );
};

export default DetailsPage;