// ViewCreator page to view a single content creator
import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import './pages.css';

const ViewCreator = (props) => {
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

        if (data) 
          {setCreator(data);}
        else 
          { setError("Creator not found."); }
      } catch (err) {
        setError("An error occurred while fetching creator details.");
      } finally {
        setLoading(false);
      }
    };
    fetchCreator();
  }, [id]);
  if (loading) {
    return (
      <div className="view-creator-page">
        <p className="message">Loading creator details...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="view-creator-page">
        <p className="message">{error}</p>
      </div>
    );
  }

  return (
    <div className="ViewCreator">
      <h1 className='title'>{creator.name}</h1>
      {creator.imageURL && (
        <img src={creator.imageURL}  alt={`Image of ${creator.name}`}/>
      )}
      <p className='description'>{creator.description}</p>
      <a className="button vist-button" href={creator.url} target="_blank" rel="noopener noreferrer">Visit Channel</a>
      <Link to={`/edit/${id}`}>
        <button className='edit-button'>Edit Creator</button>
      </Link>
    </div>  
  )
}

export default ViewCreator;