import React, { useEffect, useState } from 'react'

const FetchData = () => {
    const API = "https://jsonplaceholder.typicode.com/todos";

    const [data, setData] = useState([]);

    async function getData(){
        try{
           const response = await fetch(API);
        //    console.log(response);
           if(response.ok){
            const responseData = await response.json();
           console.log(responseData);
            setData(responseData);
           }
        }catch(error){
            console.log(error);
        }
    }
    useEffect(() => {
        getData();
    }, []);
  return (
    
    <div>
        <table>
        <tr>
            <th>Id</th>
            <th>title</th>
            <th>completed</th>
        </tr>
        <tbody>
                 {data.map((item) => (
                <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>{item.completed ? "Yes" : "No"}</td> 
            </tr>
         ))}
         </tbody>
        </table>
    </div>
  )
}

export default FetchData
