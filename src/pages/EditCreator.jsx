// EditCreator page to allow the user to update a content creator's information

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import './pages.css';

const EditCreator = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCreator = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error } = await supabase
          .from('creators')
          .select()
          .eq('id', id)
          .single();

        if (error) {
          throw error;
        }
        if (data) {
          setCreator(data);
        } else {
          setError("Creator not found.");
        }
      } catch (err) {
        setError("An error occurred while fetching creator details.");
      } finally {
        setLoading(false);
      }
    };
    fetchCreator();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCreator(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const { error } = await supabase
        .from('creators')
        .update({
          name: creator.name,
          url: creator.url,
          description: creator.description,
          imageURL: creator.imageURL
        })
        .eq('id', id);
    
      if (error) {
        throw error;
      }
      navigate('/');
    } catch (err) {
      setError("Failed to update creator. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm("Are you sure you want to delete this creator?");
    if (!confirmed) {
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const { error } = await supabase
        .from('creators')
        .delete()
        .eq('id', id);

      if (error) {
        throw error;
      }
      navigate('/');
    } catch (err) {
      setError("Failed to delete creator. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  if (loading) {
    return <div className="view-creator-page"><p className="message">Loading creator details...</p></div>;
  }
  if (error) {
    return <div className="view-creator-page"><p className="message">{error}</p></div>;
  }
  if (!creator) {
      return <div className="view-creator-page"><p className="message">Creator not found.</p></div>;
  }
  
  return (
    <div className='add-form'>
      <h1 className="title">Edit Creator</h1>
      <form onSubmit={handleUpdate}> 
        <label className='form-label' htmlFor="name">Creator Name:</label> <br />
        <input className='form-text-input' type="text" id="name" name="name" value={creator.name}onChange={handleChange} required/>
        <br /><br/>

        <label className='form-label' htmlFor="creatorURL"> Creator's URL:</label> <br />
        <input className='form-text-input' type="url" id="url" name="url" value={creator.url} onChange={handleChange} required />
        <br /><br/>


        <label className='form-label' htmlFor="description"> Description: </label><br />
        <textarea className='form-text-input' d="description" name="description" rows="4" cols="50" value={creator.description} onChange={handleChange}  required >
        </textarea>
        <br/>

        <label className='form-label' htmlFor="imageURL">Image URL: </label> <br />
        <input className='form-text-input' type="url" id="imageURL"  name="imageURL" value={creator.imageURL} onChange={handleChange} />
        <br /><br/>

        <div className='form-button'>
          <button className='submit-button'  type="submit" disabled={loading}>Update Creator</button>
          <button className='delete-button' type="button" onClick={handleDelete} disabled={loading}> Delete Creator </button>

        </div>     
      </form>
    </div>
  )

}

export default EditCreator;