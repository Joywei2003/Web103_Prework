// ShowCreators page to show all content creators

import { useState, useEffect } from 'react';
import Creator from '../components/Creator';
import { supabase } from '../client';
import './pages.css';

const ShowCreators = (props) => {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchCreator = async () => {
      const { data, error }  = await supabase
        .from('creators')
        .select()
        .order('id', { ascending: true }); 
      if (error) 
        {
          console.error("Error fetching creators:", error);
          setError("Failed to fetch creators. Please try again later.");
         } 
      else {       
         setCreators(data);
      }
      setLoading(false);
    };

    fetchCreator();
  }, []);

  if (loading) {
    return <div className='LoadingText'><p>Loading creators...</p></div>;
  }

  if (error) {
    return <div><p>{error}</p></div>;
  }

  return (
    <div className="ShowCreators-Page">
      <h2 className='title'> List of Creators</h2>
      <div className="ShowCreators">
        {creators && creators.length > 0 ?
          creators.map((creator) => (
            <Creator
              key={creator.id}
              creator={creator} 
            />
          )) : <h2 className='noCreator'>{'No Creators Yet 😞'}</h2>
        }
    </div>
    </div>
    
  );
};

export default ShowCreators;

