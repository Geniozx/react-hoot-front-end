// src/components/HootDetails/HootDetails.jsx
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import CommentForm from '../CommentForm/CommentForm';

import * as hootService from '../../services/hootService';

import { UserContext } from '../../contexts/UserContext';


const HootDetails = (props) => {
    const { hootId } = useParams();
    // Access the user object from the UserContext
    const { user } = useContext(UserContext);
    const [hoot, setHoot] = useState(null);
    
    useEffect(() => {
        const fetchHoot = async () => {
            const hootData = await hootService.show(hootId);
            setHoot(hootData);
        };
        fetchHoot();
    }, [hootId]);

    if (!hoot) return <main>Loading...</main>;

const handleAddComment = async (commentFormData) => {
    const newComment = await hootService.createComment(hootId, commentFormData);
    setHoot({ ...hoot, comments: [...hoot.comments, newComment] });
  };

  return (
    <main>
       {/* All updates are in the comments section! */}
      <section>
        <h2>Comments</h2>
        {/* Pass the handleAddComment function to the CommentForm Component */}
        <CommentForm handleAddComment={handleAddComment}/>
           
        {!hoot.comments.length && <p>There are no comments.</p>}

        {hoot.comments.map((comment) => (
          <article key={comment._id}>
            <header>
            <p>{hoot.category.toUpperCase()}</p>
            <h1>{hoot.title}</h1>
            <p>
              {`${hoot.author.username} posted on
              ${new Date(hoot.createdAt).toLocaleDateString()}`}
            </p>
            {hoot.author._id === user._id && (
          <>
            {/* Modify the button */}
            <button onClick={() => props.handleDeleteHoot(hootId)}>
              Delete
            </button>
          </>
        )}
          </header>
            <p>{comment.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
};

export default HootDetails;
