import { useEffect, useState } from "react";
import axios from "axios";
import PostsContainer from "./PostsContainer";
import PostForm from "./PostForm";

export default function FakeApiApp() {
    //states
    const [posts, setPosts] = useState([]);
    const [formData, setFormData] = useState({
        title: "",
        body: ""
    });
    const [postResponse, setPostResponse] = useState("");
    //useEffect to fetch data on component mount
    useEffect(() => {
        fetchPosts();
    }, [postResponse]);
    //handler to fetch posts
    //GET request
const fetchPosts = async () => {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
        console.log(response.data);
        setPosts(response.data);
    } catch (error) {
        console.log(error.message);
    }};
    //HANDLE SUMBIT
    const handleOnSubmit = async (e) => {
        e.preventDefault();
        try { 
            const response =
            await axios.post("https://jsonplaceholder.typicode.com/posts", formData);
            setPosts((prevPosts) => [response.data, ...prevPosts]);
            setFormData({ title: "", body: "" });
            console.log(response.data);

        } catch (error) {
            console.log(error.message);
        }
    };

    //HANDLE THE ONCHANGE

    const handleOnChange = (e) => {
        setFormData((prevData) => {
            return { ...prevData, [e.target.name]: e.target.value };
        });
    };
    
    //render

    return (
    <div>
        <PostForm title={formData.title} body={formData.body}
        handleOnSubmit={handleOnSubmit}
        handleOnChange={handleOnChange}
        />
        <PostsContainer posts={posts} />
    </div>
     );
    }




//     const URL = "https://jsonplaceholder.typicode.com/posts";
//     const [quote, setQuote] = useState({title: "",text: "", });
//     const [isLoading, setIsLoading] = useState(true);

//     useEffect(() => {
//         fetchQuote();
//     }, []);

//     const fetchQuote = async () => {
//         const response = await fetch(URL);
//         const data = await response.json();
//         console.log(data);
//         setQuote({title: "Title: " + data[0].title, text: data[0].body, });
//         setIsLoading(false);
//     };
// //fetchQuote();

//     return (
//     <div>
//         <h1>Fake Api App</h1>
//        {isLoading && <h2>Loading...</h2>}
//         <p>{quote.title}</p>
//         <p>{quote.text}</p>
        
//         <button onClick={() => fetchQuote()}>Add</button>
//     </div>
//     );
// }