//AddCreator page to allow the user to add a new content creator
import { useState } from 'react'
import { supabase } from '../client'
import { useNavigate } from 'react-router-dom';
import './pages.css';

const AddCreator = () => {
  const navigate = useNavigate();
  const [creator, setCreator] = useState({
    name: "",
    url: "",
    description: "",
    imageURL: ""
  });

  const handleChange = (event) => {
    const {name, value} = event.target
    setCreator((prev) => {
      return {
        ...prev,
        [name]: value,
      }
    })
  }
  const createCreator = async (event) => {
    event.preventDefault();

    try {
      const { data, error } = await supabase
        .from('creators')
        .insert({
          name: creator.name,
          url: creator.url,
          description: creator.description,
          imageURL: creator.imageURL
        })
      .select();

      if (error) 
        {throw error;}
      console.log("Creator added successfully:", data);
      
      setCreator({ name: "", url: "", description: "", imageURL: "" });
      window.location = "/";
    } 
    catch (error) 
    {
      console.error("Error creating creator:", error);
      alert("Failed to create creator. Check the console for details.");
    }
  };

  return (
    <div className='add-form'>
      <h1 className="title">Add a New Creator</h1>
      <form>
        <label className='form-label' htmlFor="name">Creator Name:</label> <br />
        <input className='form-text-input' type="text" id="name" name="name" value={creator.name}onChange={handleChange} required/>
        <br />

        <label className='form-label' htmlFor="creatorURL">Creator's URL:</label> <br />
        <input className='form-text-input' type="url" id="url" name="url" value={creator.url} onChange={handleChange} required />
        <br />


        <label className='form-label' htmlFor="description"> Description: </label><br />
        <textarea className='form-text-input' d="description" name="description" rows="4" cols="50" value={creator.description} onChange={handleChange}  required >
        </textarea>
        <br/>

        <label className='form-label' htmlFor="imageURL">Image URL: </label> <br />
        <input className='form-text-input' type="url" id="imageURL"  name="imageURL" value={creator.imageURL} onChange={handleChange} />
        <br />

        <input className='button submit-button' type="submit" value="Submit" onClick={createCreator} />
      </form>
    </div>
  )

}

export default AddCreator;