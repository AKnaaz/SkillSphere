import React from 'react';
import { useNavigation } from 'react-router';

const Loading = () => {
    const navigation = useNavigation();

    if (navigation.state === 'loading') {
        return (
            <div className='py-28 px-20'>
                <span className="loading loading-spinner text-secondary"></span>
            </div>
        );
    }
    
  return null;
};

export default Loading;